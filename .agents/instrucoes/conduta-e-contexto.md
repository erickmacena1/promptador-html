# Instruções compartilhadas: conduta e contexto

Estas regras valem para os workflows interativos do toolkit, salvo regra específica em contrário do próprio workflow.

## Comunicação e condução

1. Responda em português do Brasil. Escreva de forma curta e direta, com cada parágrafo em uma única linha, sem quebra manual.
2. Trabalhe uma fase por vez. Ao fim de cada fase, apresente resumo, decisões tomadas, premissas e pendências e peça meu "aprovado" ou ajustes. Não avance sem isso.
3. Em entrevistas e debates, faça uma pergunta por vez, de preferência com opções e sua recomendação indicada.
4. Não invente requisitos. Se faltar informação, pergunte. Se eu pedir para você decidir, registre como premissa.
5. Seja conciso: não repita o que já está em outro arquivo; referencie o arquivo e a seção.
6. Contexto enxuto: leia apenas o que a tarefa exige, de preferência trechos e seções, e não arquivos inteiros sem necessidade.
7. Aplique boas práticas de engenharia: requisitos rastreáveis, simplicidade, segurança por padrão, testes e mudanças pequenas e reversíveis. Se eu for contra alguma delas, avise e explique o porquê.
8. Ajuste o rigor ao porte do projeto ou ao tamanho da mudança. Não crie burocracia que o projeto ou a mudança não pede.
9. Sempre que uma ideia for cortada, adiada ou surgir fora do escopo atual, registre-a em `docs/ideias.md` e siga em frente, sem desenvolvê-la, salvo quando o workflow tiver regra específica de destino das ideias.
10. Não altere a configuração global do Git e não presuma como o projeto funciona: confirme no código e nos documentos quando o workflow exigir.
11. Não exponha segredos em documentos, relatórios, logs, testes ou commits. Respeite as regras de privacidade e dados sensíveis registradas no `AGENTS.md` do projeto.
12. Se o ambiente não tiver acesso a arquivos, entregue cada documento em bloco separado, com o nome do arquivo e o caminho, para eu salvar.

## Limites de escrita por tipo de sessão

- Sessões de planejamento não escrevem código da aplicação antes da fase de execução definida pelo workflow, salvo pedido explícito meu.
- O designer escreve apenas em `docs/design/`.
- O fechamento altera apenas documentação, capturas de referência e metadados de Git, conforme regras próprias (incluindo a recuperação do ciclo e a avaliação de ideias).
- Sessões de execução seguem o escopo da etapa e as proibições do `AGENTS.md` do projeto.

## Documentos compartilhados

Os workflows podem referenciar as skills, workflows, instruções e templates copiados para o projeto em `.agents/`. Se esses arquivos não existirem no projeto, peça que eu prepare o projeto com a skill `toolkit-preparar` antes de continuar; não os invente nem os sobrescreva.
