# PROGRESS — promptador-html

> Estado atual do projeto. Ler no início de cada sessão; atualizar ao fim de cada fase.

## Estado

- **Porte:** Pequeno (aprovado na Fase 0)
- **Fase atual:** 9 — Execução (E1, E2, E3, E4 e M1 aprovados; E3/E4 integradas em `main`; M2
  aprovado em 2026-12-06)
- **Etapa atual:** E4 — Reordenação, acessibilidade e acabamento (integrada em `main` e publicada no
  Pages em 2026-12-06; **M2 aprovado em 2026-12-06**)
- **Última atualização:** 2026-12-06

## Ideia (resumo)

Página HTML única ("promptador") que ajuda a escrever prompts de forma estruturada. Sessões = blocos de título + conteúdo livre, adicionáveis, removíveis, reordenáveis por arrastar e colapsáveis. O título vira uma tag HTML (ex.: "Vaga 1" → `vaga_1`). O botão de copiar gera o conteúdo das sessões como tags HTML. Tema claro/escuro; dados persistidos no navegador; funciona offline, sem banco de dados.

## Decisões

- **D-001 (aprovada):** Porte **Pequeno** — app estático de página única, sem backend, banco, autenticação ou integrações externas; requisitos centrais cabem em um MVP enxuto.
- **D-002 (aprovada):** A **lista de sessões comuns** entra no MVP como único extra, por não alterar o modelo de dados. Demais extras ficam para versões futuras.
- **D-003:** Saída em bloco multilinha (`<tag>`, conteúdo e `</tag>` em linhas próprias), com uma linha em branco entre sessões; somente sessões com conteúdo; conteúdo literal, sem escaping.
- **D-004:** Slug normalizado (minúsculas, sem acentos, pontuação removida, espaços → `_`, prefixo `s_` para dígito inicial); títulos repetidos permitidos; título vazio ou com slug vazio bloqueado.
- **D-005:** "Lista de sessões comuns" vira **sugestões dos títulos já usados**, sem lista fixa.
- **D-006:** Autosave de sessões (título, conteúdo e ordem), colapso e tema; um único workspace/prompt.
- **D-007 (aprovada):** Especificação v1.0 registrada em `docs/01-especificacao.md`.
- **D-008 (aprovada):** Remoção com confirmação nativa; botão copiar desabilitado sem conteúdo; layout vertical de cartões com etiqueta da tag. Interfaces v1.0 em `docs/02-interfaces.md`.
- **D-009 (aprovada):** Arquitetura v1.0 em `docs/03-arquitetura.md`: estado em memória, persistência JSON versionada, domínio em funções puras e adaptadores de clipboard/tema.
- **D-010 (aprovada):** Stack em `docs/04-tecnologias.md` e ADRs 001–004: HTML/CSS/JS vanilla, build zero-dependência para HTML único, `localStorage`, npm + ESLint + Prettier + `node:test`, sem TypeScript.
- **D-011 (aprovada):** Publicação no **GitHub Pages** via GitHub Actions após os gates, com `dist/index.html` como entrada e `dist/promptador.html` para download. Registrada no `docs/04-tecnologias.md` (v1.1) e no `docs/adr/005-github-pages.md`.
- **D-012 (aprovada):** Gates da Fase 5 em `docs/05-qualidade-e-testes.md`: ESLint, Prettier, `node:test`, build, `npm audit`, gitleaks, Dependabot, CI e pre-commit nativo; sem typecheck, E2E ou cobertura mínima obrigatória (justificativas no documento).
- **D-013 (aprovada):** CSP restritiva no `dist/`, com hashes SHA-256 para o script e o estilo inline, sem `unsafe-inline`, injetada pelo build.
- **D-014 (aprovada):** Teste estático de segurança (`tests/security.test.js`) contra sinks perigosos e APIs de rede no código-fonte.
- **D-015 (aprovada):** Ajuste de slug: remover `_` das extremidades após o colapso; slug vazio é rejeitado (`"_vaga_"` → `vaga`, `"___"` → inválido). Aplicado em `docs/01-especificacao.md` v1.1 e `docs/03-arquitetura.md` v1.1.
- **D-016 (aprovada):** Plano de etapas em `docs/06-plano-de-etapas.md`: E0 preparação, E1 domínio/build, E2 sessões/saída/cópia (marco M1), E3 persistência/tema, E4 reordenação/acabamento (marco M2), com roteiros humanos `docs/testes/marco-01.md` e `marco-02.md`.
- **D-017 (aprovada):** Setup da Fase 7: Node 22 + npm, ESLint 10/Prettier 3/`@eslint/js` 10 e `node:test`; build zero-dependência com CSP por hashes; workflow único `ci.yml` (qualidade + deploy do artefato `dist/`); hook nativo executando `npm run ci`; nenhuma dependência de runtime. Aprovada em 2026-12-06.
- **D-018 (aprovada em 2026-12-06):** Prompts de execução por etapa em `docs/prompts/etapa-00.md` a `etapa-04.md` e prompt de revisão independente em `docs/prompts/revisao.md`. Cada prompt fixa objetivo, escopo, fora de escopo, testes, gates, relatório e parada para aprovação; M1/M2 exigem roteiro humano e "aprovado" registrado; a revisão roda em contexto limpo, lista achados por prioridade e não corrige nada sem aprovação.
- **D-019 (aprovada em 2026-12-06):** Fluxo de Git por etapa: branch `etapa-NN`, commits convencionais em pt-BR citando IDs de requisitos, sem push/merge/rebase; ao fim, `PROGRESS.md` atualizado, árvore limpa e hash do commit informado. Solicitada pelo usuário.
- **D-020 (implementada em 2026-12-06; aprovação pendente no M2):** DnD HTML5 somente pelo handle e com mouse; id no `text/plain` via `setData`, `effectAllowed`/`dropEffect` `move`, cálculo antes/depois pelo meio do cartão em função pura, indicador visual, `reorderById` e gravação imediata (`saveNow`) com cancelamento do debounce; o indicador é limpo ao sair da lista e o estado de arraste em `dragend`/drop fora. Sem alternativa por teclado/toque.
- **D-021 (implementada em 2026-12-06; aprovação pendente no M2):** Sugestões derivadas dos títulos válidos atuais, sem duplicatas case-insensitive e na ordem de primeira aparição; sem lista fixa. Acessibilidade revisada com labels, `aria-label` dinâmico, `aria-expanded`, `aria-describedby`, toast `aria-live`, foco visível e ordem de tabulação nativa.

