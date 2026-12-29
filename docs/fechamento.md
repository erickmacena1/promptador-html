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

## Fase 1 — Recuperação do ciclo e avaliação de ideias

### 1. Ciclo

- **Nome:** Ciclo de evolução — Novas funcionalidades.
- **Datas:** iniciado em 2026-12-07; C-E1 aprovado pelo usuário em 2026-12-29.
- **Porte:** Pequeno.
- **Intervalo git:** `9696344..7a58732` (commits de 2026-12-07), excluindo a preparação do toolkit (`8b827ad`) e os commits do fechamento; não existe tag `pos-fechamento` anterior.

### 2. Entregue

| Etapa | Objetivo | IDs | Marco |
| --- | --- | --- | --- |
| Fases 1–6 (documentação) | Especificação v1.3, interfaces v1.1, arquitetura v1.2, qualidade v1.2, plano §10 e ADR-006 | RF-05, RF-16, RF-17, RF-18, RF-19 | — |
| C-E1 | Responsividade mobile e setas de reordenação | RF-05, RF-16, RNF-02, RNF-09; CS-06, CS-08 | — (não é marco) |
| C-E2/C-E3 | Não executados | RF-17, RF-18, RF-19; ADR-006 | — |

### 3. Decisões estruturais

- **ADR-006 — Instalação PWA** (status "proposto"): manifest + service worker nativos (cache-first), zero dependências.
- **D-022/D-023/D-024:** mobile e desktop com mesma prioridade; PWA com manifest e service worker nativos; setas ↑/↓ no mobile como alternativa ao arrastar.

### 4. Estado ao fim do ciclo

- C-E1 aprovado pelo usuário em 2026-12-29 (ainda não registrado no `PROGRESS.md`).
- C-E2 (RF-17, RF-18) e C-E3 (RF-19) não executados.
- Pendências: revisão independente após M2 e após o ciclo; licença não definida; ADR-006 "proposto"; ausentes `docs/adr/README.md`, `docs/prompts/README.md`, `docs/design/` e `docs/testes/regressao.md`; prompts e roteiros antigos; README defasado; `AGENTS.md`, `PROGRESS.md` e `docs/historico.md` fora do padrão atual; `main` local 1 commit à frente de `origin/main` (toolkit).
- Desvios do plano: C-E1 entregue sem marco; C-E2/C-E3 adiados.

### 5. Rascunho para `docs/historico.md`

- **Ciclo de evolução — Novas funcionalidades (2026-12-07 a 2026-12-29):** delta de especificação, interfaces, arquitetura e qualidade; ADR-006 (PWA, proposto) e plano com C-E1/C-E2/C-E3.
- **C-E1:** responsividade mobile e setas de reordenação (RF-05, RF-16, RNF-02, RNF-09; CS-06, CS-08), aprovado pelo usuário em 2026-12-29.
- **C-E2 e C-E3:** não executados (logo/atribuição e PWA).
- **Processo:** reorganização documental, criação de `docs/ideias.md`, política de testes no `AGENTS.md` e padronização de Markdown.

### 6. Retrospectiva

- O projeto iniciou em versão antiga do toolkit e ficou com formato defasado em `AGENTS.md`, `PROGRESS.md`, `docs/historico.md`, prompts e roteiros.
- Regras acrescentadas no ciclo: política de testes no `AGENTS.md` e separação de estado/histórico.
- O fechamento precisa migrar para as regras atuais, criar índices e `docs/design/` e consolidar roteiros em `docs/testes/regressao.md`.
- Aprendizado: C-E1 foi concluído e aprovado, mas C-E2/C-E3 ficaram para o próximo ciclo; registrar pendências no `PROGRESS.md`.

### 7. Pontos de atenção para a auditoria (não verificados)

