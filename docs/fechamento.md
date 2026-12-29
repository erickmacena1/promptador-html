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

## Fase 2 — auditoria (somente leitura)

### Verificação realizada

- **Documentos:** todos os vivos e de consulta de `docs/`, `AGENTS.md`, `PROGRESS.md`, `README.md`, `.github/workflows/ci.yml`, `.github/CODEOWNERS` e `package.json` lidos; `docs/fechamento.md` atualizado só com o registro da auditoria.
- **Código e testes:** `index.html`, `styles.css`, `src/domain.js`, `src/persistence.js`, `src/app.js`, `src/sw.js`, `manifest.webmanifest`, `scripts/build.mjs`, `tests/*.test.js` examinados; `npm run ci` verde (54 testes).
- **App rodando (Chrome DevTools MCP):** capturei e comparei estados claro/escuro em 1280×800 e 320×640 com toque, menu aberto, estado vazio e erros; verifiquei 320 px sem rolagem horizontal, zoom 200% (640×400), marca inline, link GitHub (`target="_blank"`, `rel="noopener noreferrer"`, uso único, sem rodapé), corrupção do `localStorage` (estado vazio + aviso, sem sobrescrita) e `file://` (sem registro de service worker, sem links PWA, sem erros).
- **PWA e rede:** em `http://127.0.0.1:8765` verifiquei manifest local, service worker ativo, cache `promptador-html-92eba2d4fb24041a`, recarga offline com 2 cartões operáveis, console sem violações de CSP e rede só local; no `file://` `dist/promptador.html` funcionou sem manifest/links/erros.
- **Git/processo:** PRs #15 e #16 integrados com o check **Qualidade** verde; ruleset `proteção-padrão` ativo; `AGENTS.md` alterado no ciclo só com regras de PWA/segurança; `.agents/` alterado em 2 commits do ciclo.
- **Não verificado:** Firefox, Safari, Chrome Android real, instalação/prompt nativo/atualização real em dispositivo, clipboard real (API/fallback) e execução integral do roteiro `docs/testes/regressao.md`; não li os 6 `code.html` de referência nem 4 dos 12 PNGs escuros (02, 03, 04, 06).

### Divergências — Tipo 1 (resolvidas sem consulta, sujeitas a veto)

| ID | Cat. | Divergência e decisão |
| --- | --- | --- |
| I-01 | c | `README.md` (CI e GitHub Pages) e `docs/05` §7.1 dizem que CODEOWNERS/proteção da `main` são pendência, mas `PROGRESS.md` registra ruleset e check **Qualidade** aplicados, confirmados pelo `gh api` e pelos PRs #15/#16. Atualizar `README.md` e `docs/05` §7.1 na cristalização. |
| I-02 | c | `docs/06` §4–§5 ainda descreve o ciclo 02 como "em planejamento"/"Pendente" e mantém critérios futuros, contrariando `PROGRESS.md` e o código entregue. Trocar pela tabela de entregues do ciclo 02 na cristalização. |
| I-03 | c | `docs/01` §7 diz "Entrega como página HTML autocontida ... publicada no GitHub Pages", mas ADR-007 e o build publicam `index.html` PWA + `manifest.webmanifest`, `sw.js` e `icons/` (com `promptador.html` autocontido para `file://`). Ajustar a redação da especificação conforme ADR-007. |
| I-04 | c | `docs/05` §8 e `docs/testes/regressao.md` §1 citam "fluxos J-01 a J-06 da especificação", mas as jornadas estão em `docs/02-interfaces.md` §2. Corrigir o ponteiro para `docs/02-interfaces.md`. |
| I-05 | c | `docs/ideias.md` justifica "Desfazer remoção" dizendo que "a confirmação nativa cobre a remoção", mas RF-04 e o app agora removem no ponteiro por pressão contínua (sem diálogo e sem undo). Atualizar o motivo do item na cristalização. |

### Divergências — Tipo 2 (consulta)