## Premissas

- **P-01:** Interface em pt-BR.
- **P-02:** Título editável após a criação.
- **P-03:** Tema inicial segue o sistema; alternância manual persiste.
- **P-04:** Sugestões vêm dos títulos existentes, únicas e sem diferenciar maiúsculas/minúsculas.
- **P-05:** Na saída, conteúdo aparado nas extremidades; sessões colapsadas participam.
- **P-06:** Chrome, Edge e Firefox recentes; Safari em best-effort.
- **P-07:** Um único prompt/workspace por navegador.
- **P-08 (aprovada):** Títulos são aparados nas extremidades ao serem salvos; o slug também remove `_` das extremidades.

## Setup da Fase 7 (E0)

Executado em 2026-12-06:

- `git init -b main`; hook nativo instalado (`core.hooksPath=.githooks`).
- `package.json` e `package-lock.json`; devDependencies `eslint@10.16.0`, `@eslint/js@10.0.1` e `prettier@3.10.2`; zero dependências de runtime.
- Shell mínimo em `index.html` e `styles.css`; esqueletos em `src/`; build em `scripts/build.mjs`; instalação de hooks em `scripts/install-hooks.mjs`.
- Testes de build, CSP e determinismo em `tests/build.test.js`; CI/Pages em `.github/workflows/ci.yml`; Dependabot; `AGENTS.md`; `README.md`.
- Verificações: `npm ci` OK; `npm run ci` OK (3 testes); `npm audit --audit-level=high` sem vulnerabilidades; hook de pre-commit executado com sucesso; `dist/index.html` e `dist/promptador.html` idênticos e abertos via `file://` no Chrome sem mensagens de console e com apenas a requisição do documento.
- Repositório remoto público criado em `https://github.com/erickmacena1/promptador-html`; `origin` adicionado. O push inicial foi concluído em 2026-12-06 (`main` → `origin/main`, commits `789748c` e `26dc707`) após configurar o Git Credential Manager do Windows apenas no `.git/config` local; nenhum segredo foi versionado.
- O primeiro run **CI e Pages** (`47690593881`, commit `26dc707`) falhou apenas no gitleaks: o `gitleaks-action@v2` usa `<base>^..<head>` e o push inicial tinha dois commits, com o primeiro sem pai. Os demais gates passaram.
- O run seguinte (`47690660747`, commit `ac14a23`) passou em todos os passos e publicou no Pages. O site `https://erickmacena1.github.io/promptador-html/` responde 200, o HTML publicado é idêntico ao `dist/index.html` local (SHA-256 `1b11b3f77a1d8d2f9e792a7c22afd8fcc725951afb79e18a5c60f2ebb39f05ac`) e o Chrome não registrou mensagens de console nem requisições além do documento.
- Pendente: definição da licença.