- **a) Especificação x aplicação:** RF-17/18/19 previstos (spec v1.3) sem C-E2/C-E3; RF-16/CS-06 e setas mobile vs desktop (commits 93b29ed/211d27e) — não verificado.
- **b) Contrato x aplicação:** `docs/02` §3.1/§3.6 prometem logo e link GitHub; `docs/design/` ausente, sem imagens de referência — não verificado.
- **c) Contradições entre documentos:** `docs/01` §7 diz PWA fora da prioridade atual x RF-19/CS-07; `docs/02` §8 pede não implementar mobile/PWA x §3.1/§6/RF-16/RF-19; `docs/04` §7 omite ADR-006; `PROGRESS.md` diz C-E1 aguardando aprovação x aprovação de 2026-12-29; referências de versões antigas em `docs/06`; `docs/05` §5.2 "(ajuste proposto)" x §11 "aprovado" — não verificado.
- **d) Obsoletos e duplicações:** prompts `etapa-00` a `etapa-07` e roteiros `marco-01/02` a consolidar/remover; `docs/historico.md` com hashes e narrativa antiga; `PROGRESS.md` com D-001–D-024 e validações extensas; pendências já resolvidas em `docs/04` §8, `docs/05` §12 e `docs/06` §9; dúvidas Q-01–Q-08 em `docs/01` §9; README defasado — não verificado.
- **e) Processo não seguido:** sem tags `marco-01/02`, `pre/pos-fechamento`; sem branch `ciclo-01`; revisão independente após M2 e após o ciclo não registrada; C-E1 aprovado não registrado no `PROGRESS.md`; `AGENTS.md` duplica regras compartilhadas — não verificado.
- **f) Resíduos:** `docs/adr/006` "proposto"; prompts `etapa-05/06/07` "pronto para uso"; roteiros com resultados, checklists, hashes e run de CI; licença indefinida; `docs/fechamento.md` temporário; `main` 1 commit à frente de `origin/main` — não verificado.

### 8. Divergências conhecidas e ideias prioritárias

- Conhecidas (entrada do usuário): documentos no formato antigo do toolkit; `AGENTS.md`/`PROGRESS.md`/`docs/historico.md` fora do padrão; ausentes `docs/adr/README.md`, `docs/prompts/README.md` e `docs/design/`; prompts e roteiros antigos; ADR-006 "proposto"; README defasado; C-E2/C-E3 não executados; `main` local 1 commit à frente de `origin/main`.
- Ideias (decisões): ID-01 removido (responsividade mobile e arrastar por toque); ID-02 removido (PWA promovido a RF-19); ID-03–ID-08 e ID-10 mantidos em Futuro; ID-09 mantido em Futuro (teclado no desktop substituiria o arrastar); ID-11 mantido em Futuro apenas "Remover sessão sem confirmação", demais descartados removidos; "Descartadas" vazia.

### 9. Cobertura

- Lidos: `AGENTS.md`, `PROGRESS.md`, `README.md`, `docs/01`–`docs/06`, todos os ADRs, `docs/historico.md`, `docs/ideias.md`, prompts `etapa-00`–`etapa-07` e `revisao.md`, roteiros `marco-01/02`, `.agents/workflows/fechamento.md` e `.agents/instrucoes/*.md`.
- Não lidos nesta fase: código-fonte, testes, configuração, `.github/`, `.agents/templates/` e `toolkit.json` (auditoria na Fase 2); `docs/design/` não existe.

## Fase 2 — Auditoria (somente leitura)

### Verificação executada

- Gates: `npm run ci` verde (lint, format:check, 44 testes e build).
- App aberto no Chrome DevTools via `file:///home/erick/projetos/promptador-html/dist/index.html`: estado vazio, adicionar/validar títulos, sugestões, edição inválida/restauração, colapso, tema, autosave/restauração, cópia com toast "Copiado!", `localStorage`, Network somente com o documento.
- Mobile emulado em `320x700x2` com `mobile,touch`: `scrollWidth` 320, sem scroll horizontal; handle oculto, setas visíveis; setas reordenam e persistem após recarregar; tema e colapso restaurados.
- Código, testes, `scripts/`, `.github/`, `.githooks/` e configurações lidos integralmente.
- Não verificado dinamicamente: arrastar por mouse em interação real (código e testes de `computeDropIndex`/`reorderById` conferem), Firefox/Safari, 50 sessões/performance, Clipboard bloqueado por permissão e proteção de branch no GitHub.

### Divergências — Tipo 1 (resolvidas sem consulta; sujeitas a veto)

