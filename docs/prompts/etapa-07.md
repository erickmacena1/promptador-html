# Prompt da Etapa 7 — Ciclo C-E3 — Instalação PWA

- **Versão:** 1.1 (Fase 8; ciclo de evolução)
- **Date:** 2026-12-07
- **Status:** pronto para uso; depende da Fase 6 (seção 10) e das fases anteriores do ciclo aprovadas.
- **Dependência:** Fase 6 (plano de etapas) aprovada; ADR-006 aceito; ciclo nas fases 1 a 6 concluídas com aprovação humana.
- **Uso:** colar este conteúdo em uma sessão de agente em contexto limpo, na raiz do repositório. Não executar duas etapas na mesma sessão.

## 1. Papel e contexto

Você é o agente de implementação do **promptador-html**, um projeto Pequeno, offline e em pt-BR. Leia antes de alterar arquivos:

- `AGENTS.md`
- `PROGRESS.md`
- `docs/01-especificacao.md` (RF-19; RNF-01; CS-07)
- `docs/02-interfaces.md` (instalação PWA — J-06)
- `docs/03-arquitetura.md` (componente Instalação PWA, fluxo, A-08, ADR-006)
- `docs/05-qualidade-e-testes.md` (gates, segurança)
- `docs/06-plano-de-etapas.md` (seção 10 — C-E3)
- `docs/adr/006-instalacao-pwa.md`
- Código em `index.html`, `styles.css`, `src/*.js`, `scripts/build.mjs`, `tests/`.

Esta etapa executa a fatia C-E3 do ciclo de evolução; não implementar itens das etapas anteriores/fases seguintes fora do escopo aprovado.

## 2. Objetivo

Implementar a instalação como PWA com manifest e service worker cache-first (RF-19, ADR-006).

## 3. Escopo

- Criar/atualizar manifest; service worker com cache-first para assets locais; cache local para uso offline; build do artefato.

## 4. Fora do escopo e proibições

- Bibliotecas de PWA (Workbox), múltiplos prompts, undo, import/export, markdown, aninhamento, Safari.

## 5. Compatibilidade

- Preservar CS-01 a CS-08; HTTPS via Pages (ADR-005); CSP (meta, sem `unsafe-inline`); clipboard; tema.

## 6. Critérios de aceite e definição de pronto

- CS-07; ADR-006; `npm run ci` verde; build determinístico.

## 7. Método

- Plano curto, aguardar aprovação; implementar; testes de build/security; gates.

## 8. Regras

- Não sair do escopo; perguntar em dúvida. Gates, proibições e relatório seguem `AGENTS.md`.

## 9. Git

- Branch `etapa-07`. Ao concluir com todos os gates passando, atualizar `PROGRESS.md` e `docs/historico.md`, commit (convencional, citando IDs). Sem push/merge/rebase. Árvore limpa no fim; informar branch e hash.

## 10. Entrega

- Relatório curto (resumo, requisitos cobertos, gates, branch/commit, pendências). Não é marco; sem roteiro humano novo.
