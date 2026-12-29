'use strict';

const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');

const ROOT = path.resolve(__dirname, '..');
const ALLOWED_GITHUB_URL = 'https://github.com/erickmacena1/promptador-html';
const PWA_HEAD_LINE = /<link\b[^>]*\brel="(?:manifest|icon|apple-touch-icon)"/i;

function sha256Base64(content) {
  return createHash('sha256').update(content, 'utf8').digest('base64');
}

function readFile(root, relativePath) {
  return fs.readFileSync(path.join(root, relativePath), 'utf8');
}

function createTempRoot(t) {
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'promptador-build-'));
  t.after(() => fs.rmSync(tempRoot, { force: true, recursive: true }));
  return tempRoot;
}

function copyProject(sourceRoot, targetRoot) {
  for (const file of ['index.html', 'styles.css', 'manifest.webmanifest']) {
    fs.copyFileSync(path.join(sourceRoot, file), path.join(targetRoot, file));
  }

  fs.cpSync(path.join(sourceRoot, 'src'), path.join(targetRoot, 'src'), { recursive: true });
  fs.cpSync(path.join(sourceRoot, 'assets'), path.join(targetRoot, 'assets'), {
    recursive: true,
  });
}

test('build gera os artefatos PWA e HTMLs que diferem só nas referências PWA do head', async (t) => {
  const { build } = await import('../scripts/build.mjs');
  const tempRoot = createTempRoot(t);
  const outDir = path.join(tempRoot, 'dist');

  build({ outDir, root: ROOT });

  const indexHtml = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');
  const downloadHtml = fs.readFileSync(path.join(outDir, 'promptador.html'), 'utf8');

  assert.match(indexHtml, /<html lang="pt-BR"/);
  assert.match(indexHtml, /id="empty-state"/);
  assert.match(indexHtml, /Nenhuma sessão ainda\. Adicione a primeira acima\./);

  assert.match(indexHtml, /<link\s+rel="manifest"\s+href="manifest\.webmanifest"/);
  assert.match(
    indexHtml,
    /<link\s+rel="icon"\s+type="image\/svg\+xml"\s+href="icons\/marca-favicon-cor-32\.svg"/,
  );
  assert.match(
    indexHtml,
    /<link\s+rel="icon"\s+type="image\/png"\s+sizes="32x32"\s+href="icons\/marca-favicon-cor-32\.png"/,
  );
  assert.match(
    indexHtml,
    /<link\s+rel="icon"\s+type="image\/png"\s+sizes="16x16"\s+href="icons\/marca-favicon-cor-16\.png"/,
  );
  assert.match(
    indexHtml,
    /<link\s+rel="apple-touch-icon"\s+href="icons\/marca-icone-cor-192\.png"/,
  );

  assert.doesNotMatch(downloadHtml, /<link\b/i);
  assert.doesNotMatch(downloadHtml, /rel="manifest"/);
  assert.doesNotMatch(downloadHtml, /rel="icon"/);
  assert.doesNotMatch(downloadHtml, /apple-touch-icon/);
  assert.doesNotMatch(downloadHtml, /href="icons\//);

  const pwaHeadLines = indexHtml.split('\n').filter((line) => PWA_HEAD_LINE.test(line));
  assert.equal(pwaHeadLines.length, 5, 'index.html deve ter cinco referências PWA no head');
  const indexWithoutPwaHead = indexHtml
    .split('\n')
    .filter((line) => !pwaHeadLines.includes(line))
    .join('\n');
  assert.equal(indexWithoutPwaHead, downloadHtml, 'HTMLs devem diferir só nas referências PWA');

  const indexStyles = [...indexHtml.matchAll(/<style>([\s\S]*?)<\/style>/g)].map((m) => m[1]);
  const downloadStyles = [...downloadHtml.matchAll(/<style>([\s\S]*?)<\/style>/g)].map((m) => m[1]);
  const indexScripts = [...indexHtml.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const downloadScripts = [...downloadHtml.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(
    (m) => m[1],
  );

  assert.deepEqual(downloadStyles, indexStyles);
  assert.deepEqual(downloadScripts, indexScripts);

  assert.match(indexHtml, /class="brand-svg brand-svg-light"[\s\S]*?fill="#1C6B58"/);
  assert.match(indexHtml, /class="brand-svg brand-svg-light"[\s\S]*?fill="#191B17"/);
  assert.match(indexHtml, /class="brand-svg brand-svg-dark"[\s\S]*?fill="#6FD0B6"/);
  assert.match(indexHtml, /class="brand-svg brand-svg-dark"[\s\S]*?fill="#EEEBE0"/);
  assert.match(indexHtml, /d="M35 12H26A9 9 0 0 0 17 21V25A9 9 0 0 0 26 34H35Z"/);
  assert.match(indexHtml, /class="brand-mark brand-mark-menu"/);

  assert.match(
    indexHtml,
    /id="theme-button"[^>]*type="button"[^>]*aria-label="Alternar para tema escuro"/,
  );
  assert.match(indexHtml, /class="icon theme-icon theme-icon-moon"/);
  assert.match(indexHtml, /class="icon theme-icon theme-icon-sun"/);
  assert.doesNotMatch(indexHtml, /Ativar tema/);

  for (const html of [indexHtml, downloadHtml]) {
    const githubAnchor = html.match(/<a\b[^>]*\bid="github-link"[^>]*>[\s\S]*?<\/a\s*>/i);
    assert.ok(githubAnchor, 'o link GitHub deve existir no HTML');
    assert.match(githubAnchor[0], new RegExp(`href="${ALLOWED_GITHUB_URL}"`));
    assert.match(githubAnchor[0], /target="_blank"/);
    assert.match(githubAnchor[0], /rel="noopener noreferrer"/);
    assert.match(githubAnchor[0], />\s*GitHub\s*<\/a\s*>$/);
    assert.equal(
      html.split(ALLOWED_GITHUB_URL).length - 1,
      1,
      'URL do GitHub deve aparecer uma vez',
    );
    assert.doesNotMatch(
      html.split(ALLOWED_GITHUB_URL).join(''),
      /\bhttps?:\/\//i,
      'outras URLs externas continuam proibidas',
    );
  }

  assert.match(
    indexHtml,
    /id="menu-button"[^>]*aria-label="Mais opções"[^>]*aria-haspopup="menu"[^>]*aria-expanded="false"/,
  );
  assert.match(
    indexHtml,
    /id="mobile-menu"[^>]*role="menu"[^>]*aria-label="Mais opções"[^>]*hidden/,
  );
  assert.match(
    indexHtml,
    /id="menu-theme-button"[^>]*role="menuitem"[^>]*aria-label="Alternar para tema escuro"/,
  );
  assert.match(indexHtml, /data-role="theme-menu-label"/);
  assert.match(indexHtml, /class="menu-divider"/);
  assert.match(indexHtml, /id="menu-github-slot"/);
  assert.match(indexHtml, /<button\b[^>]*\bid="install-button"[^>]*\bhidden\b/);
  assert.match(indexHtml, /<button\b[^>]*\bid="menu-install-button"[^>]*\bhidden\b/);
  assert.match(indexHtml, />Instalar app<\/span>/);
  assert.doesNotMatch(downloadHtml, /rel="manifest"/);

  assert.match(indexHtml, /class="button button-primary copy-button"/);
  assert.match(indexHtml, /id="copy-button"[^>]*aria-describedby="copy-hint"[^>]*disabled/);
  assert.match(indexHtml, /Nada para copiar/);
  assert.match(indexHtml, /id="copy-hint-slot"/);

  assert.match(indexHtml, /id="add-form"/);
  assert.match(indexHtml, /<label[^>]*for="new-title"[^>]*>Título da nova sessão<\/label>/);
  assert.match(indexHtml, /id="new-title"[^>]*placeholder="Título da nova sessão"/);
  assert.match(indexHtml, /list="title-suggestions"/);
  assert.match(indexHtml, /id="title-suggestions"/);
  assert.match(indexHtml, /id="add-error"[^>]*role="alert"[^>]*hidden/);
  assert.match(indexHtml, /id="add-error-text"/);
  assert.match(indexHtml, /Informe um título com pelo menos uma letra ou número\./);
  assert.match(indexHtml, /class="button button-secondary add-button"/);
  assert.match(indexHtml, /d="M12 5v14M5 12h14"/);

  assert.match(indexHtml, /\[data-theme='dark'\]/);
  assert.match(indexHtml, /#f3f2ed/i);
  assert.match(indexHtml, /#131512/i);
  assert.match(indexHtml, /#1c6b58/i);
  assert.match(indexHtml, /#6fd0b6/i);
  assert.match(indexHtml, /prefers-reduced-motion/);

  assert.match(indexHtml, /class="drag-handle"[^>]*draggable="true"/);
  assert.match(indexHtml, /aria-label="Arraste para reordenar com o mouse"/);
  assert.match(indexHtml, /class="icon-button collapse-button"[^>]*aria-expanded="true"/);
  assert.match(indexHtml, /aria-label="Recolher sessão"/);
  assert.match(indexHtml, /class="icon chevron-icon"/);
  assert.match(indexHtml, /class="icon-button move-button move-up-button"/);
  assert.match(indexHtml, /aria-label="Mover sessão para frente"/);
  assert.match(indexHtml, /class="icon-button move-button move-down-button"/);
  assert.match(indexHtml, /aria-label="Mover sessão para trás"/);
  assert.match(
    indexHtml,
    /class="icon-button remove-button"[^>]*title="Segure para remover"[^>]*aria-label="Remover sessão"/,
  );
  assert.match(indexHtml, /class="remove-ring"/);
  assert.match(indexHtml, /class="remove-ring-track"/);
  assert.match(indexHtml, /class="remove-ring-progress"/);
  assert.match(indexHtml, /is-drop-before/);
  assert.match(indexHtml, /is-drop-after/);
  assert.match(indexHtml, /id="session-list"/);
  assert.match(indexHtml, /id="session-template"/);
  assert.match(indexHtml, /Escreva o conteúdo desta sessão…/);
  assert.match(
    indexHtml,
    /id="toast"[^>]*role="status"[^>]*aria-live="polite"[^>]*aria-atomic="true"/,
  );
  assert.match(indexHtml, /id="toast"[^>]*data-kind="success"/);
  assert.match(indexHtml, /class="icon toast-icon toast-icon-success"/);
  assert.match(indexHtml, /class="icon toast-icon toast-icon-error"/);
  assert.match(indexHtml, /id="toast-text"/);
  assert.match(indexHtml, /class="toast-text"/);
  assert.doesNotMatch(indexHtml, /<!--\s*build:|\/build:/i);
  assert.doesNotMatch(downloadHtml, /<!--\s*build:|\/build:/i);
  assert.doesNotMatch(indexHtml, /<script\s[^>]*src=|href="styles\.css"/i);
  assert.doesNotMatch(downloadHtml, /<script\s[^>]*src=|href="styles\.css"/i);
});

test('build embute CSS e JS com hashes de CSP corretos e diretivas do PWA', async (t) => {
  const { build } = await import('../scripts/build.mjs');
  const tempRoot = createTempRoot(t);
  const outDir = path.join(tempRoot, 'dist');

  build({ outDir, root: ROOT });

  const indexHtml = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');
  const downloadHtml = fs.readFileSync(path.join(outDir, 'promptador.html'), 'utf8');
  const scripts = [...indexHtml.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  const styles = [...indexHtml.matchAll(/<style>([\s\S]*?)<\/style>/g)];
  const cspMeta = indexHtml.match(
    /<meta http-equiv="Content-Security-Policy" content="([^"]+)"\s*\/?>/,
  );

  assert.equal(scripts.length, 1, 'deve haver exatamente um bloco de script inline');
  assert.equal(styles.length, 1, 'deve haver exatamente um bloco de estilo inline');
  assert.equal((indexHtml.match(/<\/script>/gi) || []).length, 1, 'não deve haver </script>');
  assert.equal((indexHtml.match(/<\/style>/gi) || []).length, 1, 'não deve haver </style>');
  assert.ok(cspMeta, 'meta de CSP deve existir');
  assert.match(downloadHtml, /<meta http-equiv="Content-Security-Policy" content="([^"]+)"\s*\/?>/);

  const csp = cspMeta[1];
  const scriptHash = sha256Base64(scripts[0][1]);
  const styleHash = sha256Base64(styles[0][1]);

  assert.match(csp, /default-src 'none'/);
  assert.match(csp, /connect-src 'none'/);
  assert.match(csp, /img-src 'self' data:/);
  assert.match(csp, /manifest-src 'self'/);
  assert.match(csp, /worker-src 'self'/);
  assert.ok(csp.includes(`script-src 'sha256-${scriptHash}'`), 'hash do script deve conferir');
  assert.ok(csp.includes(`style-src 'sha256-${styleHash}'`), 'hash do estilo deve conferir');
  assert.doesNotMatch(csp, /unsafe-inline/);
  assert.doesNotMatch(csp, /unsafe-eval/);

  const domainAt = scripts[0][1].indexOf('/* src/domain.js */');
  const persistenceAt = scripts[0][1].indexOf('/* src/persistence.js */');
  const appAt = scripts[0][1].indexOf('/* src/app.js */');

  assert.ok(domainAt !== -1, 'domain.js deve estar inlinado');
  assert.ok(persistenceAt > domainAt, 'persistence.js deve vir depois de domain.js');
  assert.ok(appAt > persistenceAt, 'app.js deve vir depois de persistence.js');
});

test('build gera manifest, service worker versionado e ícones aprovados', async (t) => {
  const { build } = await import('../scripts/build.mjs');
  const tempRoot = createTempRoot(t);
  const outDir = path.join(tempRoot, 'dist');
  const result = build({ outDir, root: ROOT });

  const manifestText = fs.readFileSync(path.join(outDir, 'manifest.webmanifest'), 'utf8');
  const manifest = JSON.parse(manifestText);
  const sw = fs.readFileSync(path.join(outDir, 'sw.js'), 'utf8');
  const sourceIcons = fs.readdirSync(path.join(ROOT, 'assets', 'icons')).sort();
  const builtIcons = fs.readdirSync(path.join(outDir, 'icons')).sort();

  assert.equal(manifestText, readFile(ROOT, 'manifest.webmanifest'));
  assert.equal(manifest.name, 'Promptador');
  assert.equal(manifest.short_name, 'Promptador');
  assert.equal(manifest.lang, 'pt-BR');
  assert.equal(manifest.start_url, './');
  assert.equal(manifest.scope, './');
  assert.equal(manifest.display, 'standalone');
  assert.deepEqual(builtIcons, sourceIcons);

  for (const name of sourceIcons) {
    const built = fs.readFileSync(path.join(outDir, 'icons', name));
    const approved = fs.readFileSync(path.join(ROOT, 'docs', 'design', 'icones', name));

    assert.ok(built.equals(approved), `${name} deve ser cópia fiel do arquivo aprovado`);
  }

  assert.match(result.cacheVersion, /^[0-9a-f]{16}$/);
  assert.ok(sw.includes(`const CACHE_VERSION = '${result.cacheVersion}';`));
  assert.ok(!sw.includes('__BUILD_HASH__'));
  assert.doesNotMatch(sw, /\bhttps?:\/\//i);
  assert.match(sw, /'\.\/index\.html'/);
  assert.match(sw, /'\.\/manifest\.webmanifest'/);
  assert.match(sw, /'\.\/icons\/marca-icone-cor-192\.png'/);
  assert.match(sw, /'\.\/icons\/marca-icone-cor-512\.png'/);
  assert.match(sw, /caches\s*\.\s*match\s*\(/);
  assert.match(sw, /caches\s*\.\s*keys\s*\(/);
  assert.match(sw, /caches\s*\.\s*delete\s*\(/);
});

test('build é determinístico para HTMLs, manifest, service worker e ícones', async (t) => {
  const { build } = await import('../scripts/build.mjs');
  const tempRoot = createTempRoot(t);
  const firstOutDir = path.join(tempRoot, 'dist-a');
  const secondOutDir = path.join(tempRoot, 'dist-b');
  const first = build({ outDir: firstOutDir, root: ROOT });
  const second = build({ outDir: secondOutDir, root: ROOT });

  assert.equal(second.indexHtml, first.indexHtml);
  assert.equal(second.downloadHtml, first.downloadHtml);
  assert.equal(second.manifest, first.manifest);
  assert.equal(second.sw, first.sw);
  assert.equal(second.cacheVersion, first.cacheVersion);
  assert.deepEqual(second.icons, first.icons);

  for (const file of ['index.html', 'promptador.html', 'manifest.webmanifest', 'sw.js']) {
    const firstContent = fs.readFileSync(path.join(firstOutDir, file));
    const secondContent = fs.readFileSync(path.join(secondOutDir, file));

    assert.ok(secondContent.equals(firstContent), `${file} deve ser determinístico`);
  }

  for (const icon of first.icons) {
    const firstIcon = fs.readFileSync(path.join(firstOutDir, 'icons', icon));
    const secondIcon = fs.readFileSync(path.join(secondOutDir, 'icons', icon));

    assert.ok(secondIcon.equals(firstIcon), `${icon} deve ser determinístico`);
  }
});

test('mudar o conteúdo do app muda a versão do cache e o sw.js gerado', async (t) => {
  const { build } = await import('../scripts/build.mjs');
  const tempRoot = createTempRoot(t);
  const projectRoot = path.join(tempRoot, 'project');
  const firstOutDir = path.join(tempRoot, 'dist-a');
  const secondOutDir = path.join(tempRoot, 'dist-b');

  fs.mkdirSync(projectRoot, { recursive: true });
  copyProject(ROOT, projectRoot);

  const first = build({ outDir: firstOutDir, root: projectRoot });
  const domainPath = path.join(projectRoot, 'src', 'domain.js');

  fs.writeFileSync(
    domainPath,
    `${fs.readFileSync(domainPath, 'utf8')}\n// mudança sintética\n`,
    'utf8',
  );

  const second = build({ outDir: secondOutDir, root: projectRoot });

  assert.notEqual(second.cacheVersion, first.cacheVersion);
  assert.ok(second.sw.includes(`const CACHE_VERSION = '${second.cacheVersion}';`));
  assert.notEqual(second.sw, first.sw);
  assert.notEqual(second.indexHtml, first.indexHtml);
});
