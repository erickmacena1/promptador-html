# PROGRESS — promptador-html

- **Projeto:** promptador-html
- **Porte:** Pequeno
- **Estado:** ciclo 02 (evolução) — C-E3 (etapa-07, marco M3) implementada na branch `etapa-07` com PR aberto para `ciclo-02`; aguardando validação humana do marco M3 (sem integração nem tag).
- **Próximo passo:** validar o roteiro `docs/testes/marco-03.md`; com o "aprovado", integrar o PR da `etapa-07` em `ciclo-02`, remover a branch e criar a tag `marco-03`; então invocar a skill `fechamento` em sessão nova.
- **Escopo do ciclo 02:** RF-04 (remoção por pressão contínua), RF-08 (hífen → `_`), RF-17 (marca), RF-18 (link GitHub sem rodapé), RF-19/CS-07 (PWA instalável, cache offline e botão "Instalar app") e RF-20 (redesign visual completo); etapas C-E2 e C-E3 (M3) em `docs/06-plano-de-etapas.md` §5.
- **Atualizado em:** 2026-12-29

## Pendências abertas

- Validação humana do marco M3 (`docs/testes/marco-03.md`) antes de integrar a `etapa-07` em `ciclo-02` e criar a tag `marco-03`.
- Trocar a credencial do `gh` por token fine-grained sem permissão de administração (hoje o token clássico tem escopo `repo` e herda admin); o ruleset e o check obrigatório **Qualidade** já estão aplicados.
- Definir a licença do repositório.

## Decisões vigentes

- Produto, requisitos e critérios: [especificação](docs/01-especificacao.md) e [interfaces](docs/02-interfaces.md).
- Arquitetura e dados: [arquitetura](docs/03-arquitetura.md) (estado em memória, tag derivada, JSON v1 no `localStorage`, PWA nativa).
- Stack, build e publicação: [tecnologias](docs/04-tecnologias.md) e [ADRs](docs/adr/README.md) (vanilla, build zero-dep com HTMLs + PWA, Pages via Actions; ADR-006 e ADR-007 vigentes).
- Qualidade e testes: [qualidade e testes](docs/05-qualidade-e-testes.md), [roteiro de regressão](docs/testes/regressao.md) e [roteiro do marco M3](docs/testes/marco-03.md).
- Ciclo e entregas: [plano de etapas](docs/06-plano-de-etapas.md).
- UI e design: [estilo base](docs/design/estilo-base.md), [briefing](docs/design/briefing.md), capturas em `docs/design/telas/`, marca em `docs/design/icones/` e referência em `docs/design/referencia/`.
- Prompts: [índice](docs/prompts/README.md); revisão independente em `docs/prompts/revisao.md`.

## Validações

| Ciclo | Entrega | Quem validou | Data |
| --- | --- | --- | --- |
| Ciclos anteriores | MVP (E0–E4, M1/M2) e evolução 01 (C-E1, fechamento 01) | humano | 2026-12-06 a 2026-12-29 |
| Evolução — Ciclo 02 | Fase 0 — triagem e escopo (porte Média; redesign completo) | humano | 2026-12-29 |
| Evolução — Ciclo 02 | Fase 1 — especificação v1.6 (RF-04, RF-08, RF-17 a RF-20) | humano | 2026-12-29 |
| Evolução — Ciclo 02 | Fase 2 — análise de impacto e ADR-007 | humano | 2026-12-29 |
| Evolução — Ciclo 02 | Fase 3 — design (interfaces v2.0 e estilo base v2.0) | humano | 2026-12-29 |
| Evolução — Ciclo 02 | Fase 4 — arquitetura v1.4 e tecnologias v1.3 | humano | 2026-12-29 |
| Evolução — Ciclo 02 | Fase 5 — qualidade v1.4 e exceções de segurança | humano | 2026-12-29 |
| Evolução — Ciclo 02 | Fase 6 — plano de etapas v1.5 e roteiro M3 | humano | 2026-12-29 |
| Evolução — Ciclo 02 | Fase 7 — preparação (AGENTS/PROGRESS/CODEOWNERS, ruleset e check Qualidade) | humano | 2026-12-29 |
| Evolução — Ciclo 02 | Fase 8 — prompts das etapas 06 (C-E2) e 07 (C-E3/M3) e revisão | humano | 2026-12-29 |