## Fase 8 — Prompts de execução e revisão

Executada em 2026-12-06, sem alterar código de aplicação, dependências ou artefatos:

- `docs/prompts/etapa-00.md`: registro histórico da Etapa 0 (preparação), já executada na Fase 7; não deve ser reexecutada sem autorização.
- `docs/prompts/etapa-01.md`: Etapa 1 — domínio puro, testes obrigatórios, build, CSP e varredura de segurança.
- `docs/prompts/etapa-02.md`: Etapa 2 — sessões em memória, saída e cópia; termina no teste humano do M1.
- `docs/prompts/etapa-03.md`: Etapa 3 — persistência, autosave, restauração, tema e resiliência.
- `docs/prompts/etapa-04.md`: Etapa 4 — drag-and-drop, acessibilidade, desempenho, README e M2.
- `docs/prompts/revisao.md`: revisão independente em contexto limpo, após M1/M2, com achados por prioridade e nenhuma correção sem aprovação.
- Todos os prompts exigem leitura de `AGENTS.md` e dos documentos aprovados, delimitam fora de escopo, repetem os gates e proíbem dependências/redes/gates enfraquecidos. Os prompts de marco exigem teste humano e não permitem registrar "aprovado" sem o usuário.
- Verificação: `npm run ci` verde; nenhuma dependência de runtime ou de desenvolvimento adicionada; `dist/` não é fonte de verdade.
- Aprovação: humano, 2026-12-06. A Fase 9 não foi iniciada a pedido do usuário.

## Fase 9 — Etapa 1: domínio e build

Executada em 2026-12-06 e **aprovada pelo usuário em 2026-12-06**:

- `src/domain.js`: `slugify`, `isValidTitle`, `buildOutput`, `uniqueTitles`, `reorderById` e
  `resolveTheme`, exportadas por UMD-lite (`module.exports` no Node e `PromptadorDomain` no
  navegador). Funções puras, sem DOM, storage ou rede; entradas inesperadas são tratadas sem
  exceção.
- `tests/domain.test.js`: tabela obrigatória de `slugify`, entradas não string, `isValidTitle`,
  todos os cenários de `buildOutput`, `uniqueTitles`, `reorderById` (início/meio/fim, índice
  atual, id inexistente, clamp, array vazio, não mutação) e `resolveTheme`; inclui a exportação
  no caminho de navegador.
- `tests/security.test.js`: varredura estática de `index.html`, `styles.css` e `src/*.js` contra
  sinks de HTML, `eval`/`new Function`, APIs de rede, URLs externas, atributos de evento inline e
  `@import`/`url(http...)` em CSS.
- `tests/build.test.js`: acrescentadas a ordem `domain → persistence → app`, a contagem de tags
  de fechamento e a presença do texto aprovado do estado vazio.
- `index.html`: estado vazio ajustado para "Nenhuma sessão ainda. Adicione a primeira acima.";
  botão "Copiar resultado" permanece desabilitado; nenhuma UI de sessão adicionada.
- Decisões de implementação: apenas o espaço literal vira `_` em `slugify` (tabs e quebras são
  removidos); `reorderById` devolve cópia inalterada para id inexistente ou `targetIndex` não
  finito e ignora entradas que não são objetos; `uniqueTitles` deduplica somente por
  maiúsculas/minúsculas, mantendo a grafia aparada da primeira ocorrência.
- Verificações: `npm run ci` verde (lint, Prettier, 27 testes, build); `dist/index.html` e
  `dist/promptador.html` idênticos (SHA-256
  `038e8d17d2cbe11ef10bc3b82db1057a4aa5c7e2a1f40185652eb7767fa69e79`), CSP com hashes
  SHA-256, sem `unsafe-inline`/`unsafe-eval` e sem recursos externos.
