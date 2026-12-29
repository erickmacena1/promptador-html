'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const {
  buildOutput,
  computeDropIndex,
  isValidTitle,
  reorderById,
  resolveTheme,
  slugify,
  uniqueTitles,
} = require('../src/domain.js');

function ids(sessions) {
  return sessions.map((session) => session.id);
}

test('slugify cobre a tabela obrigatória', () => {
  const cases = [
    ['Vaga 1', 'vaga_1'],
    ['A seguir', 'a_seguir'],
    ['Ação & Reação', 'acao_reacao'],
    ['1º Passo', 's_1_passo'],
    ['Pós-venda', 'pos_venda'],
    ['A-B', 'a_b'],
    ['  Múltiplos   espaços  ', 'multiplos_espacos'],
    ['A__B', 'a_b'],
    ['123', 's_123'],
    ['s_1', 's_1'],
    ['Añejo', 'anejo'],
    ['A - B', 'a_b'],
    ['A/B', 'ab'],
    ['A.B', 'ab'],
    ['A:B', 'ab'],
    ['Café', 'cafe'],
    ['Açúcar', 'acucar'],
    ['!!!', ''],
    ['', ''],
    ['   ', ''],
    ['_vaga_', 'vaga'],
    ['___', ''],
  ];

  for (const [input, expected] of cases) {
    assert.equal(slugify(input), expected, `slugify(${JSON.stringify(input)})`);
  }
});

test('slugify retorna vazio para entradas que não são string', () => {
  const invalidInputs = [null, undefined, 123, true, {}, [], () => 'Vaga'];

  for (const input of invalidInputs) {
    assert.equal(slugify(input), '', `slugify(${String(input)})`);
  }
});

test('isValidTitle aceita apenas títulos com slug não vazio', () => {
  assert.equal(isValidTitle('Vaga 1'), true);
  assert.equal(isValidTitle('  Vaga  '), true);
  assert.equal(isValidTitle('_vaga_'), true);
  assert.equal(isValidTitle(''), false);
  assert.equal(isValidTitle('   '), false);
  assert.equal(isValidTitle('!!!'), false);
  assert.equal(isValidTitle('___'), false);
  assert.equal(isValidTitle(null), false);
  assert.equal(isValidTitle(42), false);
});

test('buildOutput retorna vazio para entradas que não são array', () => {
  const invalidInputs = [null, undefined, 'sessões', 42, {}];

  for (const input of invalidInputs) {
    assert.equal(buildOutput(input), '');
  }
});

test('buildOutput gera uma sessão no formato aprovado', () => {
  const sessions = [{ id: 'a', title: 'Vaga 1', content: 'Descrição da vaga 1...' }];

  assert.equal(buildOutput(sessions), '<vaga_1>\nDescrição da vaga 1...\n</vaga_1>');
});

test('buildOutput mantém a ordem e separa blocos com uma linha em branco', () => {
  const sessions = [
    { id: 'a', title: 'Vaga 1', content: 'Primeira' },
    { id: 'b', title: 'A seguir', content: 'Segunda' },
  ];

  assert.equal(
    buildOutput(sessions),
    '<vaga_1>\nPrimeira\n</vaga_1>\n\n<a_seguir>\nSegunda\n</a_seguir>',
  );
});

test('buildOutput omite sessões com conteúdo vazio ou só espaços', () => {
  assert.equal(buildOutput([{ title: 'Vaga 1', content: '' }]), '');
  assert.equal(buildOutput([{ title: 'Vaga 1', content: '   ' }]), '');
  assert.equal(buildOutput([{ title: 'Vaga 1', content: '\n\t  \n' }]), '');
  assert.equal(
    buildOutput([
      { title: 'Vaga 1', content: '  ' },
      { title: 'A seguir', content: 'Conteúdo' },
    ]),
    '<a_seguir>\nConteúdo\n</a_seguir>',
  );
});

test('buildOutput omite defensivamente sessões inválidas', () => {
  const invalidSessions = [
    null,
    undefined,
    42,
    'sessão',
    [],
    {},
    { title: 'Vaga 1' },
    { title: 42, content: 'Conteúdo' },
    { title: 'Vaga 1', content: 42 },
    { title: '!!!', content: 'Conteúdo' },
    { title: '___', content: 'Conteúdo' },
  ];

  for (const session of invalidSessions) {
    assert.equal(buildOutput([session]), '', `sessão inválida: ${JSON.stringify(session)}`);
  }
});

