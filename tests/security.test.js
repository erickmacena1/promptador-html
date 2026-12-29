'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const ROOT = path.resolve(__dirname, '..');
const SRC_DIR = path.join(ROOT, 'src');
const ALLOWED_GITHUB_URL = 'https://github.com/erickmacena1/promptador-html';

const RULES = [
  { label: 'innerHTML', pattern: /innerhtml/i },
  { label: 'outerHTML', pattern: /outerhtml/i },
  { label: 'insertAdjacentHTML', pattern: /insertadjacenthtml/i },
  { label: 'document.write', pattern: /document\s*\.\s*write/i },
  { label: 'eval', pattern: /\beval\s*\(/i },
  { label: 'new Function', pattern: /\bnew\s+Function\b/i },
  { label: 'fetch', pattern: /\bfetch\s*\(/i },
  { label: 'XMLHttpRequest', pattern: /xmlhttprequest/i },
  { label: 'WebSocket', pattern: /websocket/i },
  { label: 'sendBeacon', pattern: /sendbeacon/i },
  { label: 'URL externa', pattern: /\bhttps?:\/\//i },
  { label: 'atributo de evento inline', pattern: /\son[a-z]+\s*=/i },
  { label: 'atributo style inline', pattern: /\sstyle\s*=/i },
  { label: 'CSS @import', pattern: /@import/i },
  { label: 'CSS url(http...)', pattern: /url\(\s*['"]?https?:/i },
];

function read(relativePath) {
  return fs.readFileSync(path.join(ROOT, relativePath), 'utf8');
}

function sourceFiles() {
  const scriptFiles = fs
    .readdirSync(SRC_DIR)
    .filter((file) => file.endsWith('.js'))
    .sort()
    .map((file) => `src/${file}`);

  return ['index.html', 'styles.css', ...scriptFiles];
}

test('código-fonte não contém sinks, APIs de rede ou padrões externos', () => {
  const files = sourceFiles();

  for (const file of files) {
    const content = read(file);
    const scanContent =
      file === 'index.html' ? content.split(ALLOWED_GITHUB_URL).join('') : content;

    for (const rule of RULES) {
      assert.doesNotMatch(scanContent, rule.pattern, `${file} contém ${rule.label}`);
    }
  }
});

test('URL do GitHub é a única exceção e aparece uma única vez no index.html', () => {
  const files = sourceFiles();

  for (const file of files) {
    const content = read(file);
    const urlMatches = content.match(/\bhttps?:\/\/[^\s"'<>]+/gi) ?? [];

    if (file === 'index.html') {
      assert.equal(urlMatches.length, 1, 'index.html deve conter exatamente uma URL externa');
      assert.equal(urlMatches[0], ALLOWED_GITHUB_URL);
      assert.equal(
        content.split(ALLOWED_GITHUB_URL).length - 1,
        1,
        'a URL aprovada deve aparecer uma única vez',
      );

      const anchor = content.match(/<a\b[^>]*\bid="github-link"[^>]*>[\s\S]*?<\/a\s*>/i);
      assert.ok(anchor, 'o link GitHub aprovado deve existir');
      assert.match(anchor[0], new RegExp(`href="${ALLOWED_GITHUB_URL}"`));
      assert.match(anchor[0], /target="_blank"/);
      assert.match(anchor[0], /rel="noopener noreferrer"/);
      assert.match(anchor[0], />\s*GitHub\s*<\/a\s*>$/);
      assert.doesNotMatch(
        content.split(ALLOWED_GITHUB_URL).join(''),
        /\bhttps?:\/\//i,
        'nenhuma outra URL externa pode existir',
      );
    } else {
      assert.equal(urlMatches.length, 0, `${file} não pode conter URL externa`);
    }
  }
});
