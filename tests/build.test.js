'use strict';

const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');

const ROOT = path.resolve(__dirname, '..');

function sha256Base64(content) {
  return createHash('sha256').update(content, 'utf8').digest('base64');
}

test('build gera os dois artefatos idênticos, sem recursos externos', async (t) => {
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
  assert.match(html, /id="theme-button"[^>]*type="button"[^>]*aria-label="Ativar tema escuro"/);
  assert.match(html, /class="icon theme-icon theme-icon-moon"/);
  assert.match(html, /class="icon theme-icon theme-icon-sun"/);
  assert.match(html, /\[data-theme='dark'\]/);
  assert.match(html, /class="drag-handle"[^>]*draggable="true"/);
  assert.match(html, /aria-label="Arraste para reordenar com o mouse"/);
  assert.match(html, /class="icon-button collapse-button"[^>]*aria-expanded="true"/);
  assert.match(html, /aria-label="Recolher sessão"/);
  assert.match(html, /aria-label="Remover sessão"/);
  assert.match(html, /is-drop-before/);
  assert.match(html, /is-drop-after/);
  assert.match(html, /id="copy-button"[^>]*aria-describedby="copy-hint"[^>]*disabled/);
  assert.match(html, /Nada para copiar/);
  assert.match(html, /id="add-form"/);
  assert.match(html, /<label[^>]*for="new-title"[^>]*>Título da nova sessão<\/label>/);
  assert.match(html, /id="new-title"[^>]*placeholder="Título da nova sessão"/);
  assert.match(html, /list="title-suggestions"/);
  assert.match(html, /id="title-suggestions"/);
  assert.match(html, /id="add-error"[^>]*role="alert"/);
  assert.match(html, /id="session-list"/);
  assert.match(html, /id="session-template"/);
  assert.match(html, /Escreva o conteúdo desta sessão…/);
  assert.match(html, /id="toast"[^>]*aria-live="polite"[^>]*aria-atomic="true"/);
  assert.doesNotMatch(html, /<!--\s*build:|\/build:/i);
  assert.doesNotMatch(html, /<script\s[^>]*src=|href="styles\.css"/i);
  assert.doesNotMatch(html, /\bhttps?:\/\//i);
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
