# 06 — Plano de etapas: promptador-html

- **Versão:** 1.5
- **Data:** 2026-12-29
- **Status:** em revisão
- **Referências:** `docs/01-especificacao.md` v1.6, `docs/02-interfaces.md` v2.0, `docs/03-arquitetura.md` v1.4, `docs/04-tecnologias.md` v1.3, `docs/05-qualidade-e-testes.md` v1.4

## 1. Visão geral

Projeto de porte **Pequeno**, organizado em ciclos com etapas e marcos. A numeração de etapas e marcos continua do último: E0–E4, C-E1, C-E2, C-E3; M1, M2 e M3.

## 2. Entregue — ciclo inicial (2026-12-06)

| Etapa | Objetivo | IDs | Marco |
| --- | --- | --- | --- |
| E0 | Preparação do projeto: repositório, tooling, CI, esqueleto e Pages | RNF-01, RNF-04, RNF-07; CS-05 | — |
| E1 | Domínio e build: funções puras, testes, build com CSP | RF-05, RF-08, RF-09, RF-10, RF-11; CS-02, CS-04 | — |
| E2 | Sessões, saída e cópia: núcleo navegável | RF-01, RF-02, RF-03, RF-04, RF-06, RF-07, RF-09, RF-15; CS-01, CS-04, CS-05 | **M1** — aprovado em 2026-12-06 |
| E3 | Persistência e tema: autosave, restauração, tema e resiliência | RF-12, RF-13, RF-14, RNF-08; CS-03 | — |
| E4 | Reordenação e acabamento: DnD, acessibilidade, polimento e Pages | RF-05, RF-12; RNF-02, RNF-03, RNF-06, RNF-09; CS-01, CS-05 | **M2** — aprovado em 2026-12-06 |

## 3. Entregue — ciclo de evolução: Novas funcionalidades (2026-12-07 a 2026-12-29)

| Etapa | Objetivo | IDs | Marco |
| --- | --- | --- | --- |
| C-E1 | Responsividade mobile e setas de reordenação | RF-05, RF-16, RNF-02, RNF-09; CS-06, CS-08 | — (aprovado em 2026-12-29) |

## 4. Pendente

- As pendências de ciclos anteriores foram replanejadas no ciclo 02; ver §5.

## 5. Ciclo 02 — em planejamento (correções pendentes, redesign e PWA)

### 5.1 Análise de impacto (resumo)

- **Requisitos:** RF-04, RF-08, RF-17, RF-18 e RF-19 alterados; RF-20 (redesign visual completo) novo; CS-07 e CS-08 alterados; CS-09 novo.
- **Interface e marca:** redesign de todas as telas e marca consolidado em `docs/02-interfaces.md` v2.0 e `docs/design/estilo-base.md` v2.0, com 12 capturas novas em `docs/design/telas/` e 4 antigas removidas; marca "Sinal de prova" com 12 arquivos em `docs/design/icones/`; textos atuais mantidos com ajustes aprovados ("Alternar para tema escuro/claro", "Mais opções", "Segure para remover"); link "GitHub" no cabeçalho (desktop) ou menu (mobile) e botão "Instalar app" condicional.
- **Módulos e arquivos:** `index.html` (logo SVG inline, link GitHub, botão Instalar, menu mobile, manifest/favicon), `styles.css` (nova identidade visual), `src/domain.js` (hífen → `_`), `src/app.js` (novo DOM, remoção por pressão contínua, instalação e registro do service worker), novos `manifest.webmanifest`, `src/sw.js` e `assets/icons/`, `scripts/build.mjs` (artefatos laterais, cache versionado e CSP), testes de domínio/build/segurança/PWA.
- **Conflitos e ADRs:** ADR-007 substitui ADR-002 e ADR-005 quanto ao HTML único/idêntico; ADR-006 permanece Vigente. A CSP ganha `manifest-src 'self'`, `worker-src 'self'` e `img-src 'self' data:`; o teste de segurança ganha exceções estreitas para o link "GitHub" (RF-18) e para o `fetch` local do service worker.
- **Compatibilidade:** chave e formato do `localStorage` intactos, sem migração; `file://` continua funcionando offline via `dist/promptador.html`; dados de `file://` e do Pages permanecem separados; dados do Pages valem também para o app instalado.
- **Riscos de regressão:** CSP bloquear manifest, service worker ou ícones; cache desatualizado; exceções de segurança amplas; regressão visual e de fluxos no redesign; publicação do `dist/` com arquivos laterais; botão "Instalar app" exibido/ocultado conforme suporte; validação real do PWA no Chrome Android depende de HTTPS/dispositivo.

