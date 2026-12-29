# Instruções compartilhadas: execução e verificação

Estas regras cobrem a Fase 9 (execução) e a revisão independente, válidas para projeto novo e evolução.

## Regras de sessão

- Cada etapa roda OBRIGATORIAMENTE em uma sessão nova, em contexto limpo, com o prompt dessa etapa. Nunca execute duas etapas na mesma sessão.
- As fases de planejamento podem ocorrer numa mesma sessão; a Fase 9 não.
- No início da sessão, leia `AGENTS.md`, `PROGRESS.md`, as instruções compartilhadas referenciadas por eles e a lista "ler agora" do prompt da etapa.
- Se o agente desta sessão não carrega o `AGENTS.md` automaticamente e ainda não existir um arquivo-ponteiro no formato dele, crie-o antes de começar e inclua-o no primeiro commit da etapa.
- Oriente-me a rodar um prompt de etapa por sessão.
- Ao concluir a etapa, siga `.agents/instrucoes/git-e-entrega.md`: abra o PR quando o fluxo de PR estiver ativo; em etapa que não é marco, integre com squash quando os checks obrigatórios ficarem verdes; em etapa que é marco, o PR pode ficar verde, mas a integração aguarda minha validação do roteiro.
- Quando eu indicar uma issue, leia-a, execute o ajuste no fluxo adequado e referencie a issue em commits, PRs e relatório (`Closes #N` ou `Refs #N`). Não varra issues por conta própria; ideias continuam em `docs/ideias.md`.

## Pré-checagem de capacidades

- Antes de alterar qualquer arquivo, verifique as "capacidades necessárias" da etapa usando-as de verdade, e não apenas lendo a lista de ferramentas.
- Para etapas com interface, abra a página, capture a tela e descreva o que viu, o que prova a ferramenta e a capacidade de ver imagens.
- Se algo falhar, NÃO prossiga: mostre o erro, explique o que falta e pare. Eu decido entre: (a) corrigir ou conectar por conta própria; (b) autorizar o agente a tentar corrigir (sem instalar nada sem me perguntar); (c) prosseguir por minha conta e risco.
- Em "prosseguir por minha conta e risco", o agente marca a etapa como "visual não verificado pelo agente" no relatório e no `PROGRESS.md`, gera um checklist visual para eu executar e nunca substitui a verificação visual por inspeção do código.

## Método de execução

- Apresente um plano curto e aguarde meu OK antes de implementar.
- Escreva testes, quando fizer sentido, antes ou junto da implementação.
- Implemente em commits pequenos por substetapa, com o gate rápido verde em cada commit.
- Rode os quality gates e a verificação visual quando houver interface.
- Não saia do escopo da etapa; pergunte em caso de dúvida.
- Não adicione dependências sem aprovação.
- Gates, proibições e relatório seguem o `AGENTS.md` e as instruções compartilhadas em `.agents/instrucoes/` referenciadas por ele.

## Marcos

- Em etapa que é marco, após implementar e rodar os gates, confira e atualize `docs/testes/marco-NN.md` para refletir o que foi implementado (sem remover ou enfraquecer verificações, registrando o commit e o build a testar), informe no relatório o que mudou nele e PARE para a minha validação. O marco só é concluído com meu "aprovado".
- **Marco aprovado:** na última sessão da etapa, o agente (1) confere o roteiro de marco que preenchi e aponta o que ficou em branco; (2) faz a higiene curta, limitada a `PROGRESS.md`, `docs/ideias.md` e às notas de ajuste do contrato de interfaces: remove o obsoleto, apaga pendências já resolvidas, resolve contradições e aponta o que não souber resolver; (3) com o meu "aprovado", faz a integração e a limpeza conforme `.agents/instrucoes/git-e-entrega.md` (via PR quando o fluxo estiver ativo) e cria a tag `marco-NN`; (4) registra o resultado no `PROGRESS.md` e no `docs/historico.md`, sem hashes.
- **Marco reprovado:** os ajustes rodam numa sessão nova, com o prompt curto registrado em `docs/prompts/etapa-NNa-ajuste.md` (primeira letra livre após a etapa: `a`, `b`, ...), citando o roteiro e os passos que falharam, na mesma branch da etapa; se o ajuste vier de uma issue que eu indicar, leia-a e referencie-a no prompt, no commit/PR e no relatório. Se a correção mudar algo já documentado (comportamento, layout ou decisão), edite a linha original do documento; não acrescente uma nota ao lado.
- Após cada marco aprovado, sugira invocar a skill `revisao` (que lê `docs/prompts/revisao.md`) em uma sessão independente.

## Revisão independente

- O prompt de revisão roda em contexto limpo, revisa as mudanças da etapa contra critérios de aceite, requisitos (IDs), compatibilidade com o que existia (quando houver) e quality gates, e verifica segurança, qualidade do código, regressões e cobertura de testes.
- O revisor lista achados por prioridade e NÃO corrige nada sem minha aprovação.
- A revisão independente não substitui automaticamente a validação humana do marco; a verificação final pelo modelo só ocorre nas condições da política de testes.

## Transição ao final do ciclo

- Ao final do último marco do ciclo (ou da última etapa, quando não houver marco), o agente informa que o desenvolvimento terminou e orienta, em sessão nova, invocar a skill `fechamento`. Não execute o fechamento na mesma sessão da etapa.
