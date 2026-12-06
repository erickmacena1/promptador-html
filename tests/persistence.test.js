'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const { STATE_KEY, STATE_VERSION, loadState, saveState } = require('../src/persistence.js');
const { FakeStorage } = require('./helpers/fake-storage.js');

function defaultState() {
  return { version: STATE_VERSION, theme: null, sessions: [] };
}

test('persistence expõe a chave e a versão aprovadas', () => {
  assert.equal(STATE_KEY, 'promptador-html:state:v1');
  assert.equal(STATE_VERSION, 1);
});

test('loadState retorna o estado padrão sem aviso quando a chave não existe', () => {
  const storage = new FakeStorage();
  const result = loadState(storage);

  assert.deepEqual(result, { state: defaultState(), warning: false });
  assert.equal(storage.reads, 1);
  assert.equal(storage.writes, 0, 'a leitura não deve gravar');
});

test('loadState carrega estado válido, apara títulos e ignora campos extras', () => {
  const raw = JSON.stringify({
    version: 1,
    theme: 'dark',
    extra: 'ignorado',
    sessions: [
      {
        id: 'a',
        title: '  Vaga 1  ',
        content: 'Conteúdo',
        collapsed: true,
        tag: 'vaga_1',
      },
      { id: 'b', title: 'A seguir', content: '', collapsed: false },
    ],
  });
  const storage = new FakeStorage({ [STATE_KEY]: raw });
  const result = loadState(storage);

  assert.deepEqual(result, {
    state: {
      version: STATE_VERSION,
      theme: 'dark',
      sessions: [
        { id: 'a', title: 'Vaga 1', content: 'Conteúdo', collapsed: true },
        { id: 'b', title: 'A seguir', content: '', collapsed: false },
      ],
    },
    warning: false,
  });
  assert.equal(storage.writes, 0, 'a leitura não deve gravar');
  assert.equal(storage.getItem(STATE_KEY), raw, 'o conteúdo bruto não deve ser alterado');
});

test('loadState inicia vazio com aviso quando getItem lança SecurityError', () => {
  const storage = new FakeStorage().failReads('SecurityError');
  const result = loadState(storage);

  assert.deepEqual(result, { state: defaultState(), warning: true });
  assert.equal(storage.writes, 0);
});

test('loadState inicia vazio com aviso para JSON inválido, versão ou topo inválidos', () => {
  const invalidValues = [
    '{',
    JSON.stringify({ version: 2, theme: null, sessions: [] }),
    JSON.stringify({ theme: null, sessions: [] }),
    JSON.stringify(null),
    JSON.stringify([]),
    JSON.stringify({ version: 1, theme: null, sessions: {} }),
    JSON.stringify({ version: 1, theme: null }),
  ];

  for (const raw of invalidValues) {
    const storage = new FakeStorage({ [STATE_KEY]: raw });

    assert.deepEqual(
      loadState(storage),
      { state: defaultState(), warning: true },
      `valor inválido: ${raw}`,
    );
    assert.equal(storage.writes, 0);
  }
});

test('loadState descarta sessões inválidas, preserva as válidas e avisa', () => {
  const validSessions = [
    { id: 'valida-1', title: 'Vaga 1', content: 'Primeira', collapsed: false },
    { id: 'valida-2', title: 'A seguir', content: 'Segunda', collapsed: true },
  ];
  const raw = JSON.stringify({
    version: 1,
    theme: null,
    sessions: [
      null,
      undefined,
      42,
      'sessão',
      [],
      {},
      { id: '', title: 'Sem id', content: '' },
      { id: '   ', title: 'Id em branco', content: '' },
      { id: 42, title: 'Id numérico', content: '' },
      { id: 'sem-titulo', content: 'Conteúdo' },
      { id: 'titulo-nao-string', title: 42, content: 'Conteúdo' },
      { id: 'titulo-vazio', title: '   ', content: 'Conteúdo' },
      { id: 'sem-conteudo', title: 'Sem conteúdo' },
      { id: 'conteudo-nao-string', title: 'Conteúdo numérico', content: 42 },
      validSessions[0],
      validSessions[1],
    ],
  });
  const storage = new FakeStorage({ [STATE_KEY]: raw });
  const result = loadState(storage);

  assert.equal(result.warning, true);
  assert.deepEqual(result.state.sessions, validSessions);
  assert.equal(storage.writes, 0);
});