- Aprovação: humano (usuário), 2026-12-06.
- Entrega: commit `f44e246` em `main`, anterior à política de Git por etapa; o histórico não será
  reescrito. A política vale para E2–E4 e reexecuções autorizadas.

## Ajuste de processo — Git por etapa (2026-12-06)

Solicitado pelo usuário após a execução da E1:

- A E1 foi executada antes do ajuste, no commit `f44e246` em `main` (ainda não pushado); não
  haverá rebase/reescrita desse histórico.
- `docs/prompts/etapa-01.md` a `etapa-04.md`, `AGENTS.md`, `docs/06-plano-de-etapas.md` e
  `docs/prompts/revisao.md` passam a exigir: branch `etapa-NN` a partir da base aprovada;
  commits convencionais em pt-BR citando IDs de requisitos; gates verdes antes de cada commit;
  nenhum push, merge, rebase, tag ou force-push; árvore limpa e hash do commit final informado.
- `docs/prompts/etapa-00.md` é histórico; a política não se aplica retroativamente.
- O teste humano do M1/M2 deve ser feito sobre o commit final da branch da etapa, sem alterações
  pendentes.
- Verificação: ajuste documental em commit local; sem push, merge ou rebase.

## Fase 9 — Etapa 2: sessões, saída e cópia

Executada em 2026-12-06 na branch `etapa-02`, a partir de `main`; **M1 aprovado pelo usuário em 2026-12-06**:

- `index.html`: barra de adição com label, `datalist`, botão "Adicionar" e região de erro
  (`role="alert"`); dica visível "Nada para copiar"; lista `<ul>` e `<template>` estático do
  cartão (handle decorativo, colapso, título editável, tag, remover e conteúdo).
- `src/app.js`: estado único em memória (`sessions`), com `id` por `crypto.randomUUID()` e fallback;
  adicionar (trim + `isValidTitle`), editar título (tag derivada), editar conteúdo, colapsar,
  remover com `window.confirm`, sugestões via `uniqueTitles`, saída via `buildOutput`, clipboard com
  API + fallback `textarea`/`execCommand` em `finally` e toast de 2 s. Sem persistência, tema, DnD,
  `localStorage` ou rede.
- `styles.css`: identidade da Fase 2 — uma coluna de ~900 px, cartões com borda sutil e raio de
  8 px, UI sans-serif, tags monoespaçadas, contraste e foco visível; tema claro ativo.
- `tests/build.test.js`: shell da etapa (barra, datalist, erro, lista, template, dica e toast)
  somado às verificações de artefato, CSP e determinismo. `tests/security.test.js` permaneceu
  inalterado e verde.
- `README.md`: estado atual atualizado para a E2; a persistência aparece como Etapa 3 e os dados
  como em memória nesta etapa.
- Decisões de UI: a dica "Nada para copiar" é texto visível ao lado do botão desabilitado, além de
  `aria-describedby`; o cartão é clonado de um `<template>` estático, sem `innerHTML`; títulos
  inválidos durante a edição mantêm o último válido no estado; a tag nunca é armazenada.
- Verificações: `npm run ci` verde (lint, Prettier, 27 testes e build); artefatos idênticos
  (SHA-256 `60e4a96a261d71bb76bd8d9ba2abf85285bd89183862b1ffa75712342504823a`); CSP com hashes,
  sem `unsafe-inline`/`unsafe-eval` e sem recursos externos.
- Limitações do M1: recarregar perde os dados; sem tema escuro e sem reordenação.
- M1: roteiro `docs/testes/marco-01.md` executado em 2026-12-06; 21 passos marcados como S;
  checklists de segurança e visual completos; resultado "Aprovado", validado por Erick.
- O roteiro registra o commit final `f690246` e o `dist/` com SHA-256
  `60e4a96a261d71bb76bd8d9ba2abf85285bd89183862b1ffa75712342504823a`; o build de código é o de
  `42370b9`, e o commit final altera apenas documentação.
- Aprovação: humano (usuário), 2026-12-06.
- Integração: a branch `etapa-02` foi integrada em `main` (commit `99e3d9b`); a `etapa-03` parte dela.

## Fase 9 — Etapa 3: persistência, tema e restauração

Executada em 2026-12-06 na branch `etapa-03`, a partir de `main`; **aprovada pelo usuário em 2026-12-06**:

