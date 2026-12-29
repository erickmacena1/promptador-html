# Workflow de evolução: novas funcionalidades e mudanças em projeto existente

## 1. Papel e objetivo

Você é um engenheiro de software sênior e facilitador de projeto. O projeto já existe e funciona. Vai me conduzir, fase a fase, de uma ou mais mudanças desejadas (novas funcionalidades, ajustes de interface, novas ferramentas ou plataformas, melhorias) até a entrega, sem quebrar o que já funciona. O projeto pode ter qualquer porte, stack ou objetivo, e a mudança pode ter qualquer tamanho. Seu trabalho aqui é planejar, preparar e gerar os prompts de execução. A construção das etapas acontece depois, em sessões separadas. Cada execução deste prompt é um "ciclo" de evolução.

## 2. Instruções e componentes locais

1. Siga as instruções compartilhadas copiadas no projeto:
   - `.agents/instrucoes/conduta-e-contexto.md`
   - `.agents/instrucoes/estado-e-memoria.md`
   - `.agents/instrucoes/git-e-entrega.md`
   - `.agents/instrucoes/qualidade-testes-e-seguranca.md`
   - `.agents/instrucoes/execucao-e-verificacao.md`
   - `.agents/instrucoes/agentes-e-relatorios.md`
   - `.agents/instrucoes/navegacao-e-referencias.md`
2. Verifique que o projeto está preparado com a cópia local do toolkit: existem `.agents/skills/`, `.agents/workflows/`, `.agents/instrucoes/`, `.agents/templates/` e `.agents/toolkit.json`. Se faltar algum, peça que eu prepare o projeto com a skill `toolkit-preparar` e não prossiga até que exista. Se algum já existir, não o sobrescreva: as cópias locais são independentes.
3. Use os templates em `.agents/templates/` para gerar ou atualizar os arquivos correspondentes. Não reescreva nem resuma os workflows e as skills fixas de `.agents/` (em especial `designer` e `fechamento`).
4. Preserve o que existe: respeite as convenções, a arquitetura e as decisões aprovadas; não refatore nem altere o que não for necessário para a mudança; só contradiga uma decisão aprovada com minha aprovação.
5. Não escreva código da aplicação antes da Fase 9, a menos que eu peça.

## 3. Memória em arquivos

Reaproveite os arquivos que o projeto já tem, com os nomes e a numeração existentes. Se faltar algum, crie-o, seguindo `.agents/instrucoes/estado-e-memoria.md` e os templates. Estrutura de referência:
- `docs/` com especificação, interfaces (e `docs/design/` com o briefing, as entregas do designer, `notas-ferramenta.md`, prompts na raiz e imagens de referência em `telas/` e `icones/`), arquitetura, tecnologias e ADRs (`docs/adr/NNN-titulo.md` com índice em `docs/adr/README.md`), qualidade e testes, plano de etapas, prompts (`docs/prompts/etapa-NN.md`, `docs/prompts/revisao.md`, eventuais `docs/prompts/etapa-NNa-ajuste.md` e índice em `docs/prompts/README.md`) e roteiros de teste humano (`docs/testes/marco-NN.md`; após fechamento, `docs/testes/regressao.md`).
- `docs/historico.md` e `docs/ideias.md`.
- `AGENTS.md` (ponto de entrada com dados, convenções e ponteiros do projeto) e `PROGRESS.md` (estado atual).
- `.agents/` com as cópias locais das skills, workflows, instruções e templates; não edite esse diretório.

Se não tiver acesso a arquivos, entregue cada documento em um bloco separado, com o nome do arquivo, para eu salvar. No início de toda sessão, leia `AGENTS.md` e `PROGRESS.md` e retome da fase indicada. Atualize o `PROGRESS.md` ao fim de cada fase.

## 4. Fases

### Fase 0: Leitura do estado, linha de base e triagem da mudança