| ID | Categoria | Lado A (documento) | Lado B (código/teste/tela) | Descrição | Resolução proposta |
| --- | --- | --- | --- | --- | --- |
| I-05 | c | `docs/02` §8 | `docs/01` RF-16/RF-19; `docs/02` §3.1/§6; `docs/04` ADR-002; app mobile/build | Prompt antigo manda não implementar mobile/PWA e diz "sem etapa de build", contradizendo decisões posteriores, o app e o build. | Remover a seção §8 (prompt histórico) na cristalização. |
| I-08 | c | `docs/05` §5.2 | `docs/05` §11; `tests/domain.test.js` (`_vaga_`, `___`) | A tabela mantém "ajuste proposto — ver §11", mas §11 diz aprovado e os testes já implementam a regra. | Remover a marca "ajuste proposto" na cristalização. |
| I-09 | c | `docs/06` §5 | `docs/01` §6 | A rastreabilidade troca RNF-06/07/09 entre si e omite RF-16–RF-19, RNF-09 estendido e CS-06–CS-08. | Corrigir os IDs e a tabela na cristalização. |
| I-10 | c | `docs/01` §9; `docs/02` §9; `docs/03` §9, §10, §12; `docs/04` §1, §2, §8; `docs/05` §11, §12; `docs/06` cabeçalho/§1 | `docs/03`–`docs/05` atuais; `README` (Pages ativo); `.github/workflows/ci.yml`; `scripts/build.mjs`; testes | Dúvidas/pendências já resolvidas, notas de fases futuras, narrativa histórica e estrutura/versões desatualizadas persistem em documentos vivos. | Limpar seções obsoletas e atualizar estrutura/versões na cristalização; registrar o breakpoint de `30rem` em `docs/02` (Q-07) ou descartá-lo. |
| I-11 | c | `PROGRESS.md` (estado); `docs/historico.md` (C-E1) | Relato do usuário (aprovado em 2026-12-29) | `PROGRESS.md` e o histórico ainda dizem C-E1 "aguardando aprovação" e próximo passo C-E2. | Registrar a aprovação de 2026-12-29 e atualizar estado/histórico na cristalização. |
| I-12 | c | `README.md` ("Apenas desktop", reordenação só por mouse, sem PWA) | App em 320 px/setas mobile; `docs/01` RF-16/RF-19 | README defasado em relação ao C-E1 e aos requisitos do ciclo. | Reescrever o README para o estado final após as decisões da Fase 3. |
| I-13 | d | `docs/prompts/etapa-00..07.md`; `docs/testes/marco-01/02.md`; ausência de `docs/adr/README.md`, `docs/prompts/README.md`, `docs/testes/regressao.md` | `.agents/workflows/fechamento.md` Fase 5; conteúdo dos roteiros | Prompts/roteiros antigos, com resultados, hashes e run de CI, e índices/regressão ausentes. | Remover prompts de etapa, consolidar roteiros em `docs/testes/regressao.md`, criar os dois índices e manter `docs/prompts/revisao.md`. |

### Divergências — Tipo 2 (consulta)

