# Instruções compartilhadas: qualidade, testes e segurança

Estas regras definem a política de testes, os quality gates e o tratamento de segurança e privacidade.

## Política de testes

1. **Testes de desenvolvimento (feitos pelo agente):** durante cada etapa, o agente escreve e executa testes automatizados, com testes primeiro quando fizer sentido, e roda os quality gates. Em etapas com interface, ele também verifica visualmente, com a ferramenta aprovada, comparando com as imagens de referência relevantes. Isso faz parte do prompt da etapa e não exige prompts separados. A etapa só é declarada pronta com tudo passando.
2. **Testes humanos nos marcos (recomendado e padrão):** o roteiro de cada marco é criado na fase de planejamento (Fase 6 do projeto novo ou do ciclo de evolução). No fim da etapa, o agente apenas o confere e atualiza para refletir o que foi implementado (passos que mudaram, commit e build a testar). Ele não pode remover nem enfraquecer verificações e lista no relatório toda alteração feita no roteiro. Depois PARA e espera o resultado da minha validação. O marco só é concluído com meu "aprovado".
3. **Verificação final pelo modelo (opcional e NÃO recomendada):** só se eu pedir explicitamente. Nesse caso, avise uma vez que não é recomendado, pois o modelo valida o próprio trabalho e perde falhas de uso real. Registre no `PROGRESS.md` "verificação final feita pelo modelo (não recomendada)". Nunca adote isso por conta própria; o modelo nunca valida um marco sozinho.
4. **Prompts de teste separados:** use apenas para revisão independente em contexto limpo (`docs/prompts/revisao.md`) e, em projetos/mudanças Grandes, para auditoria de segurança dedicada.
5. **Regressão (evolução):** a suíte existente deve continuar passando. Nenhum teste existente pode ser removido, desativado ou enfraquecido para fazer a etapa passar. Mudanças em testes existentes só ocorrem quando o requisito correspondente mudou, com justificativa no relatório e aprovação. Os roteiros humanos de marcos anteriores viram checklist de regressão dos fluxos críticos e, após o primeiro fechamento, são consolidados em `docs/testes/regressao.md`; a evolução deve ler e manter esse arquivo quando existir.

## Quality gates

- Defina gates rápidos (em cada commit) e gates completos (antes de declarar a etapa pronta), ajustados ao porte.
- Exemplos de gates: lint, formatador, checagem de tipos, testes, CI, pre-commit, varredura de segredos e de dependências vulneráveis.
- Em projetos com fluxo de PR no GitHub, os checks obrigatórios do CI são o gate rápido (lint, formatador, tipos, testes unitários) e o gate completo (todos os testes, build, varredura de segredos e de dependências vulneráveis); a verificação visual com interface fica fora dos checks obrigatórios do CI. A configuração de PR, proteção de branch e CODEOWNERS segue `.agents/instrucoes/git-e-entrega.md`.
- O agente não pode desativar ou enfraquecer testes e gates para "fazer passar", incluindo workflows de CI e scripts de gate.
- Em etapas com interface, a verificação visual com a ferramenta aprovada é obrigatória; quando o usuário autorizar prosseguir por conta e risco, registre "visual não verificado pelo agente", gere checklist visual e nunca substitua a verificação visual por inspeção do código.

## Segurança e privacidade

- Se o projeto tratar dados pessoais ou sigilosos, registre no `AGENTS.md` a regra de privacidade aplicável: use fixtures sintéticas e não coloque conteúdo real em logs, relatórios, testes, capturas ou commits.
- Considere segurança na escolha de ferramentas: fonte confiável, versão fixada, permissões mínimas e configuração sem segredos.
- Não exponha segredos, credenciais ou conteúdo sensível em mensagens, documentos, commits ou artefatos.
- O agente de execução deve usar um modelo com capacidade de ver imagens quando a etapa tiver interface, conforme registrado no planejamento.
- Dados de teste, capturas e roteiros devem usar dados sintéticos quando houver dados sensíveis.
- Falhas de segurança ou privacidade encontradas durante o fechamento são registradas como divergência ou limitação conhecida; não são corrigidas no fechamento.
