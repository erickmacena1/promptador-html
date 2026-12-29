# Prompt de revisão

> Modelo para `docs/prompts/revisao.md`, gerado/atualizado pelo planejador no projeto. Execute em contexto limpo, em sessão independente.

## Objetivo

Revisar as mudanças da etapa [NN] contra os critérios de aceite, os requisitos (IDs), [a compatibilidade com o que existia e] os quality gates.

## Escopo da revisão

- Ler `AGENTS.md`, `PROGRESS.md`, as instruções compartilhadas referenciadas no `AGENTS.md`, o prompt da etapa [NN], os documentos e seções relevantes e as mudanças no Git.
- Verificar:
  - aderência aos critérios de aceite e requisitos (IDs);
  - [compatibilidade com o que existia e regressões, no caso de evolução;]
  - segurança;
  - qualidade do código;
  - cobertura de testes;
  - gates, checks obrigatórios do PR (quando houver fluxo de PR) e verificação visual (quando houver interface).

## Regras

- Liste os achados por prioridade.
- NÃO corrija nada sem minha aprovação.
- Não invente requisitos nem altere o escopo.
- Responda em português do Brasil, de forma curta e direta.
- Informe o que foi efetivamente verificado e o que não foi.
