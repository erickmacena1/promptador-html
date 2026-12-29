# Fechamento 01 — promptador-html

## Fase 0 — Linha de base e proteção

- Repositório git com árvore limpa na branch `main`; remoto `origin` em `https://github.com/erickmacena1/promptador-html.git`.
- Tag de proteção criada: `pre-fechamento-01`. Branch de trabalho: `fechamento-01`.
- Gates (`npm run ci`): verde — lint, format:check, 44 testes e build concluídos sem falhas.
- Pré-checagem visual (Chrome DevTools, `dist/index.html` em `file://`): abriu com título "Promptador", botão de tema, indicador "Nada para copiar", botão "Copiar resultado" desabilitado, campo "Título da nova sessão", botão "Adicionar" e estado vazio "Nenhuma sessão ainda. Adicione a primeira acima.".

### Inventário de `docs/` (antes)

| Arquivo                                     |   Linhas |
| ------------------------------------------- | -------: |
| `docs/01-especificacao.md`                  |      113 |
| `docs/02-interfaces.md`                     |      227 |
| `docs/03-arquitetura.md`                    |      214 |
| `docs/04-tecnologias.md`                    |      180 |
| `docs/05-qualidade-e-testes.md`             |      359 |
| `docs/06-plano-de-etapas.md`                |      281 |
| `docs/adr/001-vanilla-html-css-js.md`       |       39 |
| `docs/adr/002-build-html-unico.md`          |       46 |
| `docs/adr/003-persistencia-localstorage.md` |       52 |
| `docs/adr/004-ferramentas-dev.md`           |       46 |
| `docs/adr/005-github-pages.md`              |       52 |
| `docs/adr/006-instalacao-pwa.md`            |       45 |
| `docs/historico.md`                         |       47 |
| `docs/ideias.md`                            |       41 |
| `docs/prompts/etapa-00.md`                  |       68 |
| `docs/prompts/etapa-01.md`                  |      177 |
| `docs/prompts/etapa-02.md`                  |      156 |
| `docs/prompts/etapa-03.md`                  |      166 |
| `docs/prompts/etapa-04.md`                  |      126 |
| `docs/prompts/etapa-05.md`                  |       65 |
| `docs/prompts/etapa-06.md`                  |       65 |
| `docs/prompts/etapa-07.md`                  |       59 |
| `docs/prompts/revisao.md`                   |      150 |
| `docs/testes/marco-01.md`                   |      122 |
| `docs/testes/marco-02.md`                   |      215 |
| **Total**                                   | **3111** |

### Cobertura da Fase 0

- Lidos: `AGENTS.md`, `PROGRESS.md`, `.agents/workflows/fechamento.md`, `.agents/instrucoes/*.md` e `.agents/skills/fechamento/SKILL.md`.
- Pendente para a Fase 1: documentos de `docs/`, `README.md` e demais arquivos do projeto.
