# Prompt da Etapa 1 — Domínio e build

- **Versão:** 1.2 (Fase 8; regras de estado atualizadas em 2026-12-07)
- **Data:** 2026-12-06
- **Status:** executada em 2026-12-06 (commit `f44e246` em `main`, antes desta política). As
  instruções de Git abaixo valem para reexecuções autorizadas e para as etapas seguintes.
- **Dependência:** Etapa 0 aprovada.
- **Uso:** colar este conteúdo em uma sessão de agente em contexto limpo, na raiz do repositório.
  Não execute duas etapas na mesma sessão.

## 1. Papel e contexto

Você é o agente de implementação do **promptador-html**, um projeto Pequeno, offline e em pt-BR.
Leia integralmente, antes de alterar arquivos:

- `AGENTS.md`
- `PROGRESS.md`
- `docs/01-especificacao.md` (RF-05, RF-08 a RF-11; CS-02, CS-04)
- `docs/03-arquitetura.md` (modelo, regras de domínio e fluxos)
- `docs/05-qualidade-e-testes.md` (gates, casos obrigatórios, CSP e segurança)
- `docs/06-plano-de-etapas.md` (Etapa 1)
- `src/domain.js`, `scripts/build.mjs`, `tests/build.test.js`, `index.html` e `styles.css`

A Etapa 0 já entregou o shell, o build com CSP, o CI e o hook. Não refaça o setup e não altere
requisitos.

## 2. Objetivo

Implementar o núcleo puro do domínio e consolidar o artefato único com CSP, sem entregar ainda
interações de sessão, persistência, tema aplicado ou drag-and-drop.

## 3. Escopo

1. Implementar `src/domain.js` com funções puras exportadas por UMD-lite:
   - `module.exports` no Node;
   - `PromptadorDomain` no navegador.
2. Criar `tests/domain.test.js` com os casos obrigatórios.
3. Criar `tests/security.test.js` conforme a varredura estática aprovada.
4. Ajustar `tests/build.test.js` apenas se necessário para cobrir o shell e o artefato desta
   etapa.
5. Garantir que o shell carregue os três scripts na ordem `domain` → `persistence` → `app` e
   exiba o estado vazio com o botão "Copiar resultado" desabilitado. Não adicionar a barra de
   adição nem comportamento de sessões.

### 3.1 Contrato de `src/domain.js`

Implemente as funções abaixo. Elas não podem acessar DOM, `localStorage`, `window`, rede ou
estado global mutável. Trate entradas inesperadas de forma defensiva, sem lançar exceções.

#### `slugify(title)`

1. Se `title` não for string, retornar `""`.
2. Normalizar em NFD e remover marcas de acentuação.
3. Converter para minúsculas.
4. Manter apenas `a-z`, `0-9`, espaços e `_`; remover todo o resto (inclusive `º`, `&` e
   pontuação).
5. Aparar as extremidades, trocar espaços por `_`, colapsar `_` repetidos e remover `_` do início
   e do fim.
6. Se o resultado começar com dígito, prefixar `s_`.
7. Retornar string vazia se não sobrar nada.

Casos obrigatórios (todos devem estar em `tests/domain.test.js`):

| Entrada                   | Saída esperada      |
| ------------------------- | ------------------- |
| `Vaga 1`                  | `vaga_1`            |
| `A seguir`                | `a_seguir`          |
| `Ação & Reação`           | `acao_reacao`       |
| `1º Passo`                | `s_1_passo`         |
| `Pós-venda`               | `posvenda`          |
| `  Múltiplos   espaços  ` | `multiplos_espacos` |
| `A__B`                    | `a_b`               |
| `123`                     | `s_123`             |
| `s_1`                     | `s_1`               |
| `Añejo`                   | `anejo`             |
| `A - B`                   | `a_b`               |
| `A/B`                     | `ab`                |
| `A.B`                     | `ab`                |
| `A:B`                     | `ab`                |
| `Café`                    | `cafe`              |
| `Açúcar`                  | `acucar`            |
| `!!!`                     | `""`                |
| `""` / `"   "`            | `""`                |
| `_vaga_`                  | `vaga`              |
| `___`                     | `""`                |

#### `isValidTitle(title)`

