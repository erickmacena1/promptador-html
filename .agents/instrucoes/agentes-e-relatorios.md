# Instruções compartilhadas: agentes, `AGENTS.md` e relatórios

Estas regras definem o conteúdo do `AGENTS.md`, a adaptação a outros agentes e o formato dos relatórios de etapa.

## `AGENTS.md`

- O `AGENTS.md` é o ponto de entrada do projeto e deve ser mantido neste nome; seu conteúdo e seus ponteiros seguem `.agents/instrucoes/navegacao-e-referencias.md`.
- Deve conter, uma única vez:
  - stack, comandos (instalar, rodar, testar, lint, gates) e ferramentas de verificação disponíveis; stack sem versões exatas no `AGENTS.md` deve apontar para o manifesto;
  - convenções e definição de pronto específicas do projeto;
  - proibições específicas do projeto, quando houver, além das regras compartilhadas;
  - navegação com ponteiros para as instruções compartilhadas em `.agents/instrucoes/` (conduta e contexto, estado e memória, Git e entrega, qualidade/testes/segurança, execução e verificação, agentes e relatórios, navegação e referências) e para os documentos do projeto (`docs/`, `PROGRESS.md`, ADRs, prompts, testes);
  - regra de privacidade/dados sensíveis, quando aplicável.
- O `AGENTS.md` pode ser gerado a partir de `.agents/templates/AGENTS.md`; o planejador preenche os campos específicos do projeto e mantém os ponteiros obrigatórios.

## Adaptação ao agente

- Se o agente que está executando usa outro arquivo de instruções como padrão (por exemplo, `CLAUDE.md`, `GEMINI.md`, `.cursor/rules` ou `.github/copilot-instructions.md`) e não lê o `AGENTS.md` automaticamente, crie esse arquivo no formato e no local que o seu próprio agente reconhece.
- O arquivo-ponteiro deve ser apenas um ponteiro curto para o `AGENTS.md` (usando a sintaxe de importação, se o formato tiver uma), sem copiar nem reescrever as regras.
- Se não tiver certeza de como o seu agente carrega instruções, pergunte a mim. Informe o arquivo criado e inclua-o no commit do setup ou no primeiro commit da etapa.

## Formato do relatório de fim de etapa

O relatório deve ser curto e conter:
- o que foi feito;
- status dos gates (rápido e completo) e testes;
- verificação visual feita ou não feita e o motivo;
- decisões que pedem minha aprovação;
- em etapas com fluxo de PR: número/link do PR e status dos checks obrigatórios;
- hash do commit;
- pendências;
- sem listar arquivos, pois o diff já mostra;
- em etapa que é marco: o que mudou no roteiro `docs/testes/marco-NN.md`, commit/build a testar e que a etapa aguarda minha validação;
- informar o tamanho do `PROGRESS.md` (em linhas) quando o workflow exigir.