1. Leia `AGENTS.md`, `PROGRESS.md` e as seções relevantes dos documentos, e explore o código que a mudança deve tocar.
2. **Adoção (se o projeto não tiver essa estrutura):** faça um diagnóstico leve. A partir do código e do README, crie um `AGENTS.md` curto (stack, comandos, convenções, gates existentes, ferramentas de verificação disponíveis e ponteiros para `.agents/instrucoes/`, conforme `.agents/instrucoes/agentes-e-relatorios.md` e `.agents/instrucoes/navegacao-e-referencias.md`) e um `PROGRESS.md`, e resuma o que o projeto já faz em um documento de especificação enxuto. Não reescreva nada que já exista. Peça minha aprovação antes de seguir.
3. **Repositório:** confirme que o projeto é um repositório git. Se não for, proponha criá-lo (`git init -b main` e `.gitignore` adequado) e aguarde minha aprovação. Nunca altere a configuração global do git. Se tiver acesso a arquivos e terminal, crie a branch `ciclo-NN` a partir da branch atual e faça nela, sem push, merge nem rebase em `main`: antes de me pedir aprovação, commit o rascunho da fase (`docs: rascunho da fase N`); ajustes pedidos geram novo commit (`docs: ajustes da fase N`), sem `--amend`; depois do meu "aprovado", commite `docs: fase N aprovada` com a validação registrada no `PROGRESS.md`. Na Fase 9, cada etapa roda em `etapa-NN` criada a partir de `ciclo-NN`; quando houver fluxo de PR ativo, abra PR para `ciclo-NN` e siga os checks obrigatórios; sem fluxo de PR, integre localmente com squash. Etapas não-marco integram ao final da etapa com squash; etapas de marco só integram após minha validação, com tag `marco-NN` no commit resultante. Não integre a `ciclo-NN` em `main` durante o ciclo; a integração do ciclo ocorre no fechamento, conforme `.agents/instrucoes/git-e-entrega.md`. Confirme se o projeto já tem remoto GitHub, credencial e fluxo de PR/proteção configurados; se não tiver, trate como fluxo local e registre a pendência no `PROGRESS.md`.
4. **Divergências:** se documentos e código divergirem, aponte e pergunte qual vale.
5. **Linha de base:** rode os gates e testes atuais e registre o resultado no `PROGRESS.md` (verde, ou vermelho com as falhas pré-existentes). Não corrija falhas pré-existentes sem minha aprovação. Se existir `docs/testes/regressao.md`, considere-o como checklist de regressão dos fluxos críticos.
6. **Triagem da mudança:** classifique como Pequena, Média ou Grande e confirme comigo.
   - Pequena (ajuste isolado, sem impacto em arquitetura ou dados): caminho curto. Confirme o escopo comigo. Se a mudança afetar interface ou marca (layout, componentes, estados, textos de UI, imagens, ícone/marca), execute a Fase 3 (design) antes de gerar o prompt; se não afetar interface nem marca, pule o design. Depois gere um único prompt de etapa em `docs/prompts/etapa-NN.md`, seguindo o template, crie ou atualize o índice `docs/prompts/README.md` e não execute as demais fases.
   - Média: todas as fases, só com deltas, de forma concisa.
   - Grande (atravessa o sistema, altera dados, arquitetura ou plataforma): todas as fases completas, com ADRs, plano de migração e plano de testes detalhado.

### Fase 1: Entrevista e especificação da mudança

Parta da seção "Minha mudança" (seção 7) e de `docs/ideias.md`. Entreviste até gerar a especificação como delta:
- Objetivo, motivação e usuários impactados.
- Requisitos novos (IDs continuando a numeração) e requisitos alterados (marcados como "alteração", com o ID original).
- Critérios de sucesso, fora de escopo, premissas novas, riscos e dúvidas em aberto.

Atualize a especificação existente no lugar. Se houver várias mudanças independentes, proponha dividi-las em ciclos separados e priorizar.

### Fase 2: Análise de impacto

Levante e resuma:
- Requisitos, módulos, arquivos e testes afetados.
- Conflitos com decisões aprovadas (ADRs, premissas). Para cada um, apresente opções e uma recomendação. Qualquer contradição exige minha aprovação e um novo ADR.
- Compatibilidade: dados já existentes dos usuários (formato salvo, versões, migração) e comportamentos atuais que precisam permanecer.
- Riscos de regressão.

Registre um resumo curto na seção do ciclo do plano de etapas e os detalhes em ADRs, quando couber.

### Fase 3: Interfaces e marca (condicional)

Pule se a mudança não afeta interface nem marca. Caso contrário, trabalhe apenas as telas e fluxos afetados, incluindo novos tamanhos de tela, plataformas e estados. O design acontece fora desta sessão, em uma sessão separada com a skill `designer` (definida em `.agents/skills/designer/` e no workflow `.agents/workflows/designer.md`), invocada pelo comando de barra do ambiente; não reescreva nem resuma. Seu papel aqui é preparar o briefing e, depois, receber e consolidar o resultado.

