# Prompt da Etapa 5 — Ciclo C-E1 — Responsividade mobile e reordenação por setas

- **Versão:** 1.1 (Fase 8; ciclo de evolução)
- **Data:** 2026-12-07
- **Status:** pronto para uso; depende da Fase 6 (seção 10) e das fases anteriores do ciclo aprovadas.
- **Dependência:** Fase 6 (plano de etapas) aprovada; ciclo nas fases 1 a 6 concluídas com aprovação humana.
- **Uso:** colar este conteúdo em uma sessão de agente em contexto limpo, na raiz do repositório. Não executar duas etapas na mesma sessão.

## 1. Papel e contexto

Você é o agente de implementação do **promptador-html**, um projeto Pequeno, offline e em pt-BR. Leia antes de alterar arquivos:

- `AGENTS.md`
- `PROGRESS.md`
- `docs/01-especificacao.md` (RF-05, RF-16, RNF-02, RNF-09; CS-06, CS-08)
- `docs/02-interfaces.md` (layout, cartão, reordenação, responsividade)
- `docs/03-arquitetura.md` (reordenação, fluxos, persistência)
- `docs/05-qualidade-e-testes.md` (gates, segurança, roteiro por marco)
- `docs/06-plano-de-etapas.md` (seção 10 — C-E1)
- Código em `index.html`, `styles.css`, `src/*.js`, `tests/`.

Esta etapa executa a fatia C-E1 do ciclo de evolução; não implementar itens das fases seguintes.

## 2. Objetivo

Implementar a responsividade mobile (prioridade máxima) e a reordenação por setas como alternativa no mobile.

## 3. Escopo

### 3.1 Responsividade mobile

- Layout compatível com viewport mínima de ~320 px; sem scroll horizontal; controles utilizáveis; mobile e desktop com mesma prioridade.
- Ajustar CSS/estrutura existentes sem redesenho de escopo.

### 3.2 Reordenação por setas

- Adicionar botões ↑/↓ nos cartões como alternativa ao arrastar (mouse); persistir a nova ordem (RF-05 alterado).

## 4. Fora do escopo e proibições

- Arrastar por toque, PWA, logo/ícone, atribuição, Safari, múltiplos prompts, undo, import/export, markdown, aninhamento.

## 5. Compatibilidade

- Preservar CS-01 a CS-05, persistência (`localStorage` chave `promptador-html:state:v1`), clipboard, tema e build CSP.

## 6. Critérios de aceite e definição de pronto

- CS-06 e CS-08 atendidos; `npm run ci` verde; sem mudança de requisitos fora do delta aprovado.

## 7. Método

- Plano curto, aguardar aprovação; escrever/ajustar testes necessários; implementar em commits pequenos; rodar gates e suíte completa.

## 8. Regras

- Não sair do escopo; perguntar em dúvida. Gates, proibições e relatório seguem `AGENTS.md`.

## 9. Git

- Branch `etapa-05`. Ao concluir com todos os gates passando, atualizar `PROGRESS.md` e `docs/historico.md`, commit (convencional, citando IDs). Sem push/merge/rebase. Árvore limpa no fim; informar branch e hash.

## 10. Entrega

- Relatório curto (resumo, requisitos cobertos, gates, branch/commit, pendências). Não é marco; sem roteiro humano novo.
