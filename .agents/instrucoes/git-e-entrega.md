# Instruções compartilhadas: Git e entrega

Estas regras cobrem branches, commits, tags, PRs, checks obrigatórios, proteção no GitHub e integração nos fluxos de projeto novo e evolução.

## Regras gerais

- Nunca altere a configuração global do Git. Se faltar nome e e-mail de commit, pergunte.
- Use commits pequenos e convencionais, por substetapa (contrato/schema, módulo, UI, testes, docs).
- O título do commit deve descrever o que foi modificado, sem referências ao contexto da conversa, do plano ou da tarefa interna; o corpo deve trazer bullets curtas com os ajustes principais.
- Durante fases de planejamento e durante a execução, não faça push, merge ou rebase fora do que estas regras definem; a integração em `main` ocorre somente nos pontos autorizados.
- Nunca use `--no-verify` para ignorar hooks nem remova ou enfraqueça gates para fazer passar.
- A entrega de uma etapa inclui o relatório curto definido em `agentes-e-relatorios.md` e a atualização de `PROGRESS.md` e `docs/historico.md`.

## Revisão e commits

- Antes de me pedir aprovação em qualquer fase ou entrega, commite na branch atual os arquivos gerados ou alterados como rascunho (por exemplo, `docs: rascunho da fase N`), sem push.
- Ajustes pedidos depois da revisão geram novo commit (por exemplo, `docs: ajustes da fase N`), sem `--amend`, mantendo o histórico da revisão.
- A validação só é registrada na tabela do `PROGRESS.md` depois do meu "aprovado"; o commit de rascunho não conta como validação.
- Vale para os fluxos `projeto-novo`, `evolucao`, `designer` e `fechamento`.

## PRs, checks obrigatórios e proteção no GitHub

- **Fluxo de PR ativo:** existe quando o projeto tem remoto GitHub e credencial disponível para o agente (por exemplo, `gh` autenticado ou token com permissão de conteúdo/PR). Nele, todo PR é aberto para a branch de integração do fluxo: `main` em projeto novo; `ciclo-NN` em evolução.
- **Checks obrigatórios do PR:** os definidos em `.agents/instrucoes/qualidade-testes-e-seguranca.md` (gate rápido e gate completo) e em `docs/05-qualidade-e-testes.md` (comandos do projeto). A verificação visual com interface continua fora dos checks obrigatórios do CI.
- **Ao concluir a etapa:** abra o PR e acompanhe os checks obrigatórios. Em etapa que não é marco: com todos os checks verdes, integre o PR com squash automaticamente e remova a branch `etapa-NN` (local e remota). Em etapa que é marco: o PR pode ficar verde, mas a integração aguarda minha validação do roteiro; com o "aprovado", integre com squash, remova a branch e crie a tag `marco-NN` no commit do squash.
- Nunca integre PR com check obrigatório vermelho, ausente ou pendente; não desative, ignore ou altere checks/gates/workflows de CI para "fazer passar".
- **Configuração do GitHub (o agente prepara e me guia; não presume aplicado):**
  1. Crie/atualize o workflow de CI em `.github/workflows/` com os checks obrigatórios e nomes estáveis, e o `.github/CODEOWNERS` indicando meu usuário/equipe como dono de `.github/`, dos workflows e dos arquivos/scripts de gates.
  2. Guie-me passo a passo para aplicar o ruleset/branch protection nas branches de integração (`main` em projeto novo; `main` e `ciclo-NN` em evolução, publicando antes a branch que ainda não existir no remoto): exigir PR antes do merge, exigir os checks obrigatórios pelos nomes do workflow, bloquear force-push e remoção da branch, deixar bypass somente para administrador e restringir a alteração dos arquivos de CI/gates via CODEOWNERS/permissão. Oriente sobre revisão obrigatória de Code Owners: para permitir o auto-merge de etapas não-marco, não exija aprovação humana obrigatória em todo PR (ou restrinja a revisão aos arquivos de CI/gates); a validação de marco continua sendo feita por mim no fluxo.
  3. Garanta que a credencial do agente tenha permissão de conteúdo/PR, não de administração, e que a branch de integração esteja publicada antes de ativar a proteção.
  4. Apresente os passos, confirme comigo o que foi aplicado e registre a pendência no `PROGRESS.md` enquanto não estiver concluído. O agente não faz push direto na branch protegida: a integração é sempre via PR.
- **Fallback local:** se não houver remoto GitHub ou credencial disponível, mantenha o fluxo local de branches e squash descrito abaixo (sem PR/checks) e registre a pendência no `PROGRESS.md` durante o planejamento (Fase 7).

## Projeto novo

