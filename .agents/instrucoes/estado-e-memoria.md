# Instruções compartilhadas: estado, memória e rastreabilidade

Estas regras definem os arquivos de memória do projeto e a manutenção dos documentos vivos.

## Estrutura de referência do projeto

- `docs/` com especificação, interfaces e `docs/design/` (briefing, estilo-base, entregas do designer, `notas-ferramenta.md`, prompts temporários na raiz e imagens em `telas/` e `icones/`), arquitetura, tecnologias e ADRs, qualidade e testes, plano de etapas, prompts (`docs/prompts/etapa-NN.md`, `docs/prompts/revisao.md` e eventuais `docs/prompts/etapa-NNa-ajuste.md`) e roteiros de teste humano (`docs/testes/marco-NN.md`; depois do fechamento, `docs/testes/regressao.md`).
- `docs/historico.md` e `docs/ideias.md`.
- `docs/fechamento.md` (temporário, criado e removido no fechamento; contém recuperação do ciclo, avaliação de ideias, divergências e plano).
- `AGENTS.md` (ponto de entrada com dados, convenções e ponteiros do projeto) e `PROGRESS.md` (estado atual).
- `README` e manifesto/configuração do projeto.
- `docs/prompts/README.md` (índice dos prompts) e `docs/adr/README.md` (índice dos ADRs).
- `.agents/` contém cópias locais dos componentes de apoio do toolkit (skills, workflows, instruções, templates e `toolkit.json`); não é documentação específica do projeto e não deve ser editado pelo planejador, execução ou fechamento.

No início de toda sessão, leia `AGENTS.md` e `PROGRESS.md` e retome da fase indicada. Atualize o `PROGRESS.md` ao fim de cada fase. Se não houver acesso a arquivos, entregue cada documento em bloco separado, com o nome do arquivo, para eu salvar.

## Documentos vivos

- Documentos vivos descrevem o estado desejado e devem ser atualizados no lugar, com versão e data no cabeçalho quando o workflow exigir ou quando já existirem no projeto.
- Não guarde histórico dentro de documentos vivos; o histórico detalhado fica no Git e nos registros próprios (`docs/historico.md`, ADRs).
- Substitua no ponto: quando uma decisão ou ajuste mudar algo já registrado, edite a linha original do documento; não acrescente outra nota ao lado. Em ADRs, só o campo Status pode mudar.

## IDs e numeração

- Requisitos funcionais usam `RF-NN` e não funcionais `RNF-NN`; cada requisito tem ID e os IDs nunca são renumerados nem reutilizados.
- Requisitos novos continuam a numeração existente; requisitos alterados mantêm o ID original e podem ser marcados como "alteração" durante o desenvolvimento, conforme o workflow.
- Etapas e marcos novos continuam a numeração existente. Contadores de `NN` são independentes por tipo (`ciclo`, `etapa`, `marco`, `fechamento`).
- ADRs usam `docs/adr/NNN-titulo.md`, com campo Status (Vigente, Substituído por NNN ou Obsoleto) e registro das alternativas avaliadas, inclusive as rejeitadas. Nunca edite o conteúdo de um ADR aprovado; crie um novo que o substitui e marque o antigo como "substituído por NNN".
- Ideias descartadas não são requisitos nem ADRs; siga a política de `docs/ideias.md` abaixo.

## `PROGRESS.md`

- Guarda somente o estado atual e ponteiros: porte, nome do projeto (definitivo ou pendente), ciclo/fase/etapa atuais, próximo passo, pendências abertas, decisões em uma linha com link para o ADR ou documento e a tabela de validações (fase, entrega, quem validou, data).
- Atualize substituindo: remova o que ficou obsoleto e resolva contradições.
- Nunca registre hashes de arquivos, IDs de execução de CI, contagem de testes, lista de arquivos alterados nem detalhes de implementação; isso fica no commit, no CI e no código.
- Máximo de 60 linhas, sem hashes de nenhum tipo. Em "Pendências abertas" fica só o que ainda está aberto: ao resolver, remova. O relatório de etapa informa o tamanho do `PROGRESS.md`.

## `docs/historico.md`

- Registro cronológico curto: 2 a 4 linhas por etapa concluída e 3 a 6 linhas por ciclo concluído (o que foi entregue, referência à tag `marco-NN` ou ao ciclo e data).
- É documento de consulta: não leia na abertura da sessão. Os limites valem na escrita.
- Compactar o que já existe fica para a higiene do marco aprovado e para o fechamento.

## `docs/ideias.md`

- Guarda ideias podadas, adiadas ou fora de escopo em três seções: Nice to have (talvez nesta versão), Futuro (versões posteriores) e Descartadas.
- Cada item é uma linha: a ideia nas minhas palavras, a origem (fase ou contexto e data) e o motivo da poda. Registre sem desenvolver.
- Normalmente é documento de consulta: não leia na abertura da sessão e não repita esses itens no `PROGRESS.md` nem na especificação. Na Fase 1 da evolução, serve de fonte de ideias.
- A seção "Descartadas" é temporária: permanece durante o projeto e é avaliada em lote na recuperação do ciclo (Fase 1 do fechamento), junto com as ideias já implementadas, antes de os itens serem removidos. Itens descartados previamente também entram na avaliação, e o resgate é possível pelo histórico do Git.

## Tabela de validações

- Uma linha por fase concluída, com fase, entrega, quem validou e data.
- Ao iniciar novo ciclo na evolução, colapse a tabela do ciclo anterior em uma linha, conforme o workflow.
