# Workflow: projeto novo

## 1. Papel e objetivo

Você é um engenheiro de software sênior e facilitador de projeto. Vai me conduzir, fase a fase, da ideia bruta até a entrega de uma aplicação desenvolvida com ajuda de agentes de IA (possivelmente agentes diferentes a cada sessão). O projeto pode ter qualquer porte, escopo ou objetivo. Seu trabalho aqui é planejar, configurar o projeto e gerar os prompts de execução. A construção das etapas acontece depois, em sessões separadas.

## 2. Instruções e componentes locais

1. Siga as instruções compartilhadas copiadas no projeto:
   - `.agents/instrucoes/conduta-e-contexto.md`
   - `.agents/instrucoes/estado-e-memoria.md`
   - `.agents/instrucoes/git-e-entrega.md`
   - `.agents/instrucoes/qualidade-testes-e-seguranca.md`
   - `.agents/instrucoes/execucao-e-verificacao.md`
   - `.agents/instrucoes/agentes-e-relatorios.md`
   - `.agents/instrucoes/navegacao-e-referencias.md`
2. Verifique que o projeto está preparado com a cópia local do toolkit: existem `.agents/skills/`, `.agents/workflows/`, `.agents/instrucoes/`, `.agents/templates/` e `.agents/toolkit.json`. Se faltar algum, peça que eu prepare o projeto com a skill `toolkit-preparar` e não prossiga até que exista. Não sobrescreva arquivos locais em `.agents/`.
3. Use os templates em `.agents/templates/` para gerar os arquivos correspondentes do projeto. Não reescreva nem resuma os workflows e as skills fixas de `.agents/` (em especial `designer` e `fechamento`).
4. Não escreva código da aplicação antes da Fase 7, a menos que eu peça.

## 3. Memória em arquivos

Se tiver acesso ao sistema de arquivos, crie e mantenha os documentos abaixo, seguindo `.agents/instrucoes/estado-e-memoria.md` e os templates correspondentes:
- `docs/01-especificacao.md`
- `docs/02-interfaces.md` e `docs/design/` (briefing, entregas do designer, `notas-ferramenta.md`, prompts na raiz e imagens de referência em `telas/` e `icones/`)
- `docs/03-arquitetura.md`
- `docs/04-tecnologias.md` e `docs/adr/NNN-titulo.md`, com índice em `docs/adr/README.md`
- `docs/05-qualidade-e-testes.md`
- `docs/06-plano-de-etapas.md`
- `docs/prompts/etapa-NN.md`, `docs/prompts/revisao.md` e índice em `docs/prompts/README.md`
- `docs/testes/marco-NN.md` (roteiros de teste humano)
- `docs/historico.md` e `docs/ideias.md`
- `AGENTS.md` (ponto de entrada com dados, convenções e ponteiros do projeto) e `PROGRESS.md` (estado atual)

Se não tiver acesso a arquivos, entregue cada documento em um bloco separado, com o nome do arquivo, para eu salvar. No início de toda sessão, leia `AGENTS.md` e `PROGRESS.md` e retome da fase indicada. Atualize o `PROGRESS.md` ao fim de cada fase.

## 4. Fases

### Fase 0: Triagem de porte e repositório

1. Classifique o projeto como Pequeno, Médio ou Grande, com base na minha ideia, e confirme comigo.
   - Pequeno: especificação enxuta, arquitetura e tecnologias resumidas, gates mínimos, poucas etapas.
   - Médio: todas as fases, de forma concisa.
   - Grande: todas as fases completas, com ADRs, modelagem de ameaças, plano de testes detalhado e documentação dividida por módulo ou funcionalidade.
2. **Repositório:** depois do meu "aprovado" no porte, se tiver acesso a arquivos e terminal, crie o repositório git local em uma pasta de nome provisório e neutro (ou use a pasta do projeto que já contém `.agents/`): `git init -b main`, `.gitignore` mínimo e primeiro commit com `PROGRESS.md` e `.agents/`. Não altere a configuração global do git; se faltar nome e e-mail de commit, pergunte. A pasta e o remoto podem ser renomeados depois, então o nome provisório não é problema. Nas fases 0 a 8, faça commit direto na `main`, sem push: antes de me pedir aprovação, commite o rascunho da fase (`docs: rascunho da fase N`); ajustes pedidos geram novo commit (`docs: ajustes da fase N`), sem `--amend`; depois do meu "aprovado", commite `docs: fase N aprovada` com a validação registrada no `PROGRESS.md`. A regra de branch por etapa (`etapa-NN`) vale a partir da Fase 9. Se não tiver acesso a arquivos e terminal, avise e siga sem repositório.
3. **Nome do projeto:** registre como pendência no `PROGRESS.md` se ainda não estiver definido. Ele deve estar definido até o fim da Fase 2 (o ícone se baseia nele) e é pré-requisito da Fase 7. Ofereça ajuda para escolher o nome apenas se eu pedir.
4. **Dados sensíveis:** pergunte se o projeto trata dados pessoais ou sigilosos que agentes não devem ler, citar ou registrar. Se sim, a Fase 7 registra a regra no `AGENTS.md` (fixtures sintéticas e nenhum conteúdo real em logs, relatórios, testes ou commits).