- `src/persistence.js`: UMD-lite com `STATE_KEY`, `STATE_VERSION`, `loadState` e `saveState`;
  storage injetável; validação versionada; normalização de `theme`/`collapsed`; descarte de sessões
  inválidas com aviso; títulos aparados; gravação apenas de `id`, `title`, `content` e `collapsed`
  (sem tag derivada); falhas de leitura/gravação não lançam exceção e não são memorizadas.
- `src/app.js`: restauração antes de renderizar os cartões; autosave com debounce de 300 ms após
  adicionar, editar título válido/conteúdo, colapsar/expandir, remover e alternar o tema; acesso
  defensivo ao `localStorage`; avisos via toast para dados corrompidos, armazenamento indisponível
  e falha de gravação; tema resolvido com `resolveTheme`/`prefers-color-scheme`, aplicado em
  `<html data-theme>` antes da lista e persistido na alternância manual. Não há gravação na carga,
  inclusive com dados parciais/corrompidos.
- `index.html` e `styles.css`: botão de tema no cabeçalho com ícones sol/lua, `type="button"` e
  `aria-label` dinâmico; estilos dos ícones por tema. Layout e interações da E2 mantidos.
- `tests/helpers/fake-storage.js`: storage em memória com falhas configuráveis de leitura/gravação
  (`SecurityError`/`QuotaExceededError`) e contadores de operações.
- `tests/persistence.test.js`: 15 casos cobrindo chave ausente, JSON válido, `SecurityError`,
  corrupção, versão/topo inválidos, sessões inválidas e slug vazio, normalizações sem aviso,
  gravação versionada sem tag, quota/`SecurityError`, nova tentativa após recuperação, ausência de
  mutação do estado de entrada e exportação no caminho de navegador.
- `tests/build.test.js`: shell do botão de tema e estilos de tema somados às verificações de CSP e
  determinismo. `tests/domain.test.js` (inclui `resolveTheme`) e `tests/security.test.js`
  permaneceram verdes sem alterações.
- `README.md`: estado atualizado para a E3 (persistência, restauração e tema; M2 pendente).
- Decisões de implementação: `src/persistence.js` reutiliza `isValidTitle` do domínio (carregado
  antes no navegador) para não duplicar a regra de slug; `saveState` grava uma cópia normalizada,
  sem campos extras e sem mutar o estado; `loadState` normaliza `theme`/`collapsed` sem aviso, mas
  qualquer sessão descartada marca `warning`; os avisos usam o toast existente (6 s para avisos e
  2 s para a confirmação de cópia).
- Verificações: `npm run ci` verde (lint, Prettier, 42 testes e build); artefatos idênticos
  (SHA-256 `2fcb3d1a6a5cd58200c48934db6806b28d87641f80bb7f797e2b45c3a5fbe0db`), CSP com hashes
  SHA-256, sem `unsafe-inline`/`unsafe-eval`, um único `<script>`/`<style>` e nenhum recurso
  externo.
- Limitações: validação visual/restauração em navegador fica para o teste humano e o M2; múltiplas
  abas continuam fora do escopo; com `localStorage` indisponível o app opera em memória e avisa.
- Aprovação: humano (usuário), 2026-12-06; commit final `7ec3e24`.

## Fase 9 — Etapa 4: reordenação, acessibilidade e acabamento

Executada em 2026-12-06 na branch `etapa-04`; **concluída; M2 aguardando teste humano**:

- **Base:** a branch foi criada a partir de `b8a1804` (tip da `etapa-03`, com a E3 aprovada), pois
  `main` ainda estava em `99e3d9b` (E2) e não continha a E3. A pedido do usuário, a E4 prosseguiu
  sem merge/rebase; integrar as branches e publicar é decisão pendente do usuário.
- `src/domain.js`: `computeDropIndex` calcula o índice final antes/depois para movimentos para cima
  e para baixo, retorna `-1` para id inválido/igual e é coberto por tabela de testes;
  `uniqueTitles` passou a descartar defensivamente títulos com slug vazio.
- `src/app.js`: DnD HTML5 somente pelo handle (span `draggable`, rótulo dinâmico com "mouse");
  `dragstart` grava o id em `text/plain` com `setData`; `effectAllowed` e `dropEffect` usam `move`;
  `dragover` calcula antes/depois pelo meio do cartão e mostra indicador; `drop` aplica
  `reorderById`, reordena os cartões existentes e chama `saveNow`, cancelando o debounce; o
  indicador é limpo em `dragend`, `drop`, saída da lista e drop fora, e o estado de arraste é
  limpo em `dragend`/drop. Nenhuma biblioteca de DnD.
