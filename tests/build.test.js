'use strict';

const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');

const ROOT = path.resolve(__dirname, '..');
const ALLOWED_GITHUB_URL = 'https://github.com/erickmacena1/promptador-html';

function sha256Base64(content) {
  return createHash('sha256').update(content, 'utf8').digest('base64');
}

test('build gera os dois artefatos idênticos com a nova marcação e o GitHub aprovado', async (t) => {
  const { build } = await import('../scripts/build.mjs');
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'promptador-build-'));
  t.after(() => fs.rmSync(tempRoot, { force: true, recursive: true }));

  const outDir = path.join(tempRoot, 'dist');
  const { html } = build({ outDir, root: ROOT });
  const indexHtml = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');
  const downloadHtml = fs.readFileSync(path.join(outDir, 'promptador.html'), 'utf8');

  assert.equal(indexHtml, html);
  assert.equal(downloadHtml, html);
  assert.match(html, /<html lang="pt-BR"/);
  assert.match(html, /id="empty-state"/);
  assert.match(html, /Nenhuma sessão ainda\. Adicione a primeira acima\./);

  assert.match(html, /class="brand-svg brand-svg-light"[\s\S]*?fill="#1C6B58"/);
  assert.match(html, /class="brand-svg brand-svg-light"[\s\S]*?fill="#191B17"/);
  assert.match(html, /class="brand-svg brand-svg-dark"[\s\S]*?fill="#6FD0B6"/);
  assert.match(html, /class="brand-svg brand-svg-dark"[\s\S]*?fill="#EEEBE0"/);
  assert.match(html, /d="M35 12H26A9 9 0 0 0 17 21V25A9 9 0 0 0 26 34H35Z"/);
  assert.match(html, /class="brand-mark brand-mark-menu"/);

  assert.match(
    html,
    /id="theme-button"[^>]*type="button"[^>]*aria-label="Alternar para tema escuro"/,
  );
  assert.match(html, /class="icon theme-icon theme-icon-moon"/);
  assert.match(html, /class="icon theme-icon theme-icon-sun"/);
  assert.doesNotMatch(html, /Ativar tema/);

  const githubAnchor = html.match(/<a\b[^>]*\bid="github-link"[^>]*>[\s\S]*?<\/a\s*>/i);
  assert.ok(githubAnchor, 'o link GitHub deve existir no HTML');
  assert.match(githubAnchor[0], new RegExp(`href="${ALLOWED_GITHUB_URL}"`));
  assert.match(githubAnchor[0], /target="_blank"/);
  assert.match(githubAnchor[0], /rel="noopener noreferrer"/);
  assert.match(githubAnchor[0], />\s*GitHub\s*<\/a\s*>$/);
  assert.equal(html.split(ALLOWED_GITHUB_URL).length - 1, 1, 'URL do GitHub deve aparecer uma vez');
  assert.doesNotMatch(
    html.split(ALLOWED_GITHUB_URL).join(''),
    /\bhttps?:\/\//i,
    'outras URLs externas continuam proibidas',
  );

  assert.match(
    html,
    /id="menu-button"[^>]*aria-label="Mais opções"[^>]*aria-haspopup="menu"[^>]*aria-expanded="false"/,
  );
  assert.match(html, /id="mobile-menu"[^>]*role="menu"[^>]*aria-label="Mais opções"[^>]*hidden/);
  assert.match(
    html,
    /id="menu-theme-button"[^>]*role="menuitem"[^>]*aria-label="Alternar para tema escuro"/,
  );
  assert.match(html, /data-role="theme-menu-label"/);
  assert.match(html, /class="menu-divider"/);
  assert.match(html, /id="menu-github-slot"/);
  assert.doesNotMatch(html, /Instalar app/);

  assert.match(html, /class="button button-primary copy-button"/);
  assert.match(html, /id="copy-button"[^>]*aria-describedby="copy-hint"[^>]*disabled/);
  assert.match(html, /Nada para copiar/);
  assert.match(html, /id="copy-hint-slot"/);

  assert.match(html, /id="add-form"/);
  assert.match(html, /<label[^>]*for="new-title"[^>]*>Título da nova sessão<\/label>/);
  assert.match(html, /id="new-title"[^>]*placeholder="Título da nova sessão"/);
  assert.match(html, /list="title-suggestions"/);
  assert.match(html, /id="title-suggestions"/);
  assert.match(html, /id="add-error"[^>]*role="alert"[^>]*hidden/);
  assert.match(html, /id="add-error-text"/);
  assert.match(html, /Informe um título com pelo menos uma letra ou número\./);
  assert.match(html, /class="button button-secondary add-button"/);
  assert.match(html, /d="M12 5v14M5 12h14"/);

  assert.match(html, /\[data-theme='dark'\]/);
  assert.match(html, /#f3f2ed/i);
  assert.match(html, /#131512/i);
  assert.match(html, /#1c6b58/i);
  assert.match(html, /#6fd0b6/i);
  assert.match(html, /prefers-reduced-motion/);

  assert.match(html, /class="drag-handle"[^>]*draggable="true"/);
  assert.match(html, /aria-label="Arraste para reordenar com o mouse"/);
  assert.match(html, /class="icon-button collapse-button"[^>]*aria-expanded="true"/);
  assert.match(html, /aria-label="Recolher sessão"/);
  assert.match(html, /class="icon chevron-icon"/);
  assert.match(html, /class="icon-button move-button move-up-button"/);
  assert.match(html, /aria-label="Mover sessão para frente"/);
  assert.match(html, /class="icon-button move-button move-down-button"/);
  assert.match(html, /aria-label="Mover sessão para trás"/);
  assert.match(
    html,
    /class="icon-button remove-button"[^>]*title="Segure para remover"[^>]*aria-label="Remover sessão"/,
  );
  assert.match(html, /class="remove-ring"/);
  assert.match(html, /class="remove-ring-track"/);
  assert.match(html, /class="remove-ring-progress"/);
  assert.match(html, /is-drop-before/);
  assert.match(html, /is-drop-after/);
  assert.match(html, /id="session-list"/);
  assert.match(html, /id="session-template"/);
  assert.match(html, /Escreva o conteúdo desta sessão…/);
  assert.match(html, /id="toast"[^>]*role="status"[^>]*aria-live="polite"[^>]*aria-atomic="true"/);
  assert.match(html, /id="toast"[^>]*data-kind="success"/);
  assert.match(html, /class="icon toast-icon toast-icon-success"/);
  assert.match(html, /class="icon toast-icon toast-icon-error"/);
  assert.match(html, /id="toast-text"/);
  assert.match(html, /class="toast-text"/);
  assert.doesNotMatch(html, /<!--\s*build:|\/build:/i);
  assert.doesNotMatch(html, /<script\s[^>]*src=|href="styles\.css"/i);
});

test('build embute CSS e JS com hashes de CSP corretos', async (t) => {
  const { build } = await import('../scripts/build.mjs');
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'promptador-csp-'));
  t.after(() => fs.rmSync(tempRoot, { force: true, recursive: true }));

  const { html } = build({ outDir: path.join(tempRoot, 'dist'), root: ROOT });
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  const styles = [...html.matchAll(/<style>([\s\S]*?)<\/style>/g)];
  const cspMeta = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)"\s*\/?>/);

  assert.equal(scripts.length, 1, 'deve haver exatamente um bloco de script inline');
  assert.equal(styles.length, 1, 'deve haver exatamente um bloco de estilo inline');
  assert.equal((html.match(/<\/script>/gi) || []).length, 1, 'não deve haver </script> indevido');
  assert.equal((html.match(/<\/style>/gi) || []).length, 1, 'não deve haver </style> indevido');
  assert.ok(cspMeta, 'meta de CSP deve existir');

  const csp = cspMeta[1];
  const scriptHash = sha256Base64(scripts[0][1]);
  const styleHash = sha256Base64(styles[0][1]);

  assert.match(csp, /default-src 'none'/);
  assert.match(csp, /connect-src 'none'/);
  assert.match(csp, /img-src data:/);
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

test('build é determinístico', async (t) => {
  const { build } = await import('../scripts/build.mjs');
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'promptador-deterministic-'));
  t.after(() => fs.rmSync(tempRoot, { force: true, recursive: true }));

  const outDir = path.join(tempRoot, 'dist');
  const first = build({ outDir, root: ROOT }).html;
  const second = build({ outDir, root: ROOT }).html;

  assert.equal(second, first);
});