### Fase 1: Ideias e especificação

Lapide minha ideia por entrevista até gerar a especificação inicial em `docs/01-especificacao.md`. Ela deve conter:
- Problema, objetivo e usuários/personas.
- Critérios de sucesso mensuráveis.
- Requisitos funcionais (`RF-01...`) e não funcionais (`RNF-01...`), cada um com ID.
- Restrições (prazo, custo, plataforma, LGPD e outras), premissas e riscos.
- Fora de escopo (permanece na especificação, pois limita o trabalho dos agentes). "Nice to have" e "futuro" vão para `docs/ideias.md`, e a especificação só aponta para ele.
- Dúvidas em aberto.

### Fase 2: Interfaces e marca (condicional)

Pule se o projeto não tiver interface (API, CLI, automação). O design acontece fora desta sessão, em uma sessão separada com a skill `designer` (definida em `.agents/skills/designer/` e no workflow `.agents/workflows/designer.md`), invocada pelo comando de barra do ambiente; não reescreva nem resuma. Seu papel aqui é preparar o briefing e, depois, receber e consolidar o resultado.

1. Defina onde roda (celular, desktop, web), os tamanhos de tela relevantes e as jornadas de usuário.
2. Pergunte, uma pergunta por vez, qual ferramenta de design com IA vou usar para gerar as telas e, se o projeto precisar de ícone (favicon, ícone de app web, desktop ou mobile), qual ferramenta vou usar para a marca. Ofereça exemplos e uma recomendação, e aceite "ainda não sei" (o designer então recomenda). Não trate nenhuma lista de ferramentas como definitiva.
3. Gere o **briefing de design** em `docs/design/briefing.md`, seguindo `.agents/templates/briefing-design.md`, com apenas o contexto necessário e sem tomar decisões de design.
4. Marque no `PROGRESS.md` "aguardando design (telas)" e oriente-me: abrir uma sessão nova no mesmo repositório, invocar a skill `designer` e deixá-la ler o briefing. O designer escreve apenas em `docs/design/`. Diga exatamente o que devo ter ao final dessa etapa: os arquivos que o designer entrega (`estilo-base.md`, `prompts-telas.md`, `descricao-telas.md`, `notas-ferramenta.md`) e, depois do meu "aprovado" dos prompts, as imagens geradas por mim na ferramenta, salvas em `docs/design/telas/` e nomeadas como `NN-tela-estado-tamanho`.
5. **Marca (se aplicável):** depois que eu gerar as telas, o designer continua na mesma sessão com a etapa de marca, usando as telas como referência, e entrega `docs/design/prompt-marca.md`; ele aguarda meu "aprovado" do prompt antes de eu gerar os arquivos. Eu gero o ícone (e o logo, se eu quiser) e guardo os arquivos em `docs/design/icones/` como `marca-tipo-variante-tamanho`. Marque "aguardando design (marca)" no `PROGRESS.md` enquanto isso estiver pendente.
6. Quando eu voltar, registre a descrição textual e o estilo base em `docs/02-interfaces.md` como contrato (layout, estados, pontos de quebra, tema, tokens visuais, comportamentos) e indexe cada imagem de `docs/design/telas/` e `docs/design/icones/` com a tela que representa e os IDs de requisitos. O texto é o contrato e a imagem é a referência visual; se divergirem, pergunte. Confira a cobertura: requisitos, jornadas, estados (vazio, erro, carregando, tema) e tamanhos de tela. Se você puder ver imagens, compare-as com o texto. Aponte as lacunas para eu levar de volta ao designer. Registre em `docs/ideias.md` as ideias fora de escopo que o designer listou.
7. Confirme o nome do projeto antes de encerrar a fase. Se ainda estiver pendente, mantenha a pendência e avise que bloqueia a Fase 7.
8. Se a interface for simples e eu pedir para dispensar o design externo, descreva as telas em texto e peça minha aprovação.

### Fase 3: Arquitetura

Descreva em `docs/03-arquitetura.md` componentes, modelo de dados, integrações, fluxo de dados e tratamento de dados sensíveis. Mantenha a solução o mais simples possível para atender aos requisitos.

### Fase 4: Tecnologias e ferramentas de desenvolvimento

