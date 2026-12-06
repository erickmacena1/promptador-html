import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const SOURCE_FILES = {
  html: 'index.html',
  css: 'styles.css',
  scripts: ['src/domain.js', 'src/persistence.js', 'src/app.js'],
};

const BLOCKS = {
  csp: /<!-- build:csp -->/,
  styles: /<!-- build:styles -->[\s\S]*?<!-- \/build:styles -->/,
  scripts: /<!-- build:scripts -->[\s\S]*?<!-- \/build:scripts -->/,
};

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
    'img-src data:',
    "font-src 'none'",
    "connect-src 'none'",
    "media-src 'none'",
    "object-src 'none'",
    "frame-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
  ].join('; ');
}

export function build({ root = ROOT, outDir = path.join(root, 'dist') } = {}) {
  const sourceHtml = readSource(root, SOURCE_FILES.html);
  const css = readSource(root, SOURCE_FILES.css).trimEnd();
  const scripts = SOURCE_FILES.scripts
    .map((file) => {
      const source = readSource(root, file).trimEnd();
      return `/* ${file} */\n${source}\n`;
    })
    .join('\n');

  assertNoClosingTag(css, 'style', SOURCE_FILES.css);
  assertNoClosingTag(scripts, 'script', SOURCE_FILES.scripts.join(', '));
  assertBlock(sourceHtml, BLOCKS.csp, 'build:csp');
  assertBlock(sourceHtml, BLOCKS.styles, 'build:styles');
  assertBlock(sourceHtml, BLOCKS.scripts, 'build:scripts');

  const styleHash = sha256Base64(css);
  const scriptHash = sha256Base64(scripts);
  const csp = buildCsp(scriptHash, styleHash);

  const html = sourceHtml
    .replace(BLOCKS.csp, () => `<meta http-equiv="Content-Security-Policy" content="${csp}" />`)
    .replace(BLOCKS.styles, () => `<style>${css}</style>`)
    .replace(BLOCKS.scripts, () => `<script>${scripts}</script>`);

  if (/<!--\s*build:|\/build:/i.test(html)) {
    throw new Error('Sobraram marcadores de build no artefato.');
  }

  if (/<script\s[^>]*src=|<link\s[^>]*href=/i.test(html)) {
    throw new Error('O artefato ainda referencia recursos externos.');
  }

  mkdirSync(outDir, { recursive: true });
  writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
  writeFileSync(path.join(outDir, 'promptador.html'), html, 'utf8');

  return { html, outDir };
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isMain) {
  try {
    const { outDir } = build();
    console.log(`Build concluído: ${path.join(outDir, 'index.html')} e promptador.html`);
  } catch (error) {
    console.error(`Falha no build: ${error.message}`);
    process.exitCode = 1;
  }
}
