# Fechamento 02 — promptador-html

Arquivo temporário de trabalho; removido na Fase 6.

## Fase 0 — linha de base e proteção

- **Repositório:** git com árvore limpa em `ciclo-02` (sincronizada com `origin/ciclo-02`).
- **Tags existentes:** `pre-fechamento-01`, `pos-fechamento-01`, `marco-03`. Próximo NN: **02**.
- **Tag de proteção:** `pre-fechamento-02` criada em `fae471c` (HEAD de `ciclo-02`).
- **Branch de trabalho:** `fechamento-02` criada a partir de `ciclo-02`.
- **Fluxo de PR:** ativo (`origin` GitHub e `gh` autenticado como `erickmacena1`, escopo `repo`); integração final via PR para `main`.
- **Linha de base dos gates:** `npm run ci` verde (lint, format:check, 54 testes em `node --test` e build); nenhuma falha.
- **Pré-checagem visual:** Chrome DevTools MCP abriu `http://127.0.0.1:8765/index.html` (`dist/` servido por `python3 -m http.server`) em 1280×800. Vi o estado vazio claro: cabeçalho fixo com marca "Sinal de prova", nome "Promptador", link "GitHub", botão "Instalar app" visível, botão de tema, "Nada para copiar" e "Copiar resultado"; campo "Título da nova sessão" com "Adicionar"; cartão vazio "Nenhuma sessão ainda. Adicione a primeira acima." Capacidades de navegador, captura e leitura de imagem confirmadas.

### Inventário de `docs/` (linhas, antes)

| Arquivo                                                          | Linhas |
| ---------------------------------------------------------------- | -----: |
| `docs/01-especificacao.md`                                       |    123 |
| `docs/02-interfaces.md`                                          |    274 |
| `docs/03-arquitetura.md`                                         |    241 |
| `docs/04-tecnologias.md`                                         |    224 |
| `docs/05-qualidade-e-testes.md`                                  |    383 |
| `docs/06-plano-de-etapas.md`                                     |    109 |
| `docs/adr/001-vanilla-html-css-js.md`                            |     39 |
| `docs/adr/002-build-html-unico.md`                               |     46 |
| `docs/adr/003-persistencia-localstorage.md`                      |     52 |
| `docs/adr/004-ferramentas-dev.md`                                |     46 |
| `docs/adr/005-github-pages.md`                                   |     52 |
| `docs/adr/006-instalacao-pwa.md`                                 |     45 |
| `docs/adr/007-distribuicao-pwa.md`                               |     53 |
| `docs/adr/README.md`                                             |     11 |
| `docs/design/briefing.md`                                        |     78 |
| `docs/design/descricao-telas-ciclo02.md`                         |    159 |
| `docs/design/estilo-base-ciclo02.md`                             |     37 |
| `docs/design/estilo-base.md`                                     |     70 |
| `docs/design/notas-ferramenta-ciclo02.md`                        |     91 |
| `docs/design/prompt-marca.md`                                    |    104 |
| `docs/design/prompts-telas-ciclo02.md`                           |     80 |
| `docs/design/referencia/README.md`                               |      5 |
| `docs/design/referencia/stitch-ciclo02/*/code.html` (6 arquivos) |   2503 |
| `docs/design/icones/*.svg` (4 arquivos)                          |     43 |
| `docs/historico.md`                                              |     34 |
| `docs/ideias.md`                                                 |     30 |
| `docs/prompts/README.md`                                         |      7 |
| `docs/prompts/etapa-06.md`                                       |     85 |
| `docs/prompts/etapa-07.md`                                       |     82 |
| `docs/prompts/revisao.md`                                        |    154 |
| `docs/testes/marco-03.md`                                        |    103 |
| `docs/testes/regressao.md`                                       |    265 |

- **Total em `docs/` (texto):** 5.628 linhas em 43 arquivos de texto; 26 PNGs em `docs/design/` (12 em `telas/`, 9 em `icones/`, 5 em `referencia/`).
- **Raiz:** `AGENTS.md` 67, `PROGRESS.md` 39, `README.md` 128 linhas.

### Pontos de atenção iniciais (para a Fase 2)

- O botão "Instalar app" apareceu visível já na primeira carga do app servido em `http://127.0.0.1:8765` (pendente de verificar se é `beforeinstallprompt` real do Chrome ou divergência de contrato). "não verificado".