### 5.2 Etapas

| Etapa | Objetivo | IDs | Marco |
| --- | --- | --- | --- |
| C-E2 | Redesign visual completo, marca e ajustes de interação e atribuição | RF-04, RF-08, RF-17, RF-18, RF-20; RNF-02, RNF-03, RNF-09; CS-06, CS-09 | — |
| C-E3 | PWA instalável, cache offline e atualização | RF-17, RF-19; CS-07, CS-08 | **M3** — roteiro em [`docs/testes/marco-03.md`](testes/marco-03.md) |

### 5.3 C-E2 — Redesign visual, marca e ajustes de interação e atribuição

- **Objetivo e requisitos:** aplicar a nova identidade visual "folha de prova" em todas as telas e estados (RF-20), integrar a marca "Sinal de prova" como SVG inline no cabeçalho (RF-17), adicionar o link "GitHub" estático sem rodapé (RF-18), implementar a remoção por pressão contínua no ponteiro com confirmação nativa por teclado/tecnologia assistiva (RF-04) e o hífen → `_` no slug (RF-08), com os textos novos aprovados ("Alternar para tema escuro/claro", "Mais opções", "Segure para remover").
- **Dependências e riscos:** design e marca aprovados (Fase 3) e `docs/02-interfaces.md` v2.0; sem dependência de PWA. Riscos: regressão visual e de acessibilidade, menu mobile e foco, pressão contínua acidental/cancelamento, divergência entre capturas e contrato, quebra de testes de build/segurança pelos novos textos e URL do GitHub.
- **Critérios de aceite testáveis:** todas as telas/estados/tamanhos/temas de `docs/02-interfaces.md` §3–§5 implementados; marca inline nos dois temas; link "GitHub" com URL aprovada, nova aba e `rel="noopener noreferrer"`, sem rodapé; menu "Mais opções" com teclado (↑/↓/Home/End/Enter/Esc e clique fora); remoção por pressão contínua de 600 ms com anel, cancelamento ao soltar/mover >8 px/rolar/`pointercancel`, e confirmação nativa em teclado/tecnologia assistiva; `Pós-venda` → `pos_venda` e `A-B` → `a_b`; números exatos de mensagens preservados; 320 px sem scroll horizontal; foco visível e contraste AA nos dois temas; `npm run ci` verde; verificação visual com Chrome DevTools comparada às 12 capturas e estados derivados.
- **Testes automatizados esperados:** atualizar `tests/domain.test.js` (hífen), `tests/build.test.js` e `tests/security.test.js` (nova marcação, textos, link GitHub com exceção estreita e sem outras URLs) e manter `tests/persistence.test.js`; atualizar `docs/testes/regressao.md` para o novo layout, remoção, slug e rótulos; regressão CS-01 a CS-06 e CS-08 preservada.
- **Capacidades necessárias:** agente com modelo que vê imagens; Chrome DevTools MCP (viewport 320/1280/1920, tema, console, rede, captura de tela); capturas de `docs/design/telas/` e ícones de `docs/design/icones/`.
- **Marco:** não. Integra `ciclo-02` com squash após os checks obrigatórios verdes, conforme o fluxo de PR.

### 5.4 C-E3 — PWA instalável, cache offline e atualização (MARCO M3)