Retornar `true` somente quando `title` for string e `slugify(title)` não for vazio. Não alterar o
título original.

#### `buildOutput(sessions)`

- Aceitar apenas array; qualquer outro valor retorna `""`.
- Considerar somente objetos de sessão com `slugify(session.title)` não vazio e conteúdo string
  cujo `trim()` não seja vazio. Sessões nulas, não objetos ou com campos inválidos são omitidas
  defensivamente. Sessões colapsadas participam normalmente.
- Aparar o conteúdo nas extremidades, preservando quebras e linhas em branco internas.
- Gerar cada bloco exatamente assim, sem indentação adicional:

```text
<tag>
conteúdo
</tag>
```

- Juntar os blocos com exatamente uma linha em branco (`\n\n`), sem newline final.
- Copiar o conteúdo literalmente: não escapar `<`, `>`, `&` nem qualquer outro caractere.
- Não persistir nem retornar a tag como campo do estado; a tag é sempre derivada.

Casos obrigatórios: nenhuma sessão; uma sessão; várias na ordem; conteúdo vazio ou só espaços
omitido; slug vazio omitido defensivamente; conteúdo aparado nas bordas com quebras internas
preservadas; `<script>alert(1)</script>` literal; títulos repetidos gerando tags repetidas;
sessão colapsada incluída; linhas em branco internas preservadas; saída sem newline no fim.

#### `uniqueTitles(sessions)`

Retornar os títulos únicos para o `datalist`, na ordem da primeira aparição, sem diferenciar
maiúsculas/minúsculas, mantendo a grafia (aparada) da primeira ocorrência e ignorando sessões
nulas/não objetos, títulos vazios ou que não sejam string. Aceitar array; qualquer outro valor
retorna `[]`.

#### `reorderById(sessions, id, targetIndex)`

Retornar **um novo array**, sem mutar o original. Se `id` não existir ou a entrada não for array,
retornar uma cópia inalterada (ou `[]` para entrada inválida). Remover o item e inseri-lo de modo
que ele fique no índice final `targetIndex`, limitado a `[0, sessions.length - 1]` (o índice final
na lista, não uma posição intermediária após a remoção). Cobrir: mover para o início, meio e fim;
índice igual ao atual; id inexistente; índice fora do intervalo (clamp); array vazio; conferir que
o array original não foi mutado.

#### `resolveTheme(theme, prefersDark)`

Função pura auxiliar: retornar `"light"` ou `"dark"`. Se `theme` for exatamente `"light"` ou
`"dark"`, ele prevalece; caso contrário, retornar `"dark"` quando `prefersDark` for verdadeiro e
`"light"` nos demais casos. Ela será usada na Etapa 3; não aplicar tema nesta etapa.

## 4. Shell e build

- Manter `index.html` sem funcionalidades de sessão. O estado vazio deve usar o texto aprovado:
  "Nenhuma sessão ainda. Adicione a primeira acima." (o texto atual pode ser ajustado somente se
  necessário para refletir o estado da etapa).
- O botão "Copiar resultado" permanece desabilitado.
- Manter `scripts/build.mjs` com inlining de CSS e dos três módulos, CSP com hashes SHA-256,
  geração de `dist/index.html` e `dist/promptador.html` idênticos e rejeição de recursos externos.
  Corrija o build apenas se um caso aprovado falhar.
- `index.html` de desenvolvimento usa scripts clássicos locais; `dist/` é gerado e nunca editado
  à mão.

## 5. Testes obrigatórios

- `tests/domain.test.js`: todos os casos de `slugify`, `isValidTitle`, `buildOutput`,
  `uniqueTitles`, `reorderById` e `resolveTheme` descritos acima.
- `tests/build.test.js`: manter as verificações atuais de artefatos idênticos, CSS e três módulos
  inlinados na ordem correta, ausência de recursos externos, CSP sem `unsafe-inline`/`unsafe-eval`,
  hashes conferidos, ausência de `</script>`/`</style>` indevidos e build determinístico. Ajustar
  para o shell desta etapa se necessário.
- `tests/security.test.js`: ler `index.html`, `styles.css` e `src/*.js` e falhar se encontrar
  `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval(`, `new Function`,
  `fetch(`, `XMLHttpRequest`, `WebSocket`, `sendBeacon`, `http://`, `https://`, atributos de
  evento inline (`onclick=`, `onload=` etc.) no HTML, ou `@import`/`url(http...)` no CSS. É uma
  proteção contra regressões, não uma prova de segurança.
