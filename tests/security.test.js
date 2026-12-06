'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const ROOT = path.resolve(__dirname, '..');
const SRC_DIR = path.join(ROOT, 'src');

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

test('código-fonte não contém sinks, APIs de rede ou padrões externos', () => {
  const scriptFiles = fs
    .readdirSync(SRC_DIR)
    .filter((file) => file.endsWith('.js'))
    .sort()
    .map((file) => `src/${file}`);
  const files = ['index.html', 'styles.css', ...scriptFiles];

  for (const file of files) {
    const content = read(file);

    for (const rule of RULES) {
      assert.doesNotMatch(content, rule.pattern, `${file} contém ${rule.label}`);
    }
  }
});