- **Objetivo e requisitos:** tornar o app instalável como PWA no Chrome Android/desktop com funcionamento offline e atualização automática (RF-19, CS-07), concluir favicon e ícones do manifest da marca (RF-17) e garantir regressão CS-08.
- **Dependências e riscos:** depende de C-E2 integrada (novo layout/menu onde o botão "Instalar app" aparece) e de ADR-006/ADR-007. Riscos: CSP bloquear manifest/worker/ícones; service worker/cache desatualizado ou corrompido; divergência entre `index.html` e `promptador.html`; build não determinístico; validação real no Chrome Android depender de HTTPS/dispositivo.
- **Critérios de aceite testáveis:** `npm run build` gera `dist/index.html` (PWA), `dist/promptador.html` (autocontido), `dist/manifest.webmanifest`, `dist/sw.js` e `dist/icons/`; manifest válido com `name`, `short_name`, `lang`, `start_url`, `scope`, `display: standalone`, cores e ícones 192/512 `any`, `maskable` e `monochrome`; `sw.js` cache-first com pré-cache do app shell, versão de cache determinística e limpeza no `activate`; registro só em contexto seguro (em `file://` sem erro); CSP com `manifest-src 'self'`, `worker-src 'self'`, `img-src 'self' data:` e sem `unsafe-inline`/`unsafe-eval`; botão "Instalar app" (cabeçalho desktop/menu mobile) visível só quando instalável, oculto quando instalado/sem suporte, acionando o prompt nativo; versão instalada/offline funciona após a primeira carga; nova versão aplicada na próxima abertura/recarga; `npm run ci` verde; verificação visual/offline com Chrome DevTools e Lighthouse; regressão preservada.
- **Testes automatizados esperados:** novo `tests/pwa.test.js` (manifest, ícones/dimensões, service worker, cache versionado, estáticos); atualizar `tests/build.test.js` (artefatos PWA, CSP, determinismo, link GitHub permitido, `promptador.html` sem PWA) e `tests/security.test.js` (exceções estreitas para URL do GitHub e `fetch` local do `sw.js`, escopo em manifest/sw); manter domínio/persistência; atualizar `docs/testes/regressao.md` (J-06/PWA, offline, instalação, atualização) e `docs/testes/marco-03.md` ao fim da etapa; regressão CS-01 a CS-08 preservada.
- **Capacidades necessárias:** agente com modelo que vê imagens; Chrome DevTools MCP (Lighthouse, rede offline, console, viewport, captura); servidor estático local (ex.: `python3 -m http.server` em `dist/`) para contexto seguro em `http://localhost`; para o teste humano final no Chrome Android, HTTPS (GitHub Pages) ou encaminhamento de porta/dispositivo; capturas de referência e `docs/testes/marco-03.md`.
- **Marco:** **M3**. Ao concluir a implementação, atualizar `docs/testes/marco-03.md` com commit/build a testar, rodar os gates, abrir o PR para `ciclo-02` e **aguardar a validação humana** antes de integrar e criar a tag `marco-03`.

## 6. Rastreabilidade de requisitos

| Requisito | Etapa(s)                 |
| --------- | ------------------------ |
| RF-01     | E2, C-E2                 |
| RF-02     | E2, C-E2                 |
| RF-03     | E2, C-E2                 |
| RF-04     | E2, C-E2                 |
| RF-05     | E1, E3, E4, C-E1, C-E2   |
| RF-06     | E2, E3, C-E2             |
| RF-07     | E1, E2, C-E2             |
| RF-08     | E1, C-E2                 |
| RF-09     | E1, E2, C-E2             |
| RF-10     | E1, C-E2                 |
| RF-11     | E1, E2, C-E2             |
| RF-12     | E3, C-E2                 |
| RF-13     | E3, C-E2                 |
| RF-14     | E3, C-E2                 |
| RF-15     | E2, C-E2                 |
| RF-16     | C-E1, C-E2, C-E3         |
| RF-17     | C-E2, C-E3               |
| RF-18     | C-E2                     |
| RF-19     | C-E3                     |
| RF-20     | C-E2, C-E3               |
| RNF-01    | E0, E1, E2, M2, C-E3     |
| RNF-02    | E4, C-E1, C-E2, C-E3     |
| RNF-03    | E2, E4, C-E2             |
| RNF-04    | E0, E3, M2               |
| RNF-05    | E2, E4, M2, C-E2, C-E3   |
| RNF-06    | E4, M2, C-E2             |
| RNF-07    | E0, E1, C-E3             |
| RNF-08    | E3, C-E2                 |
| RNF-09    | E2, E4, C-E1, C-E2, C-E3 |
| CS-01     | E2, E4, M2, C-E2         |
| CS-02     | E1, C-E2                 |
| CS-03     | E3, M2, C-E2, C-E3       |
| CS-04     | E1, E2, M2, C-E2         |
| CS-05     | E0, E1, M1, M2, C-E3     |
| CS-06     | C-E1, C-E2, C-E3         |
| CS-07     | C-E3                     |
| CS-08     | C-E1, C-E2, C-E3         |
| CS-09     | C-E2, C-E3               |