test('buildOutput apara as extremidades e preserva quebras e linhas em branco internas', () => {
  const sessions = [{ title: 'Vaga 1', content: '\n  linha 1\n\nlinha 2  \n\n' }];

  assert.equal(buildOutput(sessions), '<vaga_1>\nlinha 1\n\nlinha 2\n</vaga_1>');
});

test('buildOutput copia conteúdo literal sem escapar HTML', () => {
  const content = '<script>alert(1)</script> & <img src=x onerror=alert(1)>';
  const sessions = [{ title: 'Teste', content }];

  assert.equal(buildOutput(sessions), `<teste>\n${content}\n</teste>`);
});

test('buildOutput permite tags repetidas para títulos repetidos', () => {
  const sessions = [
    { title: 'Vaga 1', content: 'Primeira' },
    { title: 'Vaga 1', content: 'Segunda' },
  ];

  assert.equal(
    buildOutput(sessions),
    '<vaga_1>\nPrimeira\n</vaga_1>\n\n<vaga_1>\nSegunda\n</vaga_1>',
  );
});

test('buildOutput inclui sessões colapsadas', () => {
  const sessions = [{ title: 'Vaga 1', content: 'Conteúdo', collapsed: true }];

  assert.equal(buildOutput(sessions), '<vaga_1>\nConteúdo\n</vaga_1>');
});

test('buildOutput não deixa newline no fim', () => {
  const output = buildOutput([
    { title: 'Vaga 1', content: 'Primeira' },
    { title: 'A seguir', content: 'Segunda' },
  ]);

  assert.ok(!output.endsWith('\n'), 'saída não deve terminar com newline');
  assert.equal(output.at(-1), '>');
});

test('uniqueTitles retorna array vazio para entrada inválida', () => {
  assert.deepEqual(uniqueTitles([]), []);
  assert.deepEqual(uniqueTitles(null), []);
  assert.deepEqual(uniqueTitles(undefined), []);
  assert.deepEqual(uniqueTitles('sessões'), []);
  assert.deepEqual(uniqueTitles({}), []);
});

test('uniqueTitles mantém a primeira grafia e ignora duplicatas e títulos vazios', () => {
  const sessions = [
    null,
    42,
    {},
    { title: 'Vaga 1' },
    { title: '  Vaga 1  ' },
    { title: 'A seguir' },
    { title: 'vaga 1' },
    { title: '  ' },
    { title: '!!!' },
    { title: '___' },
    { title: 42 },
    { title: 'A Seguir ' },
    { title: 'Descrição' },
  ];

  assert.deepEqual(uniqueTitles(sessions), ['Vaga 1', 'A seguir', 'Descrição']);
});

test('uniqueTitles preserva a ordem da primeira aparição', () => {
  const sessions = [{ title: 'B' }, { title: 'A' }, { title: 'b' }, { title: 'C' }];

  assert.deepEqual(uniqueTitles(sessions), ['B', 'A', 'C']);
});

test('reorderById move para o início, o meio e o fim sem mutar o original', () => {
  const sessions = [
    { id: 'a', title: 'A' },
    { id: 'b', title: 'B' },
    { id: 'c', title: 'C' },
  ];
  const snapshot = sessions.slice();

  assert.deepEqual(ids(reorderById(sessions, 'c', 0)), ['c', 'a', 'b']);
  assert.deepEqual(ids(reorderById(sessions, 'c', 1)), ['a', 'c', 'b']);
  assert.deepEqual(ids(reorderById(sessions, 'a', 2)), ['b', 'c', 'a']);
  assert.deepEqual(sessions, snapshot, 'array original não deve ser mutado');
  assert.equal(sessions[0].id, 'a');
});

test('reorderById mantém a posição quando o índice final é o atual', () => {
  const sessions = [
    { id: 'a', title: 'A' },
    { id: 'b', title: 'B' },
    { id: 'c', title: 'C' },
  ];

  assert.deepEqual(ids(reorderById(sessions, 'b', 1)), ['a', 'b', 'c']);
});

test('reorderById retorna cópia inalterada quando o id não existe', () => {
  const sessions = [
    { id: 'a', title: 'A' },
    { id: 'b', title: 'B' },
  ];
  const result = reorderById(sessions, 'inexistente', 0);

  assert.deepEqual(result, sessions);
  assert.notStrictEqual(result, sessions);
});