- Testes em CommonJS com `node:test` e `node:assert`; sem navegador, rede ou `localStorage` real.

## 6. Fora do escopo e proibições

- Não implementar adicionar/editar/remover/colapsar sessões, persistência, tema aplicado,
  drag-and-drop, `localStorage` ou `matchMedia` no app.
- Não adicionar dependências, frameworks, CDNs, fontes externas, imagens remotas ou telemetria.
- Não usar `eval`, `new Function`, `document.write`, `outerHTML`, `insertAdjacentHTML`, atributos
  de evento inline ou `style=""` inline.
- Não usar `innerHTML` com dados do usuário; nesta etapa nem sequer introduza UI de sessão.
- Não alterar `dist/` manualmente, não fazer push, merge ou rebase e não enfraquecer
  testes/gates.
- Não avançar para a Etapa 2.

### Política de Git

- **Git:** trabalhe numa branch própria da etapa (`etapa-01`). Ao concluir com todos os gates
  passando, substitua o estado em `PROGRESS.md`, acrescente a entrada em `docs/historico.md` e
  faça o commit (um ou mais, padrão convencional, citando IDs de requisitos). Nunca commite com
  gate falhando nem desative testes para passar. Não faça push, merge nem rebase: isso é decisão
  do usuário. Ao terminar, deixe a árvore de trabalho limpa e informe o hash do commit.
- Para uma reexecução autorizada, crie a branch `etapa-01` a partir da base indicada pelo usuário;
  a execução original foi feita em `main` antes desta política e não deve ser reescrita.
- Antes de editar, confirme que a árvore está limpa. Se houver alterações alheias ou trabalho não
  relacionado na branch, pare e peça decisão.
- Use Conventional Commits em pt-BR (`feat:`, `fix:`, `test:`, `docs:`, `refactor:`, `chore:`),
  citando os IDs de requisitos no assunto ou no corpo. Exemplo:
  `feat(domain): implementa slug e saída (RF-07, RF-08, RF-09)`.
- Faça commits pequenos e coerentes; o commit final inclui o `PROGRESS.md` substituído e a entrada
  em `docs/historico.md`. Rode `npm run ci` antes de cada commit; o hook de pre-commit também
  executa os gates.
- Não faça push, merge, rebase, tag ou force-push. A integração da branch é decisão do usuário.
- Ao terminar, `git status --short` deve estar vazio. Informe a branch e o hash curto do commit
  final (`git rev-parse --short HEAD`).

## 7. Sequência sugerida

1. Ler os documentos e o código atual.
2. Implementar o domínio e os testes de domínio.
3. Implementar a varredura de segurança e ajustar os testes de build.
4. Rodar os gates, corrigir a causa de qualquer falha e revisar o diff completo.
5. Substituir o estado em `PROGRESS.md` e acrescentar a entrada da etapa em `docs/historico.md`.

## 8. Gates e critérios de aceite

```sh
npm run ci
```

- Todos os casos obrigatórios passam.
- `buildOutput` não escapa conteúdo e não deixa newline final.
- Os artefatos são idênticos, sem URLs externas, com CSP válida sem `unsafe-inline` nem
  `unsafe-eval`.
- `security.test.js` passa.
- Nenhum requisito fora do escopo foi implementado; nenhuma dependência foi adicionada.
- `PROGRESS.md` substituído (estado atual) e entrada curta em `docs/historico.md`.
- Branch `etapa-01` com commits convencionais citando requisitos, árvore limpa e hash informado;
  nenhum push, merge ou rebase realizado.

## 9. Relatório final e parada

Apresente um relatório curto em pt-BR com:

1. Resumo do que foi implementado e requisitos cobertos.
2. Gates executados e resultado.
3. Branch, hash do commit final e árvore limpa.
4. Pendências, riscos, limitações e confirmação de que nada fora do escopo foi alterado.

Os detalhes de arquivos e saídas de gate ficam no commit e no CI.

Depois, **pare e peça aprovação**. Não inicie a Etapa 2 sem um "aprovado" explícito do usuário.
