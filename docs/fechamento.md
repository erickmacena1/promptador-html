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

## Fase 1 — recuperação do ciclo e ideias

### 1. Ciclo

- **Ciclo:** Ciclo 02 — Redesign "folha de prova" e PWA (evolução); **data:** 2026-12-29; **porte:** Pequeno.
- **Intervalo git:** `pos-fechamento-01..HEAD` (`fae471c`), 35 commits em `ciclo-02` (fases 0–8 de planejamento, C-E2/PR #15 e C-E3/PR #16); tags do ciclo: `marco-03`.

### 2. Entregue

| Etapa | Objetivo | IDs | Marco |
| --- | --- | --- | --- |
| C-E2 (etapa 06) | Redesign visual "folha de prova", marca inline, link GitHub sem rodapé, remoção por pressão contínua e hífen → `_` | RF-04, RF-08, RF-17, RF-18, RF-20; RNF-02, RNF-03, RNF-09; CS-06, CS-09 | — (PR #15) |
| C-E3 (etapa 07) | PWA instalável, cache offline, atualização automática, favicon/ícones do manifest e build com artefatos PWA | RF-17, RF-19; RNF-01, RNF-02, RNF-07, RNF-09; CS-05, CS-07, CS-08, CS-09 | **M3** — aprovado na issue #17; PR #16; tag `marco-03` |

### 3. Decisões estruturais

- **ADR-007 — Distribuição PWA e artefatos de build (Vigente):** `dist/index.html` (PWA), `dist/promptador.html` (autocontido), manifest, `sw.js` e `icons/`; CSP ampliada com `manifest-src`, `worker-src` e `img-src`; exceções estreitas para o link GitHub e para o `fetch` do service worker; substitui ADR-002 e ADR-005.
- **ADR-006 — Instalação PWA (Vigente):** mantido; manifest e service worker nativos cache-first, sem dependências.

### 4. Estado ao fim do ciclo

- **Entregue e aprovado:** C-E2 e C-E3/M3; nenhum desvio de plano (etapas 06 e 07 entregues como planejadas).
- **Pendências abertas (`PROGRESS.md`):** trocar a credencial do `gh` por token fine-grained sem permissão de administração; definir a licença do repositório.
- **Achados abertos em roteiros:** `docs/testes/marco-03.md` aprovado via issue #17, mas checklists de segurança (corrupção do `localStorage`, conferência do link GitHub) e bloco de regressão seguem sem marcação registrada.
- **Ideias:** removida "Remover sessão sem confirmação" (já implementada no ponteiro via RF-04; teclado/AT mantém confirmação nativa); descartadas e removidas as 3 de "Descartadas" (vibração, estilizar/filtrar `datalist`, menu "Mais opções" no desktop); 10 itens mantidos em Futuro.

### 5. Rascunho para `docs/historico.md`

- C-E2 (etapa 06) entregue em 2026-12-29: redesign visual "folha de prova" em telas, estados, temas e tamanhos; marca "Sinal de prova" inline; link "GitHub" no cabeçalho desktop e no menu mobile, sem rodapé; remoção por pressão contínua de 600 ms com confirmação nativa por teclado/AT; hífen → `_` no slug; testes e roteiro de regressão ajustados.
- C-E3 (etapa 07, M3) entregue em 2026-12-29: manifest e ícones em `assets/icons/`; service worker nativo cache-first com cache versionado e limpeza no `activate`; build gera `index.html` PWA, `promptador.html` autocontido, manifest, `sw.js` e `icons/`; botão/linha "Instalar app" condicional e registro só em contexto seguro; testes de PWA criados; M3 aprovado na issue #17 (PR #16, tag `marco-03`).
- Decisão estrutural do ciclo: ADR-007 (distribuição PWA, CSP ampliada e exceções estreitas de segurança), substituindo ADR-002 e ADR-005; ADR-006 mantido.

### 6. Rascunho da retrospectiva

- Aprendizado: a validação humana do M3 foi registrada na issue #17, mas itens do roteiro `marco-03.md` ficaram sem marcação; convém preencher o roteiro e apontar pendências antes de aprovar.
- Aprendizado: as fases de design geraram documentos intermediários (briefing, descrição de telas, notas de ferramenta, prompts) que precisam ser podados na cristalização para não competir com o contrato.
- Regra do `AGENTS.md` acrescentada no ciclo: exceções estreitas de segurança para a URL do GitHub e para o `fetch` local do `src/sw.js`, com CSP ampliada.
- Ajuste de processo sugerido: conferir e podar os checklists do roteiro de marco ao registrar a aprovação do marco.
- Pendências de processo: credencial `gh` com escopo mínimo e definição de licença continuam abertas.

### 7. Pontos de atenção para a auditoria (todos "não verificado")

- **a) Especificação x aplicação:** botão "Instalar app" já visível na primeira carga local em `http://127.0.0.1:8765` (origem: pré-checagem); detalhes de RF-04 (600 ms, anel, cancelamentos, teclado/AT, sem vibração), RF-08, RF-17, RF-18, RF-19, RF-20 e CS-07 (offline/instalação) a conferir no código e nas telas.
- **b) Contrato x aplicação:** as 12 capturas de `docs/design/telas/` usam placeholder da marca e foram geradas no Stitch; conferir se o app final corresponde ao contrato §3–§6 (cabeçalho, menu, cartões, erros, avisos, estados derivados, 320 px sem rolagem, zoom 200%, tema e marca claro/escuro).
- **c) Contradições entre documentos:** `PROGRESS.md` diz ruleset/check **Qualidade** aplicados, mas `README.md` (§ CI) e `docs/05` §7.1 ainda dizem que a proteção/CODEOWNERS estão pendentes; `docs/06` §4–§5 ainda trata o ciclo 02 como "em planejamento"; `docs/historico.md` no mesmo bloco diz C-E3 "aguardando validação" e depois "M3 aprovado"; `docs/design/briefing.md` diz RF-04 com confirmação nativa e `descricao-telas-ciclo02.md` §5 diz que a atualização de RF-04 depende do planejador; `package.json` está na versão `0.1.0`.
- **d) Obsoletos e duplicações:** documentos intermediários do designer (`docs/design/estilo-base-ciclo02.md`, `descricao-telas-ciclo02.md`, `notas-ferramenta-ciclo02.md`, `prompt-marca.md`, `prompts-telas-ciclo02.md`); prompts `docs/prompts/etapa-06.md` e `etapa-07.md`; roteiro `docs/testes/marco-03.md` a fundir em `regressao.md`; marcas de histórico em `docs/01`, `docs/02` §4/§8.2, `docs/03` §3 e `docs/05` §5.7–§5.8; ponteiros para `marco-03.md` em `AGENTS.md`, `README.md`, `docs/04` §2, `docs/05` §8 e `docs/testes/regressao.md`; `docs/05` §8 e `docs/testes/regressao.md` citam roteiros de marco.
- **e) Regras de processo não seguidas:** commits do ciclo alteram `.agents/` ("sincroniza manifesto do toolkit", "atualiza workflow local do designer") — conferir se houve edição indevida de cópias de apoio; aprovação de marco com checklist incompleto; verificar se o PR/checks obrigatórios foram seguidos nas etapas 06/07.
- **f) Resíduos:** itens não marcados no checklist de `marco-03.md`; `docs/testes/regressao.md` §1 cita `marco-03.md`; pendências sem responsável (token `gh`, licença); referências a `docs/design/prompt-marca.md` em `02-interfaces.md` §5/§8.3 e `estilo-base.md` §7; `docs/design/referencia/` preservado como histórico.

### 8. Divergências conhecidas e ideias prioritárias informadas

- Nenhuma divergência ou ideia prioritária informada pela entrada; o usuário aprovou o lote de ideias (remoção de 1 implementada e 3 descartadas; 10 mantidas em Futuro) e o nome do ciclo.

### 9. Cobertura

- **Lido:** `AGENTS.md`, `PROGRESS.md`, `README.md`, `docs/` (especificação, interfaces, arquitetura, tecnologias, qualidade, plano, ADRs 001–007 e índice, design/briefing/estilo-base/entrega do designer/notas/prompts de design, prompts etapa-06/07/revisão/índice, testes regressão/marco-03, histórico, ideias).
- **Não lido:** os 6 `code.html` de `docs/design/referencia/` e as imagens (26 PNGs) — serão confrontados na Fase 2; `.agents/` não foi lido integralmente (apenas instruções compartilhadas e workflow).