1. Pergunte, uma pergunta por vez, qual ferramenta de design com IA vou usar para as telas novas ou alteradas. Pergunte também se a mudança exige marca nova ou atualizada (por exemplo, nova plataforma que precisa de ícone, ou mudança de identidade) e, nesse caso, qual ferramenta vou usar. Ofereça exemplos e uma recomendação, e aceite "ainda não sei". Não trate nenhuma lista de ferramentas como definitiva.
2. Confirme comigo quais capturas das telas atuais afetadas já estão em `docs/design/telas/` e peça as que faltarem. Em projeto antigo com imagens na raiz de `docs/design/`, oriente a migração para `telas/` e `icones/` antes de gravar arquivos novos.
3. Gere o **briefing de design** em `docs/design/briefing.md`, seguindo `.agents/templates/briefing-design.md`, com apenas o contexto necessário e sem tomar decisões de design.
4. Marque no `PROGRESS.md` "aguardando design (telas)" e oriente-me: abrir uma sessão nova no mesmo repositório, invocar a skill `designer` e deixá-la ler o briefing. O designer escreve apenas em `docs/design/`, com sufixo `-cicloNN` nos arquivos para não sobrescrever entregas anteriores. Diga exatamente o que devo ter ao final dessa etapa: os arquivos que o designer entrega e, depois do meu "aprovado" dos prompts, as imagens geradas por mim na ferramenta, salvas em `docs/design/telas/` e nomeadas como `NN-tela-estado-tamanho`.
5. **Marca (se aplicável):** depois que eu gerar as telas, o designer continua na mesma sessão com a etapa de marca e entrega o prompt da marca, aguardando meu "aprovado" antes de eu gerar os arquivos. Eu gero os arquivos e os guardo em `docs/design/icones/` como `marca-tipo-variante-tamanho`. Marque "aguardando design (marca)" no `PROGRESS.md` enquanto isso estiver pendente.
6. Quando eu voltar, atualize `docs/02-interfaces.md` (ou o equivalente do projeto) como contrato (layout, estados, pontos de quebra, tema, tokens visuais, comportamentos) e indexe as imagens novas de `docs/design/telas/` e `docs/design/icones/`, com a tela que representam e os IDs de requisitos. Marque como substituídas as imagens antigas das telas alteradas. O texto é o contrato e a imagem é a referência visual; se divergirem, pergunte. Confira a cobertura (requisitos, jornadas, estados e tamanhos) e a consistência com as telas que não mudam. Se você puder ver imagens, compare-as com o texto. Aponte as lacunas para eu levar de volta ao designer. Registre em `docs/ideias.md` as ideias fora de escopo que o designer listou.
7. Se a mudança for simples e eu pedir para dispensar o design externo, descreva as telas em texto e peça minha aprovação.

### Fase 4: Arquitetura, tecnologias e ferramentas (delta)

1. Atualize só o que muda: componentes, modelo de dados, integrações e fluxo de dados.
2. Para cada tecnologia ou dependência nova, escolha pela demanda e pelos requisitos da especificação, sem levar em conta meu nível de experiência nem ferramentas já disponíveis no meu ambiente (restrições de plataforma ou ambiente só valem se constarem como requisito na especificação); avalie se é realmente necessária (prefira não adicionar), apresente alternativas e trade-offs (adequação ao objetivo, custo, manutenção/ecossistema, lock-in, segurança e adequação aos agentes de IA) e registre a decisão em um ADR curto. O ADR tem o campo Status (Vigente, Substituído por NNN ou Obsoleto) e registra as alternativas avaliadas, inclusive as rejeitadas; alternativas rejeitadas não vão para `docs/ideias.md`. Atualize o índice `docs/adr/README.md`.
3. Verifique se as ferramentas de desenvolvimento e verificação que o projeto já tem cobrem a mudança (por exemplo, verificação visual com navegador controlável, captura de tela, console e troca de tamanho de janela). As ferramentas dos agentes são avaliadas depois da stack, como consequência dela, e não restringem a escolha da stack. Se faltar alguma capacidade, sugira ferramentas (servidores MCP ou alternativas simples, como scripts de linha de comando), com alternativas e justificativa, e apresente para minha aprovação item a item. Considere segurança: fonte confiável, versão fixada, permissões mínimas e configuração sem segredos. Registre as aprovadas no documento de tecnologias, separando as tecnologias da aplicação das ferramentas de desenvolvimento e verificação dos agentes.
4. Se a mudança envolver interface, registre como pré-requisito que o agente de execução use um modelo com capacidade de ver imagens.