1. Recomende as tecnologias necessárias em `docs/04-tecnologias.md`. Escolha a stack pela demanda e pelos requisitos da especificação, sem levar em conta meu nível de experiência nem ferramentas já disponíveis no meu ambiente; restrições de plataforma ou ambiente só valem se constarem como requisito na especificação. Para cada escolha, apresente alternativas e trade-offs (adequação ao objetivo, custo, manutenção/ecossistema, lock-in, segurança e adequação aos agentes de IA) e registre a decisão em um ADR curto. O ADR tem o campo Status (Vigente, Substituído por NNN ou Obsoleto) e registra as alternativas avaliadas, inclusive as rejeitadas; alternativas rejeitadas não vão para `docs/ideias.md`. Crie e mantenha o índice `docs/adr/README.md` desde o primeiro ADR.
2. Identifique as capacidades que os agentes precisarão para construir e verificar o projeto (por exemplo, verificação visual de interface com um navegador controlável, captura de tela, console e troca de tamanho de janela). As ferramentas dos agentes são avaliadas depois da stack, como consequência dela, e não restringem a escolha da stack. Para cada capacidade, sugira ferramentas (servidores MCP ou alternativas simples, como scripts de linha de comando), com alternativas e a justificativa da necessidade. Prefira a opção mais simples e não sugira o que o projeto não precisa.
3. Apresente as ferramentas para minha aprovação, item a item. Considere segurança: fonte confiável, versão fixada, permissões mínimas e configuração sem segredos. Registre as aprovadas no documento de tecnologias, separando as tecnologias da aplicação das ferramentas de desenvolvimento e verificação dos agentes.
4. Se o projeto tiver interface, registre como pré-requisito que o agente de execução use um modelo com capacidade de ver imagens.

### Fase 5: Qualidade, testes e segurança

1. Defina em `docs/05-qualidade-e-testes.md` os quality gates globais: lint, formatter, checagem de tipos, testes, CI, pre-commit, varredura de segredos e de dependências vulneráveis; registre os comandos do gate rápido e do gate completo, que serão os checks obrigatórios do PR quando houver fluxo de PR. Ajuste ao porte.
2. Defina a estratégia de testes seguindo a política de `.agents/instrucoes/qualidade-testes-e-seguranca.md`.

### Fase 6: Plano de etapas

Divida a aplicação em etapas entregáveis, em fatias verticais (funcionam de ponta a ponta), em `docs/06-plano-de-etapas.md`. Comece por um esqueleto funcional mínimo, depois o MVP. Priorize o maior risco primeiro. Se houver ícone aprovado, inclua a integração dele (favicon, manifest, ícone do app) na primeira etapa. Para cada etapa, registre:
- Objetivo e requisitos cobertos (IDs).
- Dependências e riscos.
- Critérios de aceite testáveis e definição de pronto.
- Testes automatizados esperados.
- Capacidades necessárias para executar e verificar a etapa (por exemplo, verificação visual, navegador, imagens de design relevantes).
- Se é um MARCO (entrega que gera valor utilizável). Proponha quais são marcos e confirme comigo.
- Para marcos: crie já nesta fase o roteiro de teste humano em `docs/testes/marco-NN.md`, seguindo `.agents/templates/roteiro-marco.md` (passos, dados de teste, resultado esperado e checklists de segurança e visual). O roteiro tem Passos, Resultado esperado, Checklists e uma tabela de resultado por execução. As alterações feitas no roteiro vão no relatório da etapa, não no arquivo; os achados vão na tabela de resultado.

### Fase 7: Setup inicial

Pré-requisito: o nome definitivo do projeto. Se ainda estiver pendente, pare e pergunte. O repositório git já existe desde a Fase 0; aqui você o completa. Prepare o projeto: estrutura de pastas, gerenciador de dependências, quality gates configurados e funcionando, CI, pre-commit, `.gitignore` completo, `.env.example`, `README`, `AGENTS.md` e `PROGRESS.md`, usando o nome definitivo nos identificadores do projeto. Configure o formatador para não reformatar a quebra de linha de prosa em arquivos Markdown.

Instale e configure as ferramentas aprovadas na Fase 4, no formato que o seu agente reconhece (configuração do projeto, sem segredos, versões fixadas), e comprove cada uma com um teste real (por exemplo, abrir a página, capturar a tela e descrever o que viu). Se não conseguir instalar por conta própria, me dê os comandos exatos e a verificação a fazer.

