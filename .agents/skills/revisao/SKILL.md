---
name: revisao
description: Conduz a revisão independente de uma etapa ou marco a partir de docs/prompts/revisao.md, em sessão separada, sem revisar a própria execução.
disable-model-invocation: true
---

# Skill: revisao

Esta skill deve ser usada em uma sessão nova e independente, separada da sessão de execução revisada. Se você estiver na mesma sessão que executou a etapa, avise e não prossiga.

Leia e siga integralmente `docs/prompts/revisao.md`, usando `AGENTS.md`, `PROGRESS.md` e as instruções referenciadas em `.agents/instrucoes/`. Se o arquivo não existir, informe o caminho ausente e pare.

Registre os achados e o veredito conforme o prompt de revisão; não corrija o código durante a revisão nem reescreva ou resuma o prompt.
