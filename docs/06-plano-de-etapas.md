# 06 — Plano de etapas: promptador-html

- **Versão:** 1.3
- **Data:** 2026-12-29
- **Status:** aprovada
- **Referências:** `docs/01-especificacao.md` v1.5, `docs/02-interfaces.md` v1.2, `docs/03-arquitetura.md` v1.3, `docs/04-tecnologias.md` v1.2, `docs/05-qualidade-e-testes.md` v1.3

## 1. Visão geral

Projeto de porte **Pequeno**, organizado em ciclos com etapas e marcos. A numeração de etapas e marcos continua do último: E0–E4, C-E1, C-E2, C-E3; M1 e M2.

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

- **C-E2:** logo/ícone (RF-17) e atribuição GitHub discreta, sem rodapé (RF-18), com exceção justificada no teste de segurança.
- **C-E3:** instalação PWA (RF-19, CS-07) com manifest, service worker cache-first e botão "Instalar app" (ADR-006, ADR-007).
- **Redesign (RF-20):** telas e marca novas com o designer; etapas definidas na Fase 6.
- C-E2, C-E3 e o redesign serão replanejados no ciclo 02 com o toolkit (ver `PROGRESS.md`).

## 5. Ciclo 02 — em planejamento (correções pendentes e redesign)

- **Requisitos:** RF-04, RF-08, RF-17, RF-18 e RF-19 alterados; RF-20 (redesign visual completo) novo; CS-07 e CS-08 alterados; CS-09 novo.
- **Interface e marca:** redesign de todas as telas e marca (Fase 3, designer), consolidado em `docs/02-interfaces.md` v2.0 e `docs/design/estilo-base.md` v2.0, com 12 capturas novas e 4 antigas marcadas como substituídas; textos atuais mantidos com ajustes aprovados (rótulo "Alternar para tema escuro/claro", "Mais opções", "Segure para remover"); link "GitHub" no cabeçalho/menu e botão "Instalar app" condicional.
- **Módulos e arquivos:** `index.html` (logo SVG inline, link GitHub, botão Instalar, manifest/favicon), `styles.css` (nova identidade visual), `src/app.js` (novo DOM, instalação e registro do service worker em contexto seguro), novos `manifest.webmanifest`, `sw.js` e ícones do PWA, `scripts/build.mjs` (artefatos laterais, cache versionado e CSP), testes de build/segurança/PWA; domínio e persistência sem mudança de regra; o CI/Pages já publica todo o `dist/`.
- **Conflitos e ADRs:** ADR-007 (novo) substitui ADR-002 e ADR-005 quanto ao HTML único e idêntico; ADR-006 permanece Vigente. A CSP ganha `manifest-src 'self'`, `worker-src 'self'` e `img-src 'self' data:`; os testes estáticos ganham exceções estreitas para o link "GitHub" (RF-18) e para o `fetch` local do service worker.
- **Compatibilidade:** chave e formato do `localStorage` intactos, sem migração; `file://` continua funcionando offline; `promptador.html` segue autocontido; dados de `file://` e do Pages permanecem separados; dados do Pages valem para o app instalado.
- **Riscos de regressão:** CSP bloquear manifest, service worker ou ícones; cache desatualizado; exceções de segurança amplas; regressão visual e de fluxos no redesign; publicação do `dist/` com arquivos laterais; botão "Instalar app" exibido/ocultado conforme suporte.

## 6. Rastreabilidade de requisitos

| Requisito | Etapa(s)                                        |
| --------- | ----------------------------------------------- |
| RF-01     | E2                                              |
| RF-02     | E2                                              |
| RF-03     | E2                                              |
| RF-04     | E2                                              |
| RF-05     | E1, E3, E4, C-E1                                |
| RF-06     | E2, E3                                          |
| RF-07     | E1, E2                                          |
| RF-08     | E1                                              |
| RF-09     | E1, E2                                          |
| RF-10     | E1                                              |
| RF-11     | E1, E2                                          |
| RF-12     | E3                                              |
| RF-13     | E3                                              |
| RF-14     | E3                                              |
| RF-15     | E2                                              |
| RF-16     | C-E1                                            |
| RF-17     | C-E2 (pendente)                                 |
| RF-18     | C-E2 (pendente)                                 |
| RF-19     | C-E3 (pendente)                                 |
| RNF-01    | E0, E1, E2, M2                                  |
| RNF-02    | E4, C-E1, M2                                    |
| RNF-03    | E2, E4                                          |
| RNF-04    | E0, E3, M2                                      |
| RNF-05    | E2, E4, M2                                      |
| RNF-06    | E4, M2                                          |
| RNF-07    | E0, E1                                          |
| RNF-08    | E3                                              |
| RNF-09    | E2, E4, C-E1                                    |
| CS-01     | E2, E4, M2                                      |
| CS-02     | E1                                              |
| CS-03     | E3, M2                                          |
| CS-04     | E1, E2, M2                                      |
| CS-05     | E0, E1, M1, M2                                  |
| CS-06     | C-E1                                            |
| CS-07     | C-E3 (pendente)                                 |
| CS-08     | C-E1, C-E2, C-E3 (parcial; C-E2/C-E3 pendentes) |