test('loadState descarta sessão cujo título gera slug vazio e avisa', () => {
  const raw = JSON.stringify({
    version: 1,
    theme: null,
    sessions: [
      { id: 'invalida', title: '___', content: 'Conteúdo' },
      { id: 'valida', title: 'Vaga 1', content: 'Conteúdo' },
    ],
  });
  const result = loadState(new FakeStorage({ [STATE_KEY]: raw }));

  assert.equal(result.warning, true);
  assert.deepEqual(result.state.sessions, [
    { id: 'valida', title: 'Vaga 1', content: 'Conteúdo', collapsed: false },
  ]);
});

test('loadState normaliza theme inválido para null sem aviso', () => {
  const invalidThemes = ['auto', '', 42, true, undefined];

  for (const theme of invalidThemes) {
    const raw = JSON.stringify({ version: 1, theme, sessions: [] });
    const result = loadState(new FakeStorage({ [STATE_KEY]: raw }));

    assert.equal(result.state.theme, null, `theme inválido: ${String(theme)}`);
    assert.equal(result.warning, false);
  }
});

test('loadState normaliza collapsed ausente ou não booleano para false sem aviso', () => {
  const invalidValues = [undefined, null, 'true', 1, 0, {}];

  for (const collapsed of invalidValues) {
    const raw = JSON.stringify({
      version: 1,
      theme: null,
      sessions: [{ id: 'a', title: 'Vaga 1', content: '', collapsed }],
    });
    const result = loadState(new FakeStorage({ [STATE_KEY]: raw }));

    assert.equal(result.state.sessions[0].collapsed, false);
    assert.equal(result.warning, false);
  }
});

test('saveState grava a chave e o JSON versionado sem a tag derivada', () => {
  const storage = new FakeStorage();
  const state = {
    version: 1,
    theme: 'dark',
    sessions: [
      {
        id: 'a',
        title: '  Vaga 1  ',
        content: 'Conteúdo',
        collapsed: true,
        tag: 'vaga_1',
        extra: 'ignorado',
      },
    ],
  };

  assert.equal(saveState(storage, state), true);

  const stored = JSON.parse(storage.getItem(STATE_KEY));

  assert.deepEqual(stored, {
    version: 1,
    theme: 'dark',
    sessions: [{ id: 'a', title: 'Vaga 1', content: 'Conteúdo', collapsed: true }],
  });
  assert.equal(stored.sessions[0].tag, undefined);
});

test('saveState não muta o estado de entrada', () => {
  const state = {
    version: 1,
    theme: 'light',
    sessions: [{ id: 'a', title: ' Vaga 1 ', content: 'Conteúdo', collapsed: false, tag: 'x' }],
  };
  const snapshot = JSON.parse(JSON.stringify(state));

  assert.equal(saveState(new FakeStorage(), state), true);
  assert.deepEqual(state, snapshot);
});

test('saveState retorna falha sem lançar para QuotaExceededError e SecurityError', () => {
  for (const name of ['QuotaExceededError', 'SecurityError']) {
    const storage = new FakeStorage().failWrites(name);

    assert.equal(saveState(storage, defaultState()), false, name);
  }
});

test('saveState tenta novamente e grava após o storage se recuperar', () => {
  const storage = new FakeStorage().failWrites('QuotaExceededError');

  assert.equal(saveState(storage, defaultState()), false);

  storage.recover();

  assert.equal(saveState(storage, { ...defaultState(), theme: 'light' }), true);
  assert.deepEqual(JSON.parse(storage.getItem(STATE_KEY)), {
    version: 1,
    theme: 'light',
    sessions: [],
  });
});

test('loadState e saveState não lançam quando o storage é ausente', () => {
  for (const storage of [null, undefined, {}]) {
    assert.deepEqual(loadState(storage), { state: defaultState(), warning: true });
    assert.equal(saveState(storage, defaultState()), false);
  }
});

test('persistence expõe PromptadorPersistence quando não há CommonJS (navegador)', () => {
  const source = fs.readFileSync(path.join(__dirname, '..', 'src', 'persistence.js'), 'utf8');
  const sandbox = { PromptadorDomain: require('../src/domain.js') };

  vm.runInNewContext(source, sandbox);

  assert.equal(typeof sandbox.PromptadorPersistence, 'object');
  assert.equal(sandbox.PromptadorPersistence.STATE_KEY, STATE_KEY);
  assert.equal(typeof sandbox.PromptadorPersistence.loadState, 'function');
  assert.equal(typeof sandbox.PromptadorPersistence.saveState, 'function');
});