| ID | Cat. | Divergência (lado A x lado B) | Opções e recomendação |
| --- | --- | --- | --- |
| I-06 | a | `docs/02` §4/RNF-08 exigem aviso de armazenamento indisponível quando o storage falha na leitura; `src/app.js` mostra `LOAD_WARNING` ("Não foi possível restaurar...") quando `getItem` lança `SecurityError`, reservando `STORAGE_WARNING` só para storage ausente/nulo. | A) corrigir app para distinguir falha de leitura (correção pendente); B) atualizar o contrato para aceitar o aviso de restauração; C) descartar; D) outra. **Recomendo A.** |
| I-07 | b | Capturas de referência da marca são placeholder do Stitch, com renderização/fontes diferentes do app, e 02/03/06 aparecem sem "Instalar app"; no app em Chrome instalável (localhost) o botão aparece em todos os estados, conforme RF-19/§3.1/§3.8, enquanto §8.1 diz "Instalar app oculto" em 02. | A) ocultar o botão em estados (contraria RF-19); B) manter o app e substituir as 12 capturas por capturas reais do app (dados sintéticos, mesmos nomes), ajustando §5/§8.1; C) manter as capturas do Stitch; D) outra. **Recomendo B.** |
| I-08 | b | `docs/02` §3.7 define altura mínima do estado vazio "7 rem em mobile" (`<48rem` na §1), mas `styles.css` aplica 7 rem só abaixo de `30rem` (8 rem em 480–767 px). | A) corrigir CSS para 7 rem em `<48rem` (correção pendente); B) ajustar o contrato para "7 rem em `<30rem`"; C) descartar; D) outra. **Recomendo B.** |
| I-09 | a/b | ADR-007 e `docs/02` §3.8 dizem que `dist/promptador.html` não tem referências PWA externas (manifest, ícones e registro do service worker), mas o JS comum mantém `registerServiceWorker()`; em `file://` é ignorado (verificado), porém servido por HTTP/HTTPS registraria `sw.js`. | A) corrigir build/app para não registrar SW no `promptador.html` (correção pendente); B) esclarecer nos documentos vivos que o JS é compartilhado e o registro só ocorre em contexto seguro (fora do uso previsto `file://`); C) descartar; D) outra. **Recomendo B.** |
| I-10 | d | `docs/design/` mantém documentos intermediários do ciclo 02 (`briefing.md`, `estilo-base-ciclo02.md`, `descricao-telas-ciclo02.md`, `notas-ferramenta-ciclo02.md`, `prompt-marca.md`, `prompts-telas-ciclo02.md`) com status "rascunho/proposto" e notas "depende do planejador"; `docs/02` §5/§8.3 e `estilo-base.md` §7 apontam para `prompt-marca.md`. | A) manter todos; B) remover os intermediários e atualizar ponteiros para `estilo-base.md`, `docs/02` e imagens, preservando `docs/design/referencia/` como histórico; C) remover só `prompts-telas-ciclo02.md` e `prompt-marca.md` (mínimo do workflow) e manter briefing/notas/descrição/estilo-base-ciclo02; D) outra. **Recomendo B.** |
| I-11 | d | `docs/prompts/etapa-06.md`, `docs/prompts/etapa-07.md`, `docs/testes/marco-03.md` e ponteiros para o roteiro em `AGENTS.md`, `README.md`, `docs/04` §2, `docs/05` §8, `docs/testes/regressao.md` e `docs/prompts/README.md` ainda estão no repositório. | A) manter; B) remover prompts/roteiro, fundir o marco em `regressao.md` e atualizar todos os ponteiros; C) remover só `marco-03.md`; D) outra. **Recomendo B.** |
| I-12 | d | Documentos vivos carregam marcas de histórico: `docs/01` §8 P-11, `docs/02` §4 ("Textos novos aprovados neste ciclo") e §8.1–§8.2, `docs/03` §3 e §10 ("neste ciclo"/"agora com"), `docs/05` §5.7–§5.8 ("neste ciclo"). | A) manter; B) remover marcas e narrativa de histórico na cristalização; C) descartar só algumas; D) outra. **Recomendo B.** |
| I-13 | e | Commits do ciclo `9b22510` e `535deaa` alteraram `.agents/workflows/designer.md` e `.agents/toolkit.json`, apesar da regra do `AGENTS.md` de não editar `.agents/`; o diff parece sincronização intencional do toolkit. | A) reverter (contraria a regra do fechamento de não editar `.agents/`); B) aceitar como sincronização do toolkit e registrar no histórico, sem ação; C) descartar; D) outra. **Recomendo B.** |
| I-14 | e/f | `docs/testes/marco-03.md` foi aprovado na issue #17 com 2 itens de segurança e o bloco de regressão sem marcação; revalidei corrupção do `localStorage` e link GitHub (passaram), mas Firefox/Safari/Chrome Android real e instalação/atualização em dispositivo seguem sem execução registrada. | A) correção pendente para executar o restante e registrar; B) consolidar o roteiro em `regressao.md` e manter os itens não executáveis como limitações conhecidas (já documentadas); C) descartar; D) outra. **Recomendo B.** |
| I-15 | c | `package.json` está na versão `0.1.0` após dois ciclos; o fechamento não altera código/configuração e o README não referencia versão. | A) correção pendente para atualizar a versão no próximo ciclo; B) atualizar documento; C) manter como está; D) registrar aviso no `PROGRESS`/histórico. **Recomendo C/D: manter e apenas registrar o aviso, sem alteração no fechamento.** |

### Contagem e cobertura

