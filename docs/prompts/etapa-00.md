# Prompt da Etapa 0 — Preparação do projeto (Fase 7)

- **Versão:** 1.2 (Fase 8; regras de estado atualizadas em 2026-12-07)
- **Data:** 2026-12-06
- **Status:** histórico — etapa já executada e aprovada em 2026-12-06
- **Uso:** registro do que foi feito. **Não execute este prompt novamente** sem autorização
  explícita; o repositório já está preparado.
- **Nota de Git:** a política das etapas 1–4 (branch `etapa-NN`, commits locais, sem
  push/merge/rebase) não se aplica retroativamente a esta etapa histórica. Não reescreva os
  commits existentes.

## 1. Papel e contexto

Você é o agente de implementação do **promptador-html**, um projeto Pequeno de uma página HTML
estática, offline, em pt-BR. A Fase 7 (Etapa 0) deixou o repositório pronto para receber o app,
com tooling, build, CI, hooks e publicação. Este prompt existe para auditoria e reconstrução
eventual; a execução normal começa na Etapa 1.

Leia antes de qualquer ação:

- `AGENTS.md`
- `PROGRESS.md`
- `docs/04-tecnologias.md`
- `docs/05-qualidade-e-testes.md`
- `docs/06-plano-de-etapas.md`

## 2. Objetivo

Deixar o repositório com todos os gates funcionando e um shell mínimo, sem implementar nenhum
requisito funcional.

## 3. Escopo

- `git init`, `.gitignore`, estrutura de pastas e configuração.
- `package.json`, `package-lock.json`, ESLint, Prettier e `.prettierignore`.
- `scripts/build.mjs` funcional: inlining de CSS/JS, CSP por hashes SHA-256 e geração de
  `dist/index.html` e `dist/promptador.html` idênticos.
- `scripts/install-hooks.mjs` e `.githooks/pre-commit` executando `npm run ci`.
- `index.html` e `styles.css` mínimos: cabeçalho, estado vazio e botão de copiar desabilitado.
- `src/domain.js`, `src/persistence.js` e `src/app.js` como esqueletos UMD-lite exportáveis.
- Teste de fumaça do build e do shell em `tests/build.test.js`.
- GitHub Actions com qualidade (lint, formatação, testes, build, audit e gitleaks) e deploy do
  `dist/` no Pages após push em `main`; Dependabot semanal.
- `AGENTS.md`, `README.md` e `PROGRESS.md`.
- Instalação do hook local.

## 4. Fora do escopo

- Qualquer RF do produto, layout final, persistência real, tema aplicado ou drag-and-drop.
- Dependências de runtime.
- Alterações em documentos aprovados que mudem requisitos.
- Commit ou push sem pedido explícito do usuário.

## 5. Critérios de aceite

- `npm ci`, `npm run ci` e `npm run build` passam.
- `dist/index.html` e `dist/promptador.html` são gerados, idênticos e abrem via `file://`
  mostrando o shell.
- O artefato não tem recursos externos; a CSP é válida, usa hashes SHA-256 e não contém
  `unsafe-inline` nem `unsafe-eval`.
- Workflows, Dependabot, gitleaks e auditoria configurados.
- Hook instalado e funcionando.
- Nenhuma dependência de runtime; devDependencies aprovadas.
- `AGENTS.md` contém comandos, invariantes e proibições.

## 6. Comandos e validação

```sh
npm ci
npm run ci
npm audit --audit-level=high
npm run build
```

Validar também o artefato via `file://` e, quando o repositório remoto existir, o workflow e o
primeiro deploy do Pages. O CI é a fonte de verdade.

## 7. Relatório e parada

Ao final, substituir o estado em `PROGRESS.md` (apenas estado atual e ponteiros, sem hashes, IDs
de CI, contagem de testes, lista de arquivos ou detalhes de implementação) e acrescentar a entrada
curta em `docs/historico.md` (2 a 4 linhas: entrega, commit e data). Apresentar o relatório curto
e **parar para aprovação**; não iniciar a Etapa 1 sem "aprovado".
