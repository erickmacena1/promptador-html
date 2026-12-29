# Etapa 06 — C-E2 — Redesign visual, marca e ajustes de interação e atribuição

- **Versão:** 1.0
- **Data:** 2026-12-29
- **Status:** pronto para uso; depende da Fase 8 aprovada e da branch `ciclo-02` publicada.

Esta é a Etapa 06 (C-E2 do ciclo 02). Execute somente esta etapa, em sessão nova. Leia, nesta ordem: `AGENTS.md`, `PROGRESS.md`, as instruções compartilhadas referenciadas no `AGENTS.md`, `docs/06-plano-de-etapas.md` §5.3, `docs/01-especificacao.md` §4–§5 e §7–§8 (RF-04, RF-08, RF-17, RF-18, RF-20; RNF-02, RNF-03, RNF-09; CS-06, CS-09), `docs/02-interfaces.md` (contrato completo, §3–§8), `docs/design/estilo-base.md`, as 12 capturas de `docs/design/telas/` e os SVGs da marca em `docs/design/icones/`. Leia também `docs/03-arquitetura.md` §2 e §8, `docs/04-tecnologias.md`, `docs/05-qualidade-e-testes.md` §5.2, §5.7, §5.8, §6.2–§6.5, §7 e §9, `docs/testes/regressao.md`, e o código atual em `index.html`, `styles.css`, `src/*.js`, `scripts/build.mjs` e `tests/*`.

Consulte só se precisar: demais seções de `docs/01-especificacao.md`, `docs/03-arquitetura.md` e `docs/05-qualidade-e-testes.md`; `README.md`.

## Capacidades necessárias e pré-checagem

- Modelo com capacidade de ver imagens; Chrome DevTools MCP para abrir a página, capturar telas, inspecionar console/rede, alternar tema e emular viewport/pointer (320×640, 1280×800, 1920×1080, zoom 200% → 640×400, `pointer: coarse`/`fine`).
- Execute a pré-checagem de capacidades de `.agents/instrucoes/execucao-e-verificacao.md` antes de qualquer alteração; abra a página, capture uma tela e descreva o que viu.
- Se algo falhar, não prossiga; mostre o erro e pare.

## Objetivo

Aplicar a nova identidade visual "folha de prova" em todas as telas, estados, tamanhos e temas (RF-20), integrar a marca "Sinal de prova" como SVG inline no cabeçalho (RF-17), adicionar o link "GitHub" estático sem rodapé (RF-18), implementar a remoção por pressão contínua de 600 ms no ponteiro com confirmação nativa por teclado/tecnologia assistiva (RF-04) e converter hífen em `_` no slug (RF-08).

## Requisitos cobertos

- RF-04 — remoção por pressão contínua no ponteiro e confirmação nativa por teclado/tecnologia assistiva.
- RF-08 — hífen `-` vira `_` na tag (`Pós-venda` → `pos_venda`, `A-B` → `a_b`).
- RF-17 — parte da etapa: marca "Sinal de prova" inline no cabeçalho e na tarja do menu, nas variantes claro/escuro.
- RF-18 — link de texto "GitHub" em nova aba, sem rodapé, no cabeçalho (desktop) ou no menu (mobile).
- RF-20 — redesign visual completo com os textos e mensagens aprovados.
- RNF-02, RNF-03, RNF-09; CS-06, CS-09.

## Escopo

- Implementar o layout, tokens, componentes, pontos de quebra, foco, contraste e movimento descritos em `docs/02-interfaces.md` §3–§6 e `docs/design/estilo-base.md`: cabeçalho desktop/mobile, menu "Mais opções" (tarja, itens, teclado, foco, clique fora, Esc), barra de adição, cartões, estado vazio, avisos/toast e estados de erro/cópia/corrupção/armazenamento.
- Integrar a marca inline conforme `docs/02-interfaces.md` §5 e §8.3, trocando a variante claro/escuro com o tema; usar os SVGs aprovados de `docs/design/icones/` (a marca final substitui o placeholder das capturas sem alterar layout, tamanhos ou contornos).
- Adicionar o link "GitHub" exatamente como em `docs/02-interfaces.md` §3.1, §3.2 e §3.8 (URL aprovada, rótulo "GitHub", `target="_blank"`, `rel="noopener noreferrer"`, sem rodapé). Respeite a exceção estreita de `docs/05-qualidade-e-testes.md` §5.7: a URL aprovada pode aparecer uma única vez em `index.html`; no mobile o mesmo link deve ocupar o item do menu sem duplicar a URL no HTML.
- Implementar a remoção por pressão contínua conforme `docs/02-interfaces.md` §3.6: 600 ms, anel de progresso de 2 px em Ferrugem, cancelamento ao soltar antes/mover mais de 8 px/rolar/`pointercancel`, remoção imediata sem diálogo e sem desfazer; teclado e tecnologia assistiva mantêm a confirmação nativa com a mensagem exata `Remover a sessão "{título}"? Esta ação não pode ser desfeita.`; descrição/título "Segure para remover".
- Adotar os textos novos aprovados em `docs/02-interfaces.md` §4: "Alternar para tema escuro"/"Alternar para tema claro" (substitui "Ativar tema..."), "Mais opções" e "Segure para remover"; preservar as demais mensagens exatas.
- Ajustar `src/domain.js` e demais pontos necessários para hífen → `_` (RF-08), incluindo os casos aprovados em `docs/05-qualidade-e-testes.md` §5.2.
- Atualizar os testes conforme as mudanças aprovadas em `docs/05-qualidade-e-testes.md` §5.8: `tests/domain.test.js` (hífen), `tests/build.test.js` (nova marcação, textos, link "GitHub" e rótulos), `tests/security.test.js` (exceção estreita da URL do GitHub, verificando uso único e demais URLs proibidas); manter `tests/persistence.test.js` e os demais casos existentes. Ajustar `scripts/build.mjs`/`tests/build.test.js` apenas no necessário para o novo HTML/CSS/JS continuar embutido e com CSP válida.
- Atualizar `docs/testes/regressao.md` para o novo layout, a remoção por pressão contínua, o slug com hífen e os rótulos; atualizar `README.md` onde o comportamento mudou; atualizar `PROGRESS.md` e `docs/historico.md` ao concluir.