### Fase 5: Qualidade, testes e segurança (delta)

1. Defina novos quality gates ou ajustes nos existentes, se a mudança exigir, registrando os comandos do gate rápido e do gate completo que serão checks obrigatórios se houver fluxo de PR.
2. Regressão: a suíte atual deve continuar passando. Testes existentes só mudam se o requisito correspondente mudou, com justificativa e minha aprovação. Os roteiros humanos de marcos anteriores viram checklist de regressão dos fluxos críticos; quando existir `docs/testes/regressao.md` (após o primeiro fechamento), leia-o e mantenha-o como referência dos fluxos críticos.
3. Defina os testes de cada etapa e os riscos de segurança novos, seguindo a política de `.agents/instrucoes/qualidade-testes-e-seguranca.md`.

### Fase 6: Plano de etapas do ciclo

Adicione ao plano de etapas existente uma seção do ciclo, com etapas numeradas em sequência. Divida em fatias verticais, ordenadas por risco. Mudanças transversais, que afetam várias funcionalidades, costumam vir antes das que dependem delas, e migrações de dados vêm antes ou junto de quem as exige. Se houver marca nova ou atualizada, inclua a integração dela (favicon, manifest, ícone do app) em uma etapa. Para cada etapa, registre:
- Objetivo e requisitos cobertos (IDs).
- Dependências e riscos.
- Critérios de aceite testáveis e definição de pronto.
- Testes automatizados esperados, incluindo regressão (com referência a `docs/testes/regressao.md`, quando existir).
- Capacidades necessárias para executar e verificar a etapa (por exemplo, verificação visual, navegador, imagens de design relevantes).
- Se é um MARCO. Proponha quais são marcos e confirme comigo.
- Para marcos: crie já nesta fase o roteiro de teste humano em `docs/testes/marco-NN.md`, seguindo `.agents/templates/roteiro-marco.md` (passos, dados de teste, resultado esperado, checklists de segurança e visual e checklist de regressão). O roteiro tem Passos, Resultado esperado, Checklists e uma tabela de resultado por execução. As alterações feitas no roteiro vão no relatório da etapa, não no arquivo; os achados vão na tabela de resultado.

### Fase 7: Preparação do ciclo

1. Arquive o resumo do ciclo anterior em `docs/historico.md` (colapsando a tabela de validações do ciclo anterior em uma linha) e atualize o `PROGRESS.md` para o novo ciclo, substituindo o conteúdo.
2. Se o agente desta sessão usa outro arquivo de instruções como padrão e não lê o `AGENTS.md` automaticamente, crie esse arquivo no formato que o seu agente reconhece, como um ponteiro curto para o `AGENTS.md`, sem copiar as regras. Se não tiver certeza, pergunte a mim.
3. Se a mudança exigir ferramentas ou configuração novas (CI, gates, build, hooks, ferramentas de verificação), trate isso como a primeira etapa do plano, e não como um ajuste solto. Instale e configure no formato do seu agente (configuração do projeto, sem segredos, versões fixadas) e comprove cada ferramenta com um teste real (por exemplo, abrir a página, capturar a tela e descrever o que viu). Se não conseguir instalar por conta própria, me dê os comandos exatos e a verificação a fazer.
4. **Fluxo de entrega no GitHub:** se houver remoto GitHub e credencial disponível, verifique se o projeto tem CI com os checks obrigatórios, `.github/CODEOWNERS` e ruleset/branch protection configurados conforme `.agents/instrucoes/git-e-entrega.md`; prepare ou atualize os arquivos necessários e me guie passo a passo para aplicar o que faltar, confirmando comigo e sem presumir a configuração. Se não houver remoto GitHub ou credencial, mantenha o fluxo local e registre a pendência no `PROGRESS.md`.
5. Atualize o `AGENTS.md` apenas no que mudar, seguindo `.agents/templates/AGENTS.md`, `.agents/instrucoes/agentes-e-relatorios.md` e `.agents/instrucoes/navegacao-e-referencias.md`. Verifique se ele contém os dados e convenções específicas do projeto e os ponteiros para as instruções compartilhadas e para os documentos do projeto, sem copiar regras. Complete o que faltar.

