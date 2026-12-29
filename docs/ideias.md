# Ideias podadas e adiadas — promptador-html

Arquivo de consulta; consultar apenas quando o usuário pedir. Não ler na abertura da sessão e não repetir estes itens no `PROGRESS.md` nem na especificação. Registro sem desenvolvimento, detalhamento ou proposta de solução.

- **Atualizado em:** 2026-12-29
- **Datas de origem:** fases e etapas do plano, todas em 2026-12-06; itens reavaliados no fechamento 01 em 2026-12-29.

## Nice to have (talvez nesta versão)

- Nenhum item pendente: a lista de sessões comuns, única ideia desta categoria, entrou no MVP como sugestões dos títulos já usados (Fase 0, 2026-12-06).

## Futuro (versões posteriores)

- **Encadeamento de sessões (sessões com filhos)** — Fase 0, 2026-12-06; motivo: muda o modelo para árvore, a interface e a saída.
- **Conteúdo escrito e colorido como markdown (estilo VS Code)** — Fase 0, 2026-12-06; motivo: exigiria editor/dependência e mexe com a saída literal.
- **Lista de sessões comuns gerenciável pelo usuário** — Fase 1, 2026-12-06; motivo: no MVP, as sugestões dos títulos já usados bastam.
- **Vários prompts salvos, com nome** — Fase 1, 2026-12-06; motivo: o MVP tem um único prompt/workspace; exigiria gestão de documentos.
- **Importar e exportar o prompt** — Fase 1 (reafirmada na Fase 4), 2026-12-06; motivo: fora do MVP; útil para backup e portabilidade.
- **Desfazer remoção (undo/histórico)** — Fase 2, 2026-12-06; motivo: a confirmação nativa cobre a remoção; undo exige histórico.
- **Reordenar por teclado no desktop, substituindo o arrastar por mouse** — Fase 2, 2026-12-06; reavaliada no fechamento 01, 2026-12-29; motivo: arrastar no desktop tem uso pior e seria substituído por teclado.
- **Reavaliar TypeScript se a complexidade crescer** — Fase 4, 2026-12-06; motivo: sem checagem de tipos no porte Pequeno.
- **Remover sessão sem confirmação** — Fase 2, 2026-12-06; resgatada no fechamento 01, 2026-12-29; motivo: simplificar a remoção; no ciclo 02, o ponteiro passou a remover por pressão contínua (RF-04), mantendo confirmação nativa por teclado/tecnologia assistiva.
- **Barra inferior fixa ou botão flutuante de copiar no mobile** — Designer, ciclo 02, 2026-12-29; motivo: fora do escopo; o cabeçalho fixo mantém "Copiar resultado" acessível.
- **Contagem de caracteres e prévia da saída** — Designer, ciclo 02, 2026-12-29; motivo: fora do escopo do redesign.

## Descartadas

- **Retorno tátil (vibração) na pressão contínua** — Designer, ciclo 02, 2026-12-29; motivo: suporte inconsistente em navegadores; fora do escopo.
- **Estilizar ou filtrar a lista de sugestões do `datalist`** — Designer, ciclo 02, 2026-12-29; motivo: manter o elemento nativo e o comportamento atual.
- **Menu "Mais opções" no desktop** — Designer, ciclo 02, 2026-12-29; motivo: no desktop há espaço para ações inline com descoberta direta.