| ID | Cat. | Lado A (documento) | Lado B (código/teste/tela) | Descrição (até 2 linhas) | Opções | Recomendação |
| --- | --- | --- | --- | --- | --- | --- |
| I-01 | a | `docs/01` §5 RF-17, §8 P-10; `docs/02` §3.1 | `index.html` cabeçalho; tela Chrome; C-E2 não executado | Logo/ícone com prompt de IA e SVG inline não existe no app. | A) spec vale → correção pendente C-E2; B) app vale → remover RF-17/logo; C) descartar. | A |
| I-02 | a | `docs/01` §5 RF-18; `docs/02` §3.6; `docs/05` §5.7 | `index.html` sem `footer`/links; tela Chrome; C-E2 não executado | Atribuição GitHub no rodapé não existe; a futura URL exigirá a exceção justificada no teste de segurança. | A) spec vale → correção pendente C-E2; B) app vale → remover RF-18; C) descartar. | A |
| I-03 | a | `docs/01` §4 CS-07, §5 RF-19; `docs/03` §2/A-08; `docs/adr/006` | `index.html` sem manifest; sem service worker/cache; C-E3 não executado | Instalação PWA (manifest, service worker cache-first e cache offline) não foi implementada. | A) spec vale → correção pendente C-E3; B) app vale → remover RF-19/CS-07 e ajustar ADR-006; C) descartar. | A |
| I-04 | b | `docs/02` §4; `docs/03` §6 | `src/app.js` (`STORAGE_WARNING`, `SAVE_WARNING`); toast | O app exibe avisos de armazenamento indisponível/falha de gravação não documentados na tabela de mensagens. | B) app vale → documentar os textos em `docs/02`; C) descartar mensagens extras; D) outro. | B |
| I-06 | c | `docs/02` §6 ("alternativa por teclado fica para o futuro") | `docs/02` §3.3 (setas mobile acessíveis por teclado); `styles.css` (`pointer: fine` oculta setas) | Contrato é ambíguo sobre teclado: setas mobile são acessíveis, mas desktop não tem reordenação por teclado. | A) clarificar o contrato (teclado desktop futuro; setas mobile existem); B) implementar teclado desktop agora; C) outro. | A |
| I-07 | c | `docs/adr/006` ("proposto"; cita seção PWA em `docs/04`); `docs/04` §7 | `docs/01` RF-19; `docs/03` A-08; `docs/06` §10; app sem PWA (I-03) | ADR-006 está "proposto", é omitido em `docs/04` §7 e referencia seção inexistente; documentos tratam a decisão como adotada. | A) marcar Vigente, incluir PWA em `docs/04` e manter RF-19 pendente; B) marcar Obsoleto e retirar RF-19/CS-07; C) outro. | A (se I-03=A) |
| I-14 | d | `docs/prompts/revisao.md`; `docs/05` §8.1 | `docs/01` RF-16/RF-19; `docs/06` §10; plano de `docs/testes/regressao.md` | Prompt de revisão fala em M1/M2, ADRs 001–005, `marco-01/02` e proíbe mobile/PWA; qualidade ainda cita template `marco-NN`. | A) atualizar para o estado final e `docs/testes/regressao.md`; B) manter referências antigas; C) outro. | A |
| I-15 | d/e | `.agents/instrucoes/navegacao-e-referencias.md`; regras compartilhadas | `AGENTS.md` §5–§8 (duplica qualidade/testes, estado, fluxo e Git) | `AGENTS.md` está no formato antigo e duplica regras que hoje têm dono em `.agents/instrucoes/`. | A) compactar com ponteiros, apresentando diff para aprovação; B) manter; C) outro. | A |
| I-16 | d | `PROGRESS.md`; `docs/historico.md` | `.agents/workflows/fechamento.md` Fase 5; regras de estado atuais | `PROGRESS.md` tem D-001–D-024, estado extenso e validações antigas; `docs/historico.md` tem hashes e entradas por etapa. | A) reiniciar `PROGRESS.md` e reescrever o histórico por ciclo, sem hashes; B) manter formato antigo; C) outro. | A |
| I-17 | d/f | `.agents/workflows/fechamento.md` Fase 5; `docs/02` §3/§5 | Ausência de `docs/design/`; pré-checagem visual passou | Não há `docs/design/telas/`, `docs/design/icones/` nem `estilo-base.md`; o contrato não tem imagens de referência. | A) criar `docs/design/telas/` com capturas reais (dados sintéticos), `estilo-base.md`, sem `icones/` até C-E2; B) adiar até C-E2; C) outro. | A |
| I-18 | e | `.agents/instrucoes/git-e-entrega.md`; plano/prompts antigos | `git tag -l` (só `pre-fechamento-01`); branches (sem `ciclo-01`); commits diretos em `main`; `main` 1 commit à frente de `origin/main` | Histórico não tem tags `marco-01/02` nem branch `ciclo-01`; há commit local de preparação do toolkit fora de `origin/main`. | A) aceitar como limitação histórica e manter o commit local para a integração final; B) criar tags/branches retroativas; C) outro. | A |
| I-19 | e | `.agents/instrucoes/git-e-entrega.md` (fluxo de PR ativo) | `gh auth status` autenticado; `.github/CODEOWNERS` ausente; proteção de branch não verificada | O projeto tem remoto GitHub e credencial, mas não há `CODEOWNERS` nem evidência de proteção/checks obrigatórios configurados. | A) registrar pendência e orientar a configuração fora do fechamento; B) configurar agora (altera configuração, fora do escopo); C) outro. | A |
| I-20 | f | `PROGRESS.md` (pendência); `docs/06` §9, §11; `docs/prompts/revisao.md` | Nenhum relatório de revisão independente encontrado | Revisão independente após M2 e após o ciclo não foi executada. | A) registrar como pendência/limitação do próximo ciclo; B) descartar; C) executar em contexto limpo antes de fechar. | A |
| I-21 | f | `README.md` (licença); `PROGRESS.md` (pendência) | Ausência de arquivo `LICENSE` | Licença do repositório continua indefinida. | A) manter pendência registrada; B) definir a licença agora (decisão do usuário); C) outro. | A |

