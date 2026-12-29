# Instruções compartilhadas: navegação, referências e ponteiros

Estas regras definem como organizar e navegar pela informação no toolkit e nos projetos preparados.

## Dono único

- Cada informação tem um único arquivo dono; os demais arquivos não repetem a informação, apenas apontam para o dono.
- Donos por assunto: regras transversais em `.agents/instrucoes/`; comportamento dos fluxos em `.agents/workflows/`; modelos em `.agents/templates/`; estado atual em `PROGRESS.md`; documentos vivos e registros do projeto em `docs/` (ADRs em `docs/adr/`, prompts em `docs/prompts/`, testes manuais em `docs/testes/`).
- READMEs e índices são mapas de navegação, não donos de regra; listam caminhos e finalidade sem copiar o conteúdo.
- `.agents/` é cópia local de apoio do toolkit e não é documentação específica do projeto.

## Ponteiros e referências

- Referencie outro arquivo por caminho e seção (ou título) em vez de copiar a regra.
- Se uma regra precisar ser lembrada em outro ponto, use um ponteiro curto (arquivo e seção), sem reescrever nem resumir a regra.
- Ao criar uma regra, procure primeiro o arquivo dono do assunto; se existir, referencie; se não, crie no dono adequado.
- Ao mover, renomear ou remover conteúdo, atualize todos os ponteiros que o referenciavam.
- Antes de concluir uma entrega, verifique se não criou regra duplicada e se os ponteiros existem.

## `AGENTS.md` e documentos do projeto

- O `AGENTS.md` é o ponto de entrada curto do projeto: contém dados, convenções, proibições e regras específicas do projeto e uma seção de navegação com ponteiros para as instruções compartilhadas em `.agents/instrucoes/` e para os documentos do projeto.
- Não copie para o `AGENTS.md` políticas já descritas nas instruções compartilhadas (Git e entrega, qualidade/testes/segurança, execução/verificação, estado/memória, conduta/contexto, agentes/relatórios); referencie os arquivos.
- Arquivos-ponteiro de outras ferramentas (por exemplo, `CLAUDE.md`, `GEMINI.md`, `.cursor/rules`) apontam para o `AGENTS.md`, sem copiar regras.
- `PROGRESS.md` guarda o estado atual e ponteiros; documentos vivos e índices (`docs/adr/README.md`, `docs/prompts/README.md`) seguem a mesma regra de referência por caminho.

## Fontes externas

- Para tecnologias, consulte a documentação da versão fixada no manifesto, não a mais recente.
