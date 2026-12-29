'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');

const ROOT = path.resolve(__dirname, '..');
const ALLOWED_GITHUB_URL = 'https://github.com/erickmacena1/promptador-html';

function read(relativePath) {
  return fs.readFileSync(path.join(ROOT, relativePath), 'utf8');
}

function readJson(relativePath) {
  return JSON.parse(read(relativePath));
}

function readPngDimensions(filePath) {
  const buffer = fs.readFileSync(filePath);
  const signature = buffer.subarray(0, 8).toString('hex');

  assert.equal(signature, '89504e470d0a1a0a', `${filePath} deve ser um PNG válido`);

  return {
    width: buffer.readUInt32BE(16),
    height: buffer.readUInt32BE(20),
  };
}

function createTempOutDir(t) {
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'promptador-pwa-'));
  t.after(() => fs.rmSync(tempRoot, { force: true, recursive: true }));
  return path.join(tempRoot, 'dist');
}

test('manifest tem campos obrigatórios, idioma, cores e escopo locais', () => {
  const manifest = readJson('manifest.webmanifest');

  assert.equal(typeof manifest.name, 'string');
  assert.ok(manifest.name.trim().length > 0);
  assert.equal(typeof manifest.short_name, 'string');
  assert.ok(manifest.short_name.trim().length > 0);
  assert.equal(manifest.lang, 'pt-BR');
  assert.equal(manifest.display, 'standalone');
  assert.equal(manifest.start_url, './');
  assert.equal(manifest.scope, './');
  assert.equal(manifest.background_color.toUpperCase(), '#F3F2ED');
  assert.equal(manifest.theme_color.toUpperCase(), '#191B17');

  assert.doesNotMatch(JSON.stringify(manifest), /\bhttps?:\/\//i);
  assert.doesNotMatch(JSON.stringify(manifest), /(?:^|["'])\/\//);
});

test('manifest declara ícones 192/512 any, maskable e monochrome com PNGs nas dimensões corretas', () => {
  const manifest = readJson('manifest.webmanifest');
  const required = [
    ['192x192', 'any', 'icons/marca-icone-cor-192.png'],
    ['512x512', 'any', 'icons/marca-icone-cor-512.png'],
    ['192x192', 'maskable', 'icons/marca-icone-mascara-192.png'],
    ['512x512', 'maskable', 'icons/marca-icone-mascara-512.png'],
    ['192x192', 'monochrome', 'icons/marca-icone-mono-192.png'],
    ['512x512', 'monochrome', 'icons/marca-icone-mono-512.png'],
  ];

  for (const [sizes, purpose, src] of required) {
    const icon = manifest.icons.find(
      (candidate) => candidate.src === src && candidate.purpose === purpose,
    );

    assert.ok(icon, `manifest deve declarar ${src} como ${purpose}`);
    assert.equal(icon.sizes, sizes);
    assert.equal(icon.type, 'image/png');

    const approvedPath = path.join(ROOT, 'docs', 'design', 'icones', path.basename(src));
    const assetPath = path.join(ROOT, 'assets', 'icons', path.basename(src));
    const dimensions = readPngDimensions(approvedPath);
    const [width, height] = sizes.split('x').map(Number);

    assert.equal(dimensions.width, width);
    assert.equal(dimensions.height, height);
    assert.ok(fs.existsSync(assetPath), `${assetPath} deve existir`);
    assert.ok(
      fs.readFileSync(assetPath).equals(fs.readFileSync(approvedPath)),
      `${src} deve ser cópia fiel do arquivo aprovado`,
    );
  }

  for (const icon of manifest.icons) {
    assert.match(icon.src, /^icons\/[a-z0-9-]+\.png$/);
    assert.doesNotMatch(icon.src, /^(?:[a-z]+:)?\/\//i);
  }
});

test('service worker usa cache-first, pré-cache local, versão injetada e limpeza no activate', () => {
  const sw = read('src/sw.js');

  assert.match(sw, /const CACHE_PREFIX = 'promptador-html-';/);
  assert.match(sw, /const CACHE_VERSION = '__BUILD_HASH__';/);
  assert.match(sw, /self\.addEventListener\('install'/);
  assert.match(sw, /self\.addEventListener\('activate'/);
  assert.match(sw, /self\.addEventListener\('fetch'/);

  assert.match(sw, /'\.\/index\.html'/);
  assert.match(sw, /'\.\/manifest\.webmanifest'/);
  const precachedIcons = [...sw.matchAll(/'(\.\/icons\/[^']+)'/g)].map((match) => match[1]);

  assert.ok(precachedIcons.length >= 6, 'o app shell deve pré-cachear os ícones do manifest');
  for (const iconPath of precachedIcons) {
    assert.ok(
      fs.existsSync(
        path.join(ROOT, 'assets', path.basename(path.dirname(iconPath)), path.basename(iconPath)),
      ),
      `${iconPath} deve existir em assets/icons`,
    );
  }

  const matchAt = sw.indexOf('.match(request)');
  const fetchAt = sw.indexOf('fetch(request)');
  assert.ok(matchAt !== -1 && fetchAt !== -1);
  assert.ok(matchAt < fetchAt, 'o cache deve ser consultado antes da rede (cache-first)');

  assert.match(sw, /request\.method !== 'GET'/);
  assert.match(sw, /url\.origin !== self\.location\.origin/);
  assert.match(sw, /caches\.keys\(\)|caches\s*\n?\s*\.keys\(\)/);
  assert.match(sw, /name\.startsWith\(CACHE_PREFIX\) && name !== CACHE_NAME/);
  assert.match(sw, /caches\.delete\(/);
  assert.match(sw, /self\.skipWaiting\(\)/);
  assert.match(sw, /self\.clients\.claim\(\)/);
  assert.match(sw, /\.catch\(/);
  assert.doesNotMatch(sw, /\bhttps?:\/\//i);
  assert.doesNotMatch(sw, /localStorage/);
});

test('build gera service worker versionado e cópia fiel dos ícones', async (t) => {
  const { build } = await import('../scripts/build.mjs');
  const outDir = createTempOutDir(t);
  const result = build({ outDir, root: ROOT });
  const sw = fs.readFileSync(path.join(outDir, 'sw.js'), 'utf8');

  assert.match(result.cacheVersion, /^[0-9a-f]{16}$/);
  assert.ok(sw.includes(`const CACHE_VERSION = '${result.cacheVersion}';`));
  assert.ok(!sw.includes('__BUILD_HASH__'));
  assert.equal(
    fs.readFileSync(path.join(outDir, 'manifest.webmanifest'), 'utf8'),
    read('manifest.webmanifest'),
  );

  const approvedIcons = fs.readdirSync(path.join(ROOT, 'docs', 'design', 'icones')).sort();
  const builtIcons = fs.readdirSync(path.join(outDir, 'icons')).sort();

  assert.deepEqual(builtIcons, approvedIcons);

  for (const icon of approvedIcons) {
    assert.ok(
      fs
        .readFileSync(path.join(outDir, 'icons', icon))
        .equals(fs.readFileSync(path.join(ROOT, 'docs', 'design', 'icones', icon))),
      `${icon} deve ser cópia fiel do arquivo aprovado`,
    );
  }

  const secondOutDir = createTempOutDir(t);
  const secondResult = build({ outDir: secondOutDir, root: ROOT });

  assert.equal(secondResult.cacheVersion, result.cacheVersion);
  assert.equal(fs.readFileSync(path.join(secondOutDir, 'sw.js'), 'utf8'), sw);
});

test('interface estática tem marca inline, GitHub aprovado e botões Instalar app ocultos', () => {
  const html = read('index.html');

  assert.match(
    html,
    /<span class="brand-mark" aria-hidden="true">\s*<svg class="brand-svg brand-svg-light"/,
  );
  assert.match(html, /class="brand-svg brand-svg-dark"/);

  const githubAnchor = html.match(/<a\b[^>]*\bid="github-link"[^>]*>[\s\S]*?<\/a\s*>/i);
  assert.ok(githubAnchor, 'o link GitHub deve existir');
  assert.match(githubAnchor[0], new RegExp(`href="${ALLOWED_GITHUB_URL}"`));
  assert.match(githubAnchor[0], /target="_blank"/);
  assert.match(githubAnchor[0], /rel="noopener noreferrer"/);
  assert.equal(html.split(ALLOWED_GITHUB_URL).length - 1, 1);

  assert.match(html, /<button\b[^>]*\bid="install-button"[^>]*\bhidden\b/);
  assert.match(
    html,
    /<button\b[^>]*\bid="menu-install-button"[^>]*\brole="menuitem"[^>]*\bhidden\b/,
  );
  assert.equal((html.match(/>Instalar app<\/span>/g) || []).length, 2);
  assert.doesNotMatch(html, /href="icons\//);

  assert.match(read('index.html'), /<!-- build:pwa -->/);
});

test('app registra o service worker só em contexto seguro e controla o botão Instalar app', () => {
  const app = read('src/app.js');

  assert.match(app, /navigator\.serviceWorker\.register\('sw\.js'\)/);
  assert.match(app, /protocol === 'http:' \|\| protocol === 'https:'/);
  assert.match(app, /globalThis\.isSecureContext !== true/);
  assert.match(app, /beforeinstallprompt/);
  assert.match(app, /event\.preventDefault\(\)/);
  assert.match(app, /appinstalled/);
  assert.match(app, /display-mode: standalone/);
  assert.match(app, /promptEvent\.prompt\(\)/);
  assert.match(app, /installButton\.hidden = !canInstall/);
  assert.match(app, /menuInstallButton\.hidden = !canInstall/);
  assert.match(app, /registerServiceWorker\(\);/);
});