**Contagem:** 21 divergências — 7 Tipo 1 e 14 Tipo 2; por categoria: a) 3, b) 1, c) 8, d) 5, e) 2, f) 2.

## Fase 3 — Decisões

- **Tipo 1 (I-05, I-08, I-09, I-10, I-11, I-12, I-13):** sem veto; resoluções propostas aceitas.
- **Tipo 2 sem comentário:** decisões iguais às recomendações.
- **I-01, I-02, I-03:** opção A (spec vale; RF-17, RF-18 e RF-19 ficam como correções pendentes), com replanejamento do desenvolvimento pelo toolkit no próximo ciclo.
- **I-04:** B — documentar `STORAGE_WARNING` e `SAVE_WARNING` em `docs/02`.
- **I-06:** A — clarificar o contrato: teclado no desktop fica para o futuro; setas mobile existem.
- **I-07:** A — ADR-006 Vigente, incluir PWA em `docs/04` e manter RF-19 pendente.
- **I-14:** A — atualizar `docs/prompts/revisao.md` e `docs/05` §8.1 para o estado final e `docs/testes/regressao.md`.
- **I-15:** A — compactar `AGENTS.md` com ponteiros, apresentando diff para aprovação explícita.
- **I-16:** A — reiniciar `PROGRESS.md` e reescrever `docs/historico.md` por ciclo, sem hashes.
- **I-17:** A — criar `docs/design/telas/` com capturas reais (dados sintéticos), `estilo-base.md`, sem `icones/` até C-E2.
- **I-18:** A — aceitar como limitação histórica, sem reescrever o histórico; manter `main` local para a integração final.
- **I-19:** A — registrar pendência e orientar a configuração de `CODEOWNERS`/proteção fora do fechamento.
- **I-20:** C — descartar a revisão independente após M2/ciclo; o desenvolvimento será replanejado no próximo ciclo.
- **I-21:** A — manter a licença como pendência registrada.
- **Ideias:** `docs/ideias.md` conferido (itens vivos em Futuro, "Descartadas" vazia, sem duplicatas); nenhuma pendência de ideias. O replanejamento do próximo ciclo usará o prompt de evolução do toolkit.

## Fase 4 — Gate

- Destino escolhido: **b** — fechar agora e levar as correções pendentes ao próximo ciclo (`Correções pendentes` no `PROGRESS.md` + bloco de entrada abaixo).
- Correções pendentes: `I-01` (RF-17), `I-02` (RF-18), `I-03` (RF-19/CS-07).
- Ideias "ciclo agora": nenhuma.
- Resíduos/pendências: licença indefinida; `CODEOWNERS`/proteção da branch a configurar; revisão independente descartada; C-E2/C-E3 a replanejar.

### Bloco de entrada para o prompt de evolução

- **O que quero mudar ou adicionar:** correções pendentes RF-17 (logo/ícone no cabeçalho), RF-18 (link "GitHub" no rodapé) e RF-19/CS-07 (PWA instalável com manifest, service worker cache-first e cache offline); replanejar o desenvolvimento das etapas C-E2 e C-E3 com o toolkit.
- **Motivação ou problema que resolve:** origem no fechamento 01, itens I-01, I-02 e I-03; o ciclo terminou com essas correções pendentes e o usuário quer replanejar o desenvolvimento com a skill/workflow do toolkit.
- **Restrições:** app offline sem rede; zero dependências de runtime; CSP sem `unsafe-inline`/`unsafe-eval`; sem `innerHTML` com dados do usuário; dados de teste sintéticos; RF-18 exigirá exceção justificada no teste de segurança; ADR-006 Vigente (PWA nativa, cache-first); mobile e desktop com mesma prioridade.
- **O que não pode quebrar:** os fluxos de `docs/testes/regressao.md`.
- **Prioridade ou ordem desejada:** proposta — replanejar C-E2 e depois C-E3 no próximo ciclo; ordem a confirmar.
- **Itens de `docs/ideias.md` relacionados:** nenhum item vivo diretamente relacionado; RF-17, RF-18 e RF-19 já constam da especificação.
