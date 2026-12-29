---
name: executar-etapa
description: Executa em sessão nova o prompt de uma etapa ou de um ajuste já gerado em docs/prompts/, seguindo as instruções locais do projeto.
disable-model-invocation: true
---

# Skill: executar-etapa

Esta skill deve ser usada em uma sessão nova, separada do planejamento e das etapas anteriores. Se você estiver na mesma sessão que planejou ou executou a etapa anterior, avise e não prossiga.

Receba como argumento o número da etapa, com dois dígitos, ou o número com sufixo de ajuste:

- `NN` (exemplo: `06`) corresponde a `docs/prompts/etapa-NN.md`;
- `NNa` (exemplo: `06a`) corresponde a `docs/prompts/etapa-NNa-ajuste.md`.

Se o argumento não for informado, leia `PROGRESS.md` para identificar a etapa atual ou o próximo passo; se houver mais de uma possibilidade ou ambiguidade, pergunte antes de prosseguir.

Leia o arquivo de prompt correspondente e execute-o integralmente, seguindo também `AGENTS.md`, `PROGRESS.md` e as instruções referenciadas pelo prompt em `.agents/instrucoes/`. Não reescreva nem resuma o prompt; se o arquivo não existir, informe o caminho ausente e pare.