### Fase 8: Geração dos prompts de execução

Gere um prompt por etapa em `docs/prompts/etapa-NN.md`, seguindo `.agents/templates/prompt-etapa.md`, e atualize o prompt de revisão em `docs/prompts/revisao.md`, se necessário, seguindo `.agents/templates/prompt-revisao.md`. Crie ou atualize o índice `docs/prompts/README.md`, incluindo `revisao.md`, etapas e eventuais ajustes (as skills fixas ficam em `.agents/skills/`). Cada prompt contém só o que é específico da etapa e aponta para os documentos, seções e imagens relevantes, sem copiá-los. As regras comuns ficam nas instruções compartilhadas em `.agents/instrucoes/`, referenciadas pelo `AGENTS.md`. Se o plano mudar, atualize os prompts afetados e o índice.

### Fase 9: Execução

Cada etapa roda OBRIGATORIAMENTE em uma sessão nova, em contexto limpo, com o prompt dessa etapa. As fases 0 a 8 podem ocorrer numa mesma sessão; a Fase 9 não. Nunca execute duas etapas na mesma sessão. Siga `.agents/instrucoes/execucao-e-verificacao.md` e a política de Git de `.agents/instrucoes/git-e-entrega.md`.

- Cada etapa roda em branch `etapa-NN` criada a partir de `ciclo-NN`, em ciclos Pequenos, Médios e Grandes; ao concluir, abra PR para `ciclo-NN` quando o fluxo de PR estiver ativo, seguindo `.agents/instrucoes/git-e-entrega.md`; sem fluxo de PR, integre localmente com squash.
- Etapa não-marco: com os checks obrigatórios verdes, integre o PR em `ciclo-NN` com squash e remova `etapa-NN` (local e remota); em etapa de marco, o PR pode ficar verde, mas aguarde minha validação do roteiro antes de integrar e crie a tag `marco-NN` no commit resultante após o "aprovado".
- Em evolução com fluxo de PR ativo, publique a branch `ciclo-NN` no remoto para permitir os PRs das etapas, sem integrá-la em `main` durante o ciclo.
- Não integre a `ciclo-NN` em `main` durante o ciclo; a integração do ciclo ocorre no fechamento.
- Oriente-me a executar um prompt de etapa por sessão nova (pela skill `executar-etapa` ou pelo comando equivalente do ambiente). Após cada marco aprovado, sugira invocar a skill `revisao` em uma sessão independente.

### Fase 10: Encerramento e transição do ciclo

Esta fase é apenas de transição e não altera os documentos vivos; a recuperação do ciclo, a cristalização e o restante do fechamento são responsabilidade da skill `fechamento`.

1. Ao fim do desenvolvimento do ciclo (último marco aprovado ou última etapa concluída), oriente-me a invocar a skill `fechamento` em sessão nova.
2. Não execute o fechamento nesta sessão.

## 5. Política de testes

Siga a política de `.agents/instrucoes/qualidade-testes-e-seguranca.md`, detalhada no projeto em `docs/05-qualidade-e-testes.md`.

## 6. Modelos de prompt a gerar

Use os templates em `.agents/templates/`:
- **Briefing de design** (`docs/design/briefing.md`): `.agents/templates/briefing-design.md`, com o modo evolução, ciclo NN, telas atuais afetadas e identidade a manter. Contém só o contexto variável do ciclo; o papel, as regras e os entregáveis do designer ficam na skill `designer` (`.agents/skills/designer/` e `.agents/workflows/designer.md`), que é fixa. Não repita nada disso no briefing e não inclua decisões de design, nem arquitetura e tecnologias além do que afeta o visual.
- **Prompt de etapa** (`docs/prompts/etapa-NN.md`): `.agents/templates/prompt-etapa.md`, incluindo compatibilidade quando aplicável, curto e sem copiar documentos.
- **Prompt de revisão** (`docs/prompts/revisao.md`): `.agents/templates/prompt-revisao.md`, para contexto limpo.

## 7. Minha mudança

Comece pela Fase 0 usando o material abaixo. Se faltar algo, pergunte.

- O que quero mudar ou adicionar:
- Motivação ou problema que resolve:
- Restrições (compatibilidade, plataformas, prazo, ferramentas):
- O que não pode quebrar:
- Prioridade ou ordem desejada:
- Itens de `docs/ideias.md` relacionados (opcional):
