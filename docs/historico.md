# Histórico — promptador-html

> Registro cronológico curto por ciclo. Apenas consulta; não ler na abertura da sessão. O estado atual e os ponteiros ficam em `PROGRESS.md`.

## Ciclo inicial — MVP (2026-12-06)

- Definição do produto (especificação, interfaces, arquitetura, tecnologias/ADRs 001–005, qualidade e plano de etapas) e preparação do repositório, tooling, CI/Pages, gitleaks, Dependabot e hooks.
- Entrega das etapas E0–E4: domínio puro e build HTML único com CSP; sessões, saída e cópia; persistência, tema e resiliência; reordenação, acessibilidade e publicação no GitHub Pages.
- Marcos M1 (núcleo navegável) e M2 (MVP completo) aprovados por teste humano em 2026-12-06.
- Decisões estruturais: HTML/CSS/JS vanilla, build zero-dependência, `localStorage` JSON v1 e GitHub Pages via Actions; ver ADRs 001–005.
- Documentos e roteiros consolidados no fechamento 01 em 2026-12-29.

## Ciclo de evolução — Novas funcionalidades (2026-12-07 a 2026-12-29)

- Documentação do ciclo: especificação v1.3, interfaces v1.1, arquitetura v1.2, qualidade v1.2 e ADR-006 (PWA).
- C-E1 entregue e aprovado em 2026-12-29: responsividade mobile (RF-16) e setas de reordenação no mobile (RF-05), com regressão CS-08.
- C-E2 (logo/ícone e atribuição) e C-E3 (PWA) não executados; correções pendentes para o próximo ciclo, a ser replanejado com o toolkit.
- Decisão estrutural: PWA nativa com manifest e service worker cache-first, sem dependências (ADR-006, Vigente).
- Fechamento 01 concluído em 2026-12-29: documentos vivos, ADRs, prompts, design e roteiro de regressão cristalizados.

## Ciclo 02 — Redesign "folha de prova" e PWA (2026-12-29)

- C-E2 (etapa 06) executada e integrada em `ciclo-02` em 2026-12-29: redesign visual "folha de prova" em todas as telas, estados, temas e tamanhos; marca "Sinal de prova" inline no cabeçalho e na tarja do menu; link "GitHub" estático no cabeçalho desktop e no menu mobile, sem rodapé; remoção por pressão contínua de 600 ms com confirmação nativa para teclado/tecnologia assistiva; hífen convertido em `_` no slug.
- Testes de domínio, build e segurança atualizados para hífen, nova marcação, rótulos e exceção única da URL do GitHub; roteiro de regressão e README ajustados.

## Retrospectiva

- O projeto começou em versão antiga do toolkit; o fechamento 01 migrou `AGENTS.md`, `PROGRESS.md`, `docs/historico.md`, índices, design e prompts para o padrão atual.
- Aprendizado: etapas não executadas (C-E2/C-E3) devem ficar explícitas como correções pendentes e entrar no replanejamento do próximo ciclo.
- Regra acrescentada durante o desenvolvimento: política de testes e separação de estado/histórico; as regras compartilhadas têm dono único em `.agents/instrucoes/`.
- Ajuste de processo: planejar o próximo ciclo com o prompt de evolução do toolkit e manter licença e proteção do GitHub como pendências rastreadas.
