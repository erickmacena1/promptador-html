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
- C-E2 (logo/ícone e atribuição) e C-E3 (PWA) não executados; correções pendentes entraram no replanejamento do ciclo 02.
- Decisão estrutural: PWA nativa com manifest e service worker cache-first, sem dependências (ADR-006, Vigente).
- Fechamento 01 concluído em 2026-12-29: documentos vivos, ADRs, prompts, design e roteiro de regressão cristalizados.

## Ciclo 02 — Redesign "folha de prova" e PWA (2026-12-29)

- C-E2 (etapa 06) entregue em 2026-12-29: redesign visual "folha de prova" em todas as telas, estados, temas e tamanhos; marca "Sinal de prova" inline no cabeçalho e na tarja do menu; link "GitHub" estático no cabeçalho desktop e no menu mobile, sem rodapé; remoção por pressão contínua de 600 ms com confirmação nativa para teclado/tecnologia assistiva; hífen convertido em `_` no slug (PR #15).
- C-E3 (etapa 07, marco M3) entregue em 2026-12-29: manifest e ícones em `assets/icons/`; service worker nativo cache-first com versão determinística e limpeza no `activate`; build gera `dist/index.html` (PWA), `dist/promptador.html` autocontido, manifest, `sw.js` e `icons/`; botão/linha "Instalar app" condicional e registro só em contexto seguro; testes de PWA criados; M3 aprovado na issue #17 (PR #16; tag `marco-03`).
- Decisão estrutural: ADR-007 (distribuição PWA, CSP ampliada e exceções estreitas de segurança) substitui ADR-002 e ADR-005; ADR-006 mantido.
- Testes de domínio, build, segurança e PWA atualizados; roteiro manual consolidado em `docs/testes/regressao.md` e capturas substituídas por capturas reais do app.
- Fechamento 02 concluído em 2026-12-29: documentos vivos cristalizados e pendências de credencial `gh` com escopo mínimo e licença mantidas.

## Retrospectiva

- O projeto começou em versão antiga do toolkit; o fechamento 01 migrou `AGENTS.md`, `PROGRESS.md`, `docs/historico.md`, índices, design e prompts para o padrão atual. No ciclo 02, commits em `.agents/workflows/designer.md` e `.agents/toolkit.json` foram aceitos como sincronização intencional do toolkit, sem ação no fechamento.
- Aprendizado: validar o roteiro de marco item a item antes de aprovar; no M3 a aprovação ficou na issue #17 e itens de regressão/segurança ficaram sem marcação.
- Aprendizado: documentos intermediários do designer (briefing, descrição de telas, notas, prompts e entrega inicial) precisam ser podados ao fim do ciclo para não competir com `estilo-base.md`, `docs/02-interfaces.md` e imagens.
- Regra acrescentada ao `AGENTS.md` no ciclo: exceções estreitas de segurança para a URL do GitHub e para o `fetch` local do `src/sw.js`, com CSP ampliada (`manifest-src`, `worker-src`, `img-src`).
- Ajuste de processo: consolidar o roteiro de marco em `docs/testes/regressao.md` e manter itens não executáveis (dispositivo real, navegadores não executados) como limitações conhecidas.