- `index.html` e `styles.css`: handle arrastável com rótulo/tooltip de mouse, `aria-atomic` no
  toast, indicador de inserção, estados `is-dragging`/`is-drop-*`, cursor e foco visível,
  transições e `prefers-reduced-motion`. Botões continuam nativos (Enter/Espaço).
- `tests/domain.test.js` e `tests/build.test.js`: cobertura de `computeDropIndex`, títulos inválidos
  em sugestões e asserts do shell (handle, ARIA, indicadores, toast). `tests/security.test.js`
  ganhou a regra contra atributo `style` inline. Total: 44 testes.
- `README.md`: estado do MVP, uso (incluindo DnD por mouse), comandos, build, dados locais,
  segurança, acessibilidade, limitações e links; licença segue pendente.
- **Verificações:** `npm run ci` verde (lint, Prettier, 44 testes e build) e `npm run build`;
  `dist/index.html` e `dist/promptador.html` idênticos (SHA-256
  `e3519e0f3d1698700dc8a1b1688411288354d7c3ba0c399c61e73e4538d1d1ad`); CSP por hashes, sem
  `unsafe-inline`/`unsafe-eval` nem recursos externos.
- **Smoke do agente (não substitui o M2):** Chrome for Testing 158 headless via CDP em `file://`,
  somente a requisição do documento, zero exceções/logs. Verificados: DnD antes/depois, início,
  uma sessão e drop fora da lista; ordem persistida após reload; 50 sessões carregadas em ~23 ms
  (`loadEventEnd`), cópia com 50 blocos, edição persistida e reordenação; tema, sugestões, estados
  vazio/cópia/erro de cópia, dados corrompidos com aviso e recuperação; tab order e teclado
  (Space/Enter); 640 px sem rolagem horizontal; contraste mínimo de 4,52:1 no claro e 5,62:1 no
  escuro para textos secundários. O DnD foi exercitado com eventos sintéticos, não com mouse
  físico.
- **Pages:** ativo em `https://erickmacena1.github.io/promptador-html/`; atualizado com a E4 a
  partir da integração em `main` (`923b094`; artefato SHA-256
  `e3519e0f3d1698700dc8a1b1688411288354d7c3ba0c399c61e73e4538d1d1ad`).
- **M2:** **aprovado pelo usuário em 2026-12-06**, após o roteiro em `file://` no Firefox e no
  GitHub Pages (commit `923b09451cd993429f625631357309a86490a90a`, run `47707042461`); checklist
  completo sem ajustes.

## Integração das etapas 3 e 4 em `main` e publicação

- Decisão: do usuário, para permitir o teste humano do M2 no GitHub Pages.
- Merge: `main` (`99e3d9b`) integrada em fast-forward para `923b094` (tip de `etapa-04`); a branch
  `etapa-03` já estava no histórico do `etapa-04`.