test('reorderById limita índices fora do intervalo', () => {
  const sessions = [
    { id: 'a', title: 'A' },
    { id: 'b', title: 'B' },
    { id: 'c', title: 'C' },
  ];

  assert.deepEqual(ids(reorderById(sessions, 'c', -10)), ['c', 'a', 'b']);
  assert.deepEqual(ids(reorderById(sessions, 'a', 99)), ['b', 'c', 'a']);
});

test('reorderById lida com array vazio e entradas defensivas', () => {
  assert.deepEqual(reorderById([], 'a', 0), []);
  assert.deepEqual(reorderById(null, 'a', 0), []);
  assert.deepEqual(reorderById('sessões', 'a', 0), []);

  const sessions = [{ id: 'a', title: 'A' }];
  const result = reorderById(sessions, 'a', Number.NaN);

  assert.deepEqual(result, sessions);
  assert.notStrictEqual(result, sessions);
});

test('computeDropIndex calcula antes/depois do alvo para cima e para baixo', () => {
  const sessions = [
    { id: 'a', title: 'A' },
    { id: 'b', title: 'B' },
    { id: 'c', title: 'C' },
    { id: 'd', title: 'D' },
  ];
  const cases = [
    ['a', 'c', false, 1],
    ['a', 'c', true, 2],
    ['d', 'b', false, 1],
    ['d', 'b', true, 2],
    ['c', 'a', false, 0],
    ['c', 'a', true, 1],
    ['a', 'b', false, 0],
    ['a', 'b', true, 1],
    ['d', 'c', false, 2],
    ['d', 'c', true, 3],
  ];

  for (const [draggedId, targetId, insertAfter, expected] of cases) {
    const index = computeDropIndex(sessions, draggedId, targetId, insertAfter);

    assert.equal(
      index,
      expected,
      `${draggedId} ${insertAfter ? 'depois' : 'antes'} de ${targetId}`,
    );
  }

  assert.deepEqual(ids(reorderById(sessions, 'a', computeDropIndex(sessions, 'a', 'c', true))), [
    'b',
    'c',
    'a',
    'd',
  ]);
  assert.deepEqual(ids(reorderById(sessions, 'd', computeDropIndex(sessions, 'd', 'b', false))), [
    'a',
    'd',
    'b',
    'c',
  ]);
});

test('computeDropIndex retorna -1 para destino inválido ou igual à origem', () => {
  const sessions = [
    { id: 'a', title: 'A' },
    { id: 'b', title: 'B' },
  ];

  assert.equal(computeDropIndex(sessions, 'a', 'a', false), -1);
  assert.equal(computeDropIndex(sessions, 'a', 'a', true), -1);
  assert.equal(computeDropIndex(sessions, 'a', 'inexistente', false), -1);
  assert.equal(computeDropIndex(sessions, 'inexistente', 'b', true), -1);
  assert.equal(computeDropIndex([], 'a', 'b', false), -1);
  assert.equal(computeDropIndex(null, 'a', 'b', true), -1);
});

test('resolveTheme dá prioridade à escolha explícita e segue o sistema como fallback', () => {
  assert.equal(resolveTheme('light', true), 'light');
  assert.equal(resolveTheme('dark', false), 'dark');
  assert.equal(resolveTheme(null, true), 'dark');
  assert.equal(resolveTheme(null, false), 'light');
  assert.equal(resolveTheme('auto', true), 'dark');
  assert.equal(resolveTheme('auto', false), 'light');
  assert.equal(resolveTheme(undefined, undefined), 'light');
});

test('domain expõe PromptadorDomain quando não há CommonJS (navegador)', () => {
  const source = fs.readFileSync(path.join(__dirname, '..', 'src', 'domain.js'), 'utf8');
  const sandbox = {};

  vm.runInNewContext(source, sandbox);

  assert.equal(typeof sandbox.PromptadorDomain, 'object');
  assert.equal(typeof sandbox.PromptadorDomain.slugify, 'function');
  assert.equal(typeof sandbox.PromptadorDomain.buildOutput, 'function');
  assert.equal(typeof sandbox.PromptadorDomain.computeDropIndex, 'function');
  assert.equal(sandbox.PromptadorDomain.slugify('Vaga 1'), 'vaga_1');
});