## Fora de escopo

- PWA, manifest, service worker, cache offline, registro do service worker, favicon/ícones do manifest e botão/linha "Instalar app" (RF-19 e conclusão de RF-17 ficam para C-E3). As capturas mostram "Instalar app" porque documentam o estado final; nesta etapa ele fica ausente/oculto sem reservar espaço, e a régua do menu permanece separando o tema do "GitHub".
- Mudanças de domínio, persistência, formato da chave `promptador-html:state:v1`, fluxos de cópia, reordenação ou funcionalidades fora do escopo aprovado.
- Dependências novas, bibliotecas de UI/ícones ou alterações de CI/ruleset.

## Compatibilidade (evolução)

- Preservar RF-01 a RF-16, RNF-01 a RNF-09 e CS-01 a CS-08, exceto os ajustes aprovados de RF-04, RF-08 e RNF-09; dados salvos, formato v1 e chave do `localStorage` intactos.
- `index.html` de desenvolvimento e artefatos do build devem continuar abrindo por `file://` e no Pages sem requisições externas, sem violações de CSP e sem `unsafe-inline`/`unsafe-eval`.
- O link "GitHub" é o único URL externo permitido; qualquer outro `http(s)://` continua proibido no código e nos artefatos.

## Critérios de aceite e definição de pronto

- Todas as telas/estados/tamanhos/temas de `docs/02-interfaces.md` §3–§5 implementados e comparados às 12 capturas de `docs/design/telas/` (a marca final no lugar do placeholder; estados derivados de §8.1 conferidos).
- Marca inline nas variantes claro/escuro; link "GitHub" conforme contrato, sem rodapé; menu "Mais opções" operável por teclado (↑/↓/Home/End/Enter/Espaço/Esc), foco inicial e devolução ao gatilho, clique fora fecha.
- Remoção por pressão contínua de 600 ms com anel, cancelamentos e confirmação nativa em teclado/tecnologia assistiva conforme §3.6; "Pós-venda" → `pos_venda` e "A-B" → `a_b`.
- Textos e mensagens exatos; 320 px sem scroll horizontal; foco visível e contraste AA nos dois temas; `prefers-reduced-motion` respeitado; nenhuma rolagem horizontal em 1920×1080 nem no zoom 200%.
- `npm run ci` verde (lint, formatação, testes e build); testes de domínio, build e segurança atualizados conforme `docs/05-qualidade-e-testes.md` §5.8, sem enfraquecer gates.
- Verificação visual feita com Chrome DevTools MCP, comparando com as capturas e registrando o que foi verificado; console sem erros/violações de CSP e rede sem requisições externas.
- `PROGRESS.md` atualizado (máx. 60 linhas, sem hashes), `docs/historico.md` com a entrada da etapa, `docs/testes/regressao.md` e `README.md` ajustados.
- Definição de pronto conforme `AGENTS.md` e `.agents/instrucoes/qualidade-testes-e-seguranca.md`.

## Método

Apresente um plano curto e aguarde meu OK. Escreva/ajuste testes e implemente em commits pequenos por substetapa (domínio, marcação/estilos, interação, testes/documentação), com o gate rápido verde em cada commit; rode o gate completo e a verificação visual ao final. Siga `.agents/instrucoes/execucao-e-verificacao.md`.

## Regras

- Não saia do escopo; pergunte em caso de dúvida.
- Gates, proibições, política de Git e relatório seguem as instruções compartilhadas em `.agents/instrucoes/` referenciadas pelo `AGENTS.md`.
- Nunca use `innerHTML`, `outerHTML`, `insertAdjacentHTML` ou `document.write` com dados do usuário; conteúdo do usuário sempre por `textContent`/`value`; sem atributos de evento inline nem `style=""` inline; sem rede externa.
- Não implemente os itens de C-E3; não altere `manifest`/service worker nesta etapa porque eles ainda não existem.
- Use dados sintéticos em testes, capturas e relatórios.

## Git e entrega

- **Branch:** `etapa-06`, criada a partir de `ciclo-02` (não use a branch `ciclo-02` diretamente); fluxo de PR ativo com PR para `ciclo-02`.
- Siga `.agents/instrucoes/git-e-entrega.md` e o `AGENTS.md`: commits convencionais citando IDs, PR, check obrigatório **Qualidade** verde e integração com squash; remova a branch `etapa-06` (local e remota) após o merge. Não faça push direto nas branches protegidas nem integre a `ciclo-02` em `main`.
- Se for a última etapa do ciclo (não é o caso; C-E3 é o marco M3), apenas informe; após C-E3 aprovada, o próximo passo é a skill `fechamento` em sessão nova.

## Entrega

- Atualize `PROGRESS.md` (estado atual, ponteiros e tamanho em linhas) e `docs/historico.md`.
- Entregue o relatório curto definido em `.agents/instrucoes/agentes-e-relatorios.md` (o que foi feito, status dos gates, verificação visual feita ou não feita e o motivo, decisões que pedem minha aprovação, número/link do PR e checks, hash do commit, pendências; sem listar arquivos).
