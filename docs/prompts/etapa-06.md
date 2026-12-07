# Prompt da Etapa 6 — Ciclo C-E2 — Logo/ícone e atribuição

- **Versão:** 1.1 (Fase 8; ciclo de evolução)
- **Data:** 2026-12-07
- **Status:** pronto para uso; depende da Fase 6 (seção 10) e das fases anteriores do ciclo aprovadas.
- **Dependência:** Fase 6 (plano de etapas) aprovada; ciclo nas fases 1 a 6 concluídas com aprovação humana.
- **Uso:** colar este conteúdo em uma sessão de agente em contexto limpo, na raiz do repositório. Não executar duas etapas na mesma sessão.

## 1. Papel e contexto

Você é o agente de implementação do **promptador-html**, um projeto Pequeno, offline e em pt-BR. Leia antes de alterar arquivos:

- `AGENTS.md`
- `PROGRESS.md`
- `docs/01-especificacao.md` (RF-17, RF-18; CS-08)
- `docs/02-interfaces.md` (cabeçalho, rodapé, identidade visual)
- `docs/03-arquitetura.md` (componentes)
- `docs/05-qualidade-e-testes.md` (gates, segurança incl. exceção justificada de URL externa para RF-18)
- `docs/06-plano-de-etapas.md` (seção 10 — C-E2)
- Código em `index.html`, `styles.css`, `src/*.js`, `tests/`.

Esta etapa executa a fatia C-E2 do ciclo de evolução; não implementar itens das fases seguintes.

## 2. Objetivo

Integrar logo/ícone (RF-17) e atribuição com link no rodapé (RF-18).

## 3. Escopo

### 3.1 Logo/ícone (RF-17)

- Fornecer o prompt de geração de ícone e integrar o resultado como SVG inline no cabeçalho (padrão existente).
- A geração em ferramenta de IA é responsabilidade do usuário; o agente apenas define o prompt e a integração.

### 3.2 Atribuição (RF-18)

- Rodapé com link de texto "GitHub" para o repositório do usuário, conteúdo estático, sem dados do usuário.

## 4. Fora do escopo e proibições

- Geração do ícone em si, responsividade, reordenação por setas, PWA, múltiplos prompts, undo, import/export.

## 5. Compatibilidade

- Preservar CS-01 a CS-08; segurança com exceção justificada para o link de atribuição.

## 6. Critérios de aceite e definição de pronto

- CS-08; `npm run ci` verde com a exceção justificada no teste de segurança.

## 7. Método

- Plano curto, aguardar aprovação; ajustar `tests/security.test.js` com justificativa; implementar; gates.

## 8. Regras

- Não sair do escopo; perguntar em dúvida. Gates, proibições e relatório seguem `AGENTS.md`.

## 9. Git

- Branch `etapa-06`. Ao concluir com todos os gates passando, atualizar `PROGRESS.md` e `docs/historico.md`, commit (convencional, citando IDs). Sem push/merge/rebase. Árvore limpa no fim; informar branch e hash.

## 10. Entrega

- Relatório curto (resumo, requisitos cobertos, gates, branch/commit, pendências). Não é marco; sem roteiro humano novo.