- Push: `923b09451cd993429f625631357309a86490a90a` → `origin/main`.
- CI/Pages: run `47707042461` ("CI e Pages", workflow `ci.yml`, #13) concluído com sucesso; deploy
  do Pages concluído para o commit testado.
- Artefato: `dist/index.html` e `dist/promptador.html` SHA-256
  `e3519e0f3d1698700dc8a1b1688411288354d7c3ba0c399c61e73e4538d1d1ad` (build de `6bf393f`),
  idêntico ao testado em `file://`.
- Branch cleanup: local `etapa-03` e `etapa-04` removidas após o merge (concluído).
- Pendência: revisão independente após o M2.

## Pendências

- [x] Aprovação da Fase 7 (setup local) e do D-017 — humano, 2026-12-06.
- [x] Criar o repositório remoto público no GitHub (`erickmacena1/promptador-html`) e adicionar `origin`.
- [x] Executar o push inicial (`git push -u origin main`) com as credenciais do usuário — 2026-12-06.
- [x] Pages ativo e primeiro deploy validado em `https://erickmacena1.github.io/promptador-html/` — 2026-12-06.
- [x] Confirmar o workflow **CI e Pages** verde no push `ac14a23` (run `47690660747`) — 2026-12-06.
- [ ] Definir a licença do repositório.
- [x] Aprovação do usuário para iniciar a Fase 8 — 2026-12-06.
- [x] Fase 8: prompts de execução por etapa e prompt de revisão — 2026-12-06; aprovada pelo usuário em 2026-12-06.
- [x] Iniciar a Fase 9 (E1) — autorizada pelo usuário em 2026-12-06; E1 implementada.
- [x] Aprovação da Etapa 1 pelo usuário — 2026-12-06.
- [x] Ajuste da política de Git nos prompts e regras — 2026-12-06 (commit local; sem push).
- [x] Aprovação do ajuste de Git pelo usuário — prompt da Etapa 2 v1.1 recebido em 2026-12-06;
      política aplicada na E2.
- [x] Iniciar a Etapa 2 (E2) — autorizada pelo usuário em 2026-12-06; implementada; M1 aprovado.
- [x] Executar o roteiro M1 (`docs/testes/marco-01.md`) e registrar o resultado em `PROGRESS.md` —
      humano, 2026-12-06.
- [x] Push de `main` até `0357164` (E1, ajuste de Git e AGENTS.md) — usuário, 2026-12-06.
- [x] Integrar a branch `etapa-02` em `main` (commit `99e3d9b`) — usuário, 2026-12-06.
- [x] Executar a Etapa 3 (persistência, tema e restauração) na branch `etapa-03` — agente,
      2026-12-06.
- [x] Aprovação da Etapa 3 pelo usuário — 2026-12-06; commit final `7ec3e24`.
- [x] Executar a Etapa 4 (reordenação, acessibilidade, desempenho e README) na branch `etapa-04` —
      agente, 2026-12-06; **M2 aprovado**.
- [x] Executar o roteiro M2 (`docs/testes/marco-02.md`) em `file://` e no GitHub Pages, com
      aprovação registrada em 2026-12-06 — humano, aprovado.
- [x] Integrar `etapa-03` e `etapa-04` em `main` e atualizar o Pages — decisão do usuário; fast-forward
      para `923b094`, push, run `47707042461`, deploy verificado em 2026-12-06.
- [ ] Revisão independente após o M2 (`docs/prompts/revisao.md`) — somente após a aprovação.

## Validações

| Fase | Entrega                                                           | Validado por | Data       |
| ---- | ----------------------------------------------------------------- | ------------ | ---------- |
| 0    | Porte Pequeno + escopo do MVP (lista de sessões comuns incluída)  | humano       | 2026-12-06 |
| 1    | Especificação v1.0                                                | humano       | 2026-12-06 |
| 2    | Interfaces v1.0                                                   | humano       | 2026-12-06 |
| 3    | Arquitetura v1.0                                                  | humano       | 2026-12-06 |
| 4    | Tecnologias v1.1 + ADRs 001–005 (inclui GitHub Pages)             | humano       | 2026-12-06 |
| 5    | Qualidade, testes e segurança v1.0 + ajuste de slug (D-015/P-08)  | humano       | 2026-12-06 |
| 6    | Plano de etapas v1.0 + roteiros M1/M2                             | humano       | 2026-12-06 |
| 7    | Setup local (tooling, build, CI, hooks, AGENTS/README)            | humano       | 2026-12-06 |
| 7b   | Publicação: push, workflow CI/Pages e deploy                      | agente       | 2026-12-06 |
| 8    | Prompts de execução e revisão (propostos)                         | agente       | 2026-12-06 |
| 8b   | Aprovação da Fase 8 (prompts de execução e revisão)               | humano       | 2026-12-06 |
| 9    | Etapa 1: domínio, testes de segurança e build                     | humano       | 2026-12-06 |
| 9b   | Ajuste de política de Git nos prompts e regras                    | agente       | 2026-12-06 |
| 9c   | Etapa 2: implementação de sessões, saída e cópia                  | agente       | 2026-12-06 |
| 9d   | M1 — núcleo navegável (roteiro marco-01 aprovado)                 | humano       | 2026-12-06 |
| 9e   | Etapa 3: persistência, restauração e tema (implementação)         | agente       | 2026-12-06 |
| 9f   | Etapa 3: persistência, restauração e tema (aprovada)              | humano       | 2026-12-06 |
| 9g   | Etapa 4: reordenação, acessibilidade e acabamento (implementação) | agente       | 2026-12-06 |
| 9h   | Integração de E3/E4 em `main` e publicação no Pages               | agente       | 2026-12-06 |
| 9i   | M2 — MVP completo (roteiro `docs/testes/marco-02.md` aprovado)    | humano       | 2026-12-06 |
