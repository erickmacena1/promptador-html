# Etapa NN — [título]

> Modelo para `docs/prompts/etapa-NN.md`, gerado pelo planejador. Contém só o que é específico da etapa e aponta para documentos, seções e imagens relevantes, sem copiá-los. As regras comuns ficam nas instruções compartilhadas em `.agents/instrucoes/`, referenciadas pelo `AGENTS.md`; não as repita neste prompt.

Esta é a Etapa NN. Execute somente esta etapa, em sessão nova. Leia, nesta ordem: `AGENTS.md`, `PROGRESS.md`, as instruções compartilhadas referenciadas no `AGENTS.md`, [seções/documentos/código da etapa] e [imagens de design relevantes, se houver]. Consulte só se precisar: [demais documentos].

## Capacidades necessárias e pré-checagem

- [Capacidades necessárias para executar e verificar a etapa.]
- Execute a pré-checagem de capacidades de `.agents/instrucoes/execucao-e-verificacao.md` antes de qualquer alteração.

## Objetivo

[Objetivo da etapa.]

## Requisitos cobertos

- [IDs e textos curtos.]

## Escopo

- [O que deve ser feito.]

## Fora de escopo

- [O que não deve ser feito.]

## Compatibilidade (somente evolução, se aplicável)

- [O que existe e precisa continuar funcionando; migração de dados, se houver.]

## Critérios de aceite e definição de pronto

- [Critérios testáveis.]
- [Definição de pronto conforme `AGENTS.md` e as instruções compartilhadas.]

## Método

Apresente um plano curto e aguarde meu OK. Escreva testes, implemente em commits pequenos, rode os quality gates e a verificação visual quando houver interface. Siga `.agents/instrucoes/execucao-e-verificacao.md`.

## Regras

- Não saia do escopo; pergunte em caso de dúvida.
- Gates, proibições, política de Git e relatório seguem as instruções compartilhadas em `.agents/instrucoes/` referenciadas pelo `AGENTS.md`.
- [Regras específicas da etapa, se houver.]

## Git e entrega

- **Branch:** `etapa-NN` conforme o fluxo.
- Siga `.agents/instrucoes/git-e-entrega.md` e o `AGENTS.md` para branch, PR, checks obrigatórios, integração, tags e issues; se eu indicar uma issue, leia-a e referencie-a em commits/PR/relatório (`Closes #N` ou `Refs #N`).
- Se for marco: confira e atualize `docs/testes/marco-NN.md` (sem remover verificações, registrando o commit a testar), informe no relatório o que mudou e pare para minha validação; o PR pode ficar verde, mas a integração aguarda meu "aprovado".
- Se for a última etapa/marco do ciclo: informe que o desenvolvimento terminou e que o próximo passo é invocar a skill `fechamento` em sessão nova.

## Entrega

- Atualize `PROGRESS.md` e `docs/historico.md`.
- Entregue o relatório curto definido em `.agents/instrucoes/agentes-e-relatorios.md` (o que foi feito, status dos gates, verificação visual feita ou não feita e o motivo, decisões que pedem minha aprovação, hash do commit, pendências; sem listar arquivos).
