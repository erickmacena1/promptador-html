import { createHash } from 'node:crypto';
import { copyFileSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const SOURCE_FILES = {
  html: 'index.html',
  css: 'styles.css',
  manifest: 'manifest.webmanifest',
  sw: 'src/sw.js',
  iconsDir: 'assets/icons',
  scripts: ['src/domain.js', 'src/persistence.js', 'src/app.js'],
};

const BLOCKS = {
  csp: /<!-- build:csp -->/,
  pwa: /[ \t]*<!-- build:pwa -->\r?\n([\s\S]*?)[ \t]*<!-- \/build:pwa -->\r?\n/,
  styles: /<!-- build:styles -->[\s\S]*?<!-- \/build:styles -->/,
  scripts: /<!-- build:scripts -->[\s\S]*?<!-- \/build:scripts -->/,
};

const CACHE_VERSION_MARKER = '__BUILD_HASH__';
const CACHE_VERSION_LENGTH = 16;

function sha256Base64(content) {
  return createHash('sha256').update(content, 'utf8').digest('base64');
}

function readSource(root, relativePath) {
  return readFileSync(path.join(root, relativePath), 'utf8');
}

function assertNoClosingTag(content, tag, label) {
  if (new RegExp(`</${tag}`, 'i').test(content)) {
    throw new Error(`${label} contém "</${tag}" e não pode ser embutido com segurança.`);
  }
}

function assertBlock(html, pattern, label) {
  if (!pattern.test(html)) {
    throw new Error(`Marcador de build ausente: ${label}.`);
  }
}

function buildCsp(scriptHash, styleHash) {
  return [
    "default-src 'none'",
    `script-src 'sha256-${scriptHash}'`,
    `style-src 'sha256-${styleHash}'`,
    "img-src 'self' data:",
    "font-src 'none'",
    "connect-src 'none'",
    "manifest-src 'self'",
    "worker-src 'self'",
    "media-src 'none'",
    "object-src 'none'",
    "frame-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
  ].join('; ');
}

function computeCacheVersion({ html, manifest, swTemplate, icons }) {
  const hash = createHash('sha256');
  hash.update(html);
  hash.update(manifest);
  hash.update(swTemplate);

  for (const { name, content } of icons) {
    hash.update(name);
    hash.update(content);
  }

  return hash.digest('hex').slice(0, CACHE_VERSION_LENGTH);
}

function validateHtmlReferences(indexHtml, downloadHtml) {
  for (const html of [indexHtml, downloadHtml]) {
    if (/<script\s[^>]*\bsrc=/i.test(html)) {
      throw new Error('O artefato ainda referencia script externo.');
    }

    if (/<link\s[^>]*\brel=["']stylesheet["']/i.test(html)) {
      throw new Error('O artefato ainda referencia folha de estilo externa.');
    }
  }

  if (/<link\b/i.test(downloadHtml)) {
    throw new Error('promptador.html não pode conter referências PWA externas.');
  }

  for (const match of indexHtml.matchAll(/<link\b[^>]*\bhref="([^"]+)"/gi)) {
    if (/^(?:[a-z][a-z0-9+.-]*:)?\/\//i.test(match[1]) || match[1].startsWith('/')) {
      throw new Error(`Referência PWA deve ser local e relativa: ${match[1]}.`);
    }
  }
}

export function build({ root = ROOT, outDir = path.join(root, 'dist') } = {}) {
  const sourceHtml = readSource(root, SOURCE_FILES.html);
  const css = readSource(root, SOURCE_FILES.css).trimEnd();
  const manifest = readSource(root, SOURCE_FILES.manifest);
  const swTemplate = readSource(root, SOURCE_FILES.sw);
  const scripts = SOURCE_FILES.scripts
    .map((file) => {
      const source = readSource(root, file).trimEnd();
      return `/* ${file} */\n${source}\n`;
    })
    .join('\n');

  assertNoClosingTag(css, 'style', SOURCE_FILES.css);
  assertNoClosingTag(scripts, 'script', SOURCE_FILES.scripts.join(', '));
  assertBlock(sourceHtml, BLOCKS.csp, 'build:csp');
  assertBlock(sourceHtml, BLOCKS.pwa, 'build:pwa');
  assertBlock(sourceHtml, BLOCKS.styles, 'build:styles');
  assertBlock(sourceHtml, BLOCKS.scripts, 'build:scripts');

  let parsedManifest;
  try {
    parsedManifest = JSON.parse(manifest);
  } catch {
    throw new Error('manifest.webmanifest não contém JSON válido.');
  }

  if (parsedManifest === null || typeof parsedManifest !== 'object') {
    throw new Error('manifest.webmanifest deve conter um objeto JSON.');
  }

  const swMarkerCount = swTemplate.split(CACHE_VERSION_MARKER).length - 1;
  if (swMarkerCount !== 1) {
    throw new Error(
      `src/sw.js deve conter exatamente um marcador ${CACHE_VERSION_MARKER} (encontrados: ${swMarkerCount}).`,
    );
  }

  const iconsDir = path.join(root, SOURCE_FILES.iconsDir);
  const iconNames = readdirSync(iconsDir).sort();
  if (iconNames.length === 0) {
    throw new Error(`${SOURCE_FILES.iconsDir} não contém ícones do PWA.`);
  }

  const icons = iconNames.map((name) => ({
    name,
    content: readFileSync(path.join(iconsDir, name)),
  }));

  const styleHash = sha256Base64(css);
  const scriptHash = sha256Base64(scripts);
  const csp = buildCsp(scriptHash, styleHash);

  const pwaMatch = sourceHtml.match(BLOCKS.pwa);
  const pwaMarkup = pwaMatch[1].replace(/assets\/icons\//g, 'icons/');

  const templateHtml = sourceHtml
    .replace(BLOCKS.csp, () => `<meta http-equiv="Content-Security-Policy" content="${csp}" />`)
    .replace(BLOCKS.styles, () => `<style>${css}</style>`)
    .replace(BLOCKS.scripts, () => `<script>${scripts}</script>`);

  const indexHtml = templateHtml.replace(BLOCKS.pwa, () => pwaMarkup);
  const downloadHtml = templateHtml.replace(BLOCKS.pwa, () => '');

  for (const html of [indexHtml, downloadHtml]) {
    if (/<!--\s*build:|\/build:/i.test(html)) {
      throw new Error('Sobraram marcadores de build no artefato.');
    }
  }

  validateHtmlReferences(indexHtml, downloadHtml);

  const cacheVersion = computeCacheVersion({
    html: indexHtml,
    manifest,
    swTemplate,
    icons,
  });
  const sw = swTemplate.replace(CACHE_VERSION_MARKER, () => cacheVersion);

  if (sw.includes(CACHE_VERSION_MARKER)) {
    throw new Error('O marcador de versão do cache sobrou em sw.js.');
  }

  mkdirSync(outDir, { recursive: true });
  const iconsOutDir = path.join(outDir, 'icons');
  mkdirSync(iconsOutDir, { recursive: true });

  for (const icon of icons) {
    copyFileSync(path.join(iconsDir, icon.name), path.join(iconsOutDir, icon.name));
  }

  writeFileSync(path.join(outDir, 'manifest.webmanifest'), manifest, 'utf8');
  writeFileSync(path.join(outDir, 'sw.js'), sw, 'utf8');
  writeFileSync(path.join(outDir, 'index.html'), indexHtml, 'utf8');
  writeFileSync(path.join(outDir, 'promptador.html'), downloadHtml, 'utf8');

  return {
    outDir,
    indexHtml,
    downloadHtml,
    manifest,
    sw,
    cacheVersion,
    icons: iconNames,
  };
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isMain) {
  try {
    const { outDir } = build();
    console.log(
      `Build concluído em ${outDir}: index.html, promptador.html, manifest.webmanifest, sw.js e icons/`,
    );
  } catch (error) {
    console.error(`Falha no build: ${error.message}`);
    process.exitCode = 1;
  }
}
