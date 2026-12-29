# 06 — Plano de etapas: promptador-html

- **Versão:** 1.5
- **Data:** 2026-12-29
- **Status:** aprovada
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

## 4. Entregue — ciclo 02: Redesign "folha de prova" e PWA (2026-12-29)

| Etapa | Objetivo | IDs | Marco |
| --- | --- | --- | --- |
| C-E2 | Redesign visual "folha de prova", marca inline, link "GitHub" sem rodapé, remoção por pressão contínua e hífen → `_` | RF-04, RF-08, RF-17, RF-18, RF-20; RNF-02, RNF-03, RNF-09; CS-06, CS-09 | — |
| C-E3 | PWA instalável, cache offline, atualização automática, ícones do manifest e build com artefatos PWA | RF-17, RF-19; RNF-01, RNF-02, RNF-07, RNF-09; CS-05, CS-07, CS-08, CS-09 | **M3** — aprovado em 2026-12-29 |

## 5. Rastreabilidade de requisitos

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