- Fase 0: crie o repositório git local com `git init -b main`, `.gitignore` mínimo e primeiro commit com `PROGRESS.md` (além das cópias locais de componentes já presentes, quando houver). Nunca altere a configuração global do Git.
- Fases 0 a 8: faça commit direto na `main`, sem push, conforme a seção Revisão e commits: rascunho da fase antes da minha revisão, ajustes depois e `docs: fase N aprovada` com a validação após o "aprovado".
- Antes de iniciar a Fase 9 com fluxo de PR ativo, confirme que a `main` publicada contém os commits de planejamento (peça minha autorização para publicar, ou oriente-me a publicá-los como administrador se a proteção já estiver ativa) e que a proteção e os checks obrigatórios estão aplicados.
- Fase 9: cada etapa roda em branch `etapa-NN`, criada a partir da `main` (ou da base indicada no prompt da etapa). Abra a branch antes de começar a etapa e siga a seção PRs, checks obrigatórios e proteção no GitHub; sem fluxo de PR ativo, integre localmente com squash ao final da etapa e faça push se houver remoto.
- Marco aprovado: com o meu "aprovado" após a validação do roteiro, integre a branch da etapa em `main` com squash (com fluxo de PR ativo, é o merge do PR), faça push se houver remoto, remova a branch local e crie a tag `marco-NN` no commit do squash.
- Marco reprovado: os ajustes rodam em sessão nova na mesma branch da etapa, com prompt de ajuste em `docs/prompts/etapa-NNa-ajuste.md`.
- O fechamento do ciclo em projeto novo segue as regras de fechamento abaixo.

## Evolução

- Planejamento (Fases 0 a 8): crie a branch `ciclo-NN` a partir da branch atual e faça nela os commits dos documentos conforme a seção Revisão e commits, sem push, merge nem rebase em `main`.
- Execução (Fase 9): cada etapa roda em branch `etapa-NN` criada a partir de `ciclo-NN`, em ciclos Pequenos, Médios e Grandes. Siga a seção PRs, checks obrigatórios e proteção no GitHub com PR para `ciclo-NN`; sem fluxo de PR ativo, integre `etapa-NN` em `ciclo-NN` com squash ao final da etapa (em etapa de marco, aguarde minha validação antes).
- Em evolução com fluxo de PR ativo, publique a branch `ciclo-NN` no remoto para permitir os PRs das etapas, sem integrá-la em `main` durante o ciclo.
- Etapa que não é marco: com os checks obrigatórios verdes, integre o PR em `ciclo-NN` com squash e remova `etapa-NN` (local e remota); sem fluxo de PR, integre localmente com squash e remova a branch local.
- Etapa que é marco: aguarde minha validação do roteiro antes de integrar; com o "aprovado", integre em `ciclo-NN` com squash, remova `etapa-NN` e crie a tag `marco-NN` no commit resultante.
- O ciclo permanece na branch `ciclo-NN` até o fechamento; não faça push da `ciclo-NN` para `main` durante o ciclo.
- Fechamento: crie a tag `pre-fechamento-NN` e a branch `fechamento-NN` a partir da branch atual; a recuperação do ciclo, a avaliação de ideias e os demais commits de documentação do fechamento ficam em `fechamento-NN`.
- Integração final do fechamento: com o meu "aprovado", integre `fechamento-NN` em `main` com squash (ela contém o ciclo e o fechamento). Com fluxo de PR ativo, abra PR de `fechamento-NN` para `main`, aguarde os checks obrigatórios verdes e faça o merge via PR, sem push direto na `main` protegida; sem fluxo de PR, integre localmente com squash. Faça push se houver remoto, crie a tag `pos-fechamento-NN` no commit integrado e remova as branches locais indicadas pela política (`ciclo-NN` e `fechamento-NN` em evolução; `fechamento-NN` em projeto novo).

## Fechamento e tags

- Crie a tag `pre-fechamento-NN` antes de qualquer remoção ou reescrita no fechamento, com `NN` sendo o próximo número livre para fechamento.
- Crie a tag `pos-fechamento-NN` no commit integrado em `main` ao final do fechamento aprovado.
- Tags `marco-NN` preservam os commits de marco mesmo quando a branch é integrada por squash e removida.
- Nunca faça push, merge ou rebase sem aprovação explícita no ponto indicado pelo workflow.

## Issues

- Issues de problemas, alterações e avaliação de marcos são abertas por mim e podem incluir prints; ideias continuam em `docs/ideias.md` e não exigem issue.
- O agente não varre issues por conta própria. Quando eu pedir para ler uma issue, leia o conteúdo (com a ferramenta disponível, como `gh`/API, ou pelo texto que eu colar), execute o ajuste no fluxo adequado e referencie a issue em commits, PRs e relatório (`Closes #N` ou `Refs #N`).
- Depois de abrir a issue, eu peço ao agente para ler e ajustar.