- **Divergências:** 15 no total (5 Tipo 1 e 10 Tipo 2), por categoria: a=3 (I-06, I-09), b=2 (I-07, I-08), c=6 (I-01–I-05, I-15), d=4 (I-10–I-12), e=1 (I-13), e/f=1 (I-14).
- **Verificado sem divergência:** RF-01, RF-02, RF-03, RF-04 (código + teste de pressão/cancelamento e confirmação nativa), RF-05, RF-06, RF-07, RF-08 (casos de domínio), RF-09, RF-10, RF-11, RF-12, RF-13, RF-14, RF-15, RF-16, RF-17 (SVG/ícones/manifest), RF-18 (URL única/rel/rodapé), RF-19 (manifest/SW/offline/botão condicional), RF-20 (correspondência visual e tokens); RNF-01 a RNF-09; CS-01 a CS-09 conforme cobertura acima; segurança estática, CSP, build determinístico e `file://`.
- **Aviso (pré-checagem):** o botão "Instalar app" visível no primeiro carregamento local foi confirmado como comportamento esperado (`beforeinstallprompt` do Chrome); não é divergência.
- **Aviso de versão:** `package.json` `0.1.0` (ver I-15).

## Fase 3 — decisões

- **Tipo 1 (I-01 a I-05):** aceitas as resoluções propostas, sem veto; serão aplicadas na cristalização (Fase 5).
- **Tipo 2:** I-06 = B (contrato/documentação ajustados ao comportamento do app: falha de leitura do `localStorage` exibe o aviso de restauração); I-07 = B (substituir as 12 capturas por capturas reais do app, dados sintéticos, mesmos nomes, e ajustar §5/§8.1); I-08 = B (contrato passa a dizer 7 rem em `<30rem`); I-09 = B (esclarecer documentos vivos; sem alterar código); I-10 = B (remover intermediários do designer mantendo `docs/design/referencia/`); I-11 = B (remover prompts/roteiro de marco e atualizar ponteiros); I-12 = B (remover marcas de histórico); I-13 = B (aceitar a sincronização do toolkit e registrar, sem ação em `.agents/`); I-14 = B (consolidar em `regressao.md`, mantendo os itens não executáveis como limitações conhecidas); I-15 = B (atualizar documento com a versão `0.1.0` do manifesto, sem alterar `package.json`).
- **Ideias:** `docs/ideias.md` tem 10 itens em Futuro, Nice to have sem itens e Descartadas vazia, consistente com a avaliação da Fase 1; nenhuma pendência.
- **Correções pendentes (opção A):** nenhuma.
- **Ideias "ciclo agora":** nenhuma.
- **Ações de cristalização previstas:** todas as decisões acima são apenas documentação e capturas; nenhuma alteração de código, teste, configuração ou `.agents/`.

## Fase 4 — gate de fechamento

- **Correções pendentes:** nenhuma (nenhum item Tipo 2 recebeu opção A).
- **Ideias "ciclo agora":** nenhuma; os 10 itens seguem em Futuro em `docs/ideias.md` (Nice to have e Descartadas vazias).
- **Resíduos/limitações:** limitações conhecidas documentadas (instalação e atualização reais do PWA em dispositivo, reordenação por toque/teclado, sem exportação/importação, limite do `localStorage`, Safari best-effort, múltiplas abas não sincronizadas); pendências operacionais: credencial `gh` com escopo mínimo e definição de licença.
- **Destino escolhido:** **(a) fechar agora**, sem plano de correção, seguindo para a cristalização.

## Fase 5 — cristalização

- **Remoções:** apagados `docs/design/{briefing,descricao-telas-ciclo02,estilo-base-ciclo02,notas-ferramenta-ciclo02,prompt-marca,prompts-telas-ciclo02}.md`, `docs/prompts/{etapa-06,etapa-07}.md` e `docs/testes/marco-03.md`; preservado `docs/design/referencia/` como histórico.
- **Capturas:** as 12 imagens de `docs/design/telas/` foram substituídas por capturas reais do app em Chrome (1280×800 e 320×640, dpr 1), com dados sintéticos, mesmos nomes, temas claro/escuro e "Instalar app" visível quando o navegador permite.
- **Documentos vivos:** aplicadas I-01 a I-12, I-14 e I-15 em `docs/01`–`docs/06`, `README.md`, `AGENTS.md`, `docs/design/estilo-base.md`, `docs/testes/regressao.md`, `docs/ideias.md`, `docs/historico.md` (blocos por ciclo, retrospectiva e sincronização do toolkit de I-13) e `docs/prompts/` (somente revisão independente); `PROGRESS.md` reiniciado para o ciclo encerrado.
- **`AGENTS.md`:** única alteração é a remoção do ponteiro para `docs/testes/marco-03.md`; nenhuma regra alterada.
- **Fora de escopo:** nenhuma alteração de código, testes, configuração, `package.json`, `assets/` ou `.agents/`.
- **Commits da fase:** separados por natureza (remoções; documentos vivos e capturas; estado e registro do fechamento); `npm run ci` verde em cada commit.