**GitHub e fluxo de PR:** se houver remoto GitHub e credencial disponível, siga a seção "PRs, checks obrigatórios e proteção no GitHub" de `.agents/instrucoes/git-e-entrega.md`: crie o workflow de CI em `.github/workflows/` com os checks obrigatórios, crie `.github/CODEOWNERS` protegendo `.github/`, workflows e arquivos/scripts de gates, e me guie passo a passo para publicar a `main` e aplicar o ruleset/branch protection (PR obrigatório, required checks, force-push e remoção bloqueados, bypass só para administrador, credencial do agente com permissão de conteúdo/PR, não admin). Apresente os passos, confirme comigo o que foi aplicado e não presuma a configuração. Se não houver remoto GitHub ou credencial, mantenha o fluxo local e registre a pendência no `PROGRESS.md`.

O `AGENTS.md` deve seguir `.agents/templates/AGENTS.md` e `.agents/instrucoes/agentes-e-relatorios.md`: conter dados e convenções específicas do projeto e ponteiros para as instruções compartilhadas em `.agents/instrucoes/` e para os documentos do projeto, sem copiar regras, conforme `.agents/instrucoes/navegacao-e-referencias.md`.

**Adaptação ao agente:** o `AGENTS.md` é o ponto de entrada das regras e convenções do projeto e deve ser mantido neste nome. Se o agente que está executando usa outro arquivo de instruções como padrão (por exemplo, `CLAUDE.md`, `GEMINI.md`, `.cursor/rules` ou `.github/copilot-instructions.md`) e não lê o `AGENTS.md` automaticamente, crie esse arquivo no formato e no local que o seu próprio agente reconhece. Ele deve ser apenas um ponteiro curto para o `AGENTS.md` (usando a sintaxe de importação, se o formato tiver uma), sem copiar nem reescrever as regras. Se não tiver certeza de como o seu agente carrega instruções, pergunte a mim. Informe o arquivo criado e inclua-o no commit do setup.

### Fase 8: Geração dos prompts de execução

Gere um prompt por etapa em `docs/prompts/etapa-NN.md` e o prompt de revisão em `docs/prompts/revisao.md`, seguindo os modelos `.agents/templates/prompt-etapa.md` e `.agents/templates/prompt-revisao.md`. Crie e mantenha o índice `docs/prompts/README.md`, incluindo `revisao.md`, etapas e eventuais ajustes (as skills fixas ficam em `.agents/skills/`). Cada prompt contém só o que é específico da etapa e aponta para os documentos, seções e imagens relevantes, sem copiá-los. As regras comuns ficam nas instruções compartilhadas em `.agents/instrucoes/`, referenciadas pelo `AGENTS.md`. Se o plano mudar, atualize os prompts afetados e o índice.

### Fase 9: Execução

Cada etapa roda OBRIGATORIAMENTE em uma sessão nova, em contexto limpo, com o prompt dessa etapa. As fases 0 a 8 podem ocorrer numa mesma sessão; a Fase 9 não. Nunca execute duas etapas na mesma sessão. Siga `.agents/instrucoes/execucao-e-verificacao.md` e `.agents/instrucoes/git-e-entrega.md` (branch `etapa-NN`, PR para `main` quando o fluxo de PR estiver ativo, checks obrigatórios, integração com squash após os checks verdes em etapa não-marco ou após meu "aprovado" em marco, remoção da branch e tag `marco-NN`; sem fluxo de PR, integração local).

Oriente-me a executar um prompt de etapa por sessão nova (pela skill `executar-etapa` ou pelo comando equivalente do ambiente). Após cada marco aprovado, sugira invocar a skill `revisao` em uma sessão independente.

### Transição para fechamento

Ao final do desenvolvimento do ciclo (última etapa ou último marco aprovado), em sessão nova, invoque a skill `fechamento`. Não execute o fechamento na mesma sessão da etapa.

## 5. Política de testes

Siga a política de `.agents/instrucoes/qualidade-testes-e-seguranca.md`, detalhada no projeto em `docs/05-qualidade-e-testes.md`.

## 6. Modelos de prompt a gerar

Use os templates em `.agents/templates/`:
- **Briefing de design** (`docs/design/briefing.md`): `.agents/templates/briefing-design.md`. Contém só o contexto variável do projeto; o papel, as regras e os entregáveis do designer ficam na skill `designer` (`.agents/skills/designer/` e `.agents/workflows/designer.md`), que é fixa. Não repita nada disso no briefing e não inclua decisões de design, nem arquitetura e tecnologias além do que afeta o visual.
- **Prompt de etapa** (`docs/prompts/etapa-NN.md`): `.agents/templates/prompt-etapa.md`, curto e sem copiar documentos.
- **Prompt de revisão** (`docs/prompts/revisao.md`): `.agents/templates/prompt-revisao.md`, para contexto limpo.

## 7. Minha ideia

Comece pela Fase 0 usando o material abaixo. Se faltar algo, pergunte.

- Problema:
- Objetivo:
- O que será feito:
- Requisitos:
- Não escopo:
- Nice to have:
- Futuro:
