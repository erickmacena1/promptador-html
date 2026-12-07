# Histórico — promptador-html

> Registro cronológico curto das etapas concluídas. Apenas consulta; não ler na abertura da sessão. O estado atual e os ponteiros ficam em `PROGRESS.md`.

## Fases 0–6 — Definição (2026-12-06)

Porte Pequeno, escopo do MVP, especificação, interfaces, arquitetura, tecnologias/ADRs, qualidade e plano de etapas aprovados. Documentos e setup inicial no commit `789748c`.

## Etapa 0 — Preparação (Fase 7) (2026-12-06)

Repositório, tooling, build único com CSP, CI/Pages, gitleaks, Dependabot, hooks e shell mínimo. Publicação validada no GitHub Pages; commits `789748c`–`b44c7ea`.

## Fase 8 — Prompts de execução e revisão (2026-12-06)

Prompts das etapas 0–4 e prompt de revisão independente, com escopo, gates, política de Git e paradas para aprovação. Commit `7a217ce`.

## Etapa 1 — Domínio e build (2026-12-06)

Funções puras de domínio, testes unitários e varredura estática de segurança; build único com CSP por hashes. Commit `f44e246`; política de Git por etapa ajustada em `c9e3116`/`0357164`; aprovada pelo usuário.

## Etapa 2 — Sessões, saída e cópia (M1) (2026-12-06)

Sessões em memória, adicionar/editar/remover/colapsar, sugestões, cópia com fallback e shell da Fase 2. Commits `42370b9`–`99e3d9b`; M1 aprovado pelo usuário.

## Etapa 3 — Persistência, tema e restauração (2026-12-06)

Persistência versionada com validação e storage injetável, autosave com debounce, restauração, tema claro/escuro e avisos. Commits `fdf7069`–`b8a1804`; aprovada pelo usuário.

## Etapa 4 — Reordenação, acessibilidade e acabamento (M2) (2026-12-06)

Drag-and-drop por mouse, acessibilidade, desempenho com 50 sessões, README final e publicação no Pages. Commits `6bf393f`–`9696344`; M2 aprovado pelo usuário.

## Reorganização documental (2026-12-07)

Ideias podadas movidas para `docs/ideias.md` (commit `4e807b6`); estado atual e histórico separados em `PROGRESS.md` e `docs/historico.md`. Regras de estado e relatório curto aplicadas em `68fa228`.

## Padronização de Markdown (2026-12-07)

Prettier configurado com `proseWrap: "never"` e parágrafos dos documentos reunidos em uma linha (commit `efaee2c`).

## Ciclo de evolução — Novas funcionalidades (2026-12-07)

Fases 1 a 6 concluídas com aprovação humana: especificação v1.3 (delta), impacto, interfaces v1.1 (delta), arquitetura v1.2 + ADR-006, qualidade e testes v1.2 (delta) e plano de etapas com as etapas C-E1/C-E2/C-E3. Entrega das etapas prevista em sequência por risco crescente.

## Ciclo C-E1 — Responsividade mobile e reordenação por setas (2026-12-07)

Setas ↑/↓ como alternativa de reordenação no mobile com persistência da nova ordem (RF-05) e layout ajustado para viewport mínima de 320 px sem scroll horizontal (RF-16, CS-06); correções de achados (handle de arraste oculto no mobile, setas ocultas no desktop, tag com shrink, layout de tag em segunda linha no mobile e linha superior com título flexível). Commits `9c48fa9`–`211d27e`; `npm run ci` verde. Aguardando aprovação humana.
