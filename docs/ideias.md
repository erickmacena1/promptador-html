# Ideias podadas e adiadas — promptador-html

Arquivo de consulta; consultar apenas quando o usuário pedir. Não ler na abertura da sessão e não repetir estes itens no `PROGRESS.md` nem na especificação. Registro sem desenvolvimento, detalhamento ou proposta de solução.

- **Atualizado em:** 2026-12-07
- **Datas de origem:** fases e etapas do plano, todas em 2026-12-06.

## Nice to have (talvez nesta versão)

- Nenhum item pendente: a lista de sessões comuns, única ideia desta categoria, entrou no MVP como sugestões dos títulos já usados (Fase 0, 2026-12-06).

## Futuro (versões posteriores)

- **Responsividade mobile e arrastar por toque** — Fase 0, 2026-12-06; motivo: fora do escopo desta versão; arrastar por toque exigiria outra abordagem.
- **Encadeamento de sessões (sessões com filhos)** — Fase 0, 2026-12-06; motivo: muda o modelo para árvore, a interface e a saída.
- **Conteúdo escrito e colorido como markdown (estilo VS Code)** — Fase 0, 2026-12-06; motivo: exigiria editor/dependência e mexe com a saída literal.
- **Instalar como PWA (site baixável)** — Fase 0, 2026-12-06; motivo: exige manifest, service worker e HTTPS; o HTML único já cobre baixar e usar offline.
- **Lista de sessões comuns gerenciável pelo usuário** — Fase 1, 2026-12-06; motivo: no MVP, as sugestões dos títulos já usados bastam.
- **Vários prompts salvos, com nome** — Fase 1, 2026-12-06; motivo: o MVP tem um único prompt/workspace; exigiria gestão de documentos.
- **Importar e exportar o prompt** — Fase 1 (reafirmada na Fase 4), 2026-12-06; motivo: fora do MVP; útil para backup e portabilidade.
- **Desfazer remoção (undo/histórico)** — Fase 2, 2026-12-06; motivo: a confirmação nativa cobre a remoção; undo exige histórico.
- **Reordenar por teclado, como alternativa ao mouse** — Fase 2, 2026-12-06; motivo: nesta versão a reordenação é só com mouse.
- **Reavaliar TypeScript se a complexidade crescer** — Fase 4, 2026-12-06; motivo: sem checagem de tipos no porte Pequeno.

## Descartadas

- **Banco de dados, backend, login, sincronização e compartilhamento** — Fase 0, 2026-12-06; motivo: contraria o app local/offline e o porte Pequeno.
- **Lista fixa de títulos genéricos para as sessões comuns** — Fase 1, 2026-12-06; motivo: substituída pelas sugestões dos títulos já usados.
- **Salvar manualmente (botão "Salvar")** — Fase 1, 2026-12-06; motivo: autosave de tudo aprovado.
- **Remover sessão sem confirmação** — Fase 2, 2026-12-06; motivo: confirmação nativa aprovada.
- **Copiar vazio ou apenas avisar ao clicar** — Fase 2, 2026-12-06; motivo: botão desabilitado com dica aprovado.
- **Layout em duas colunas (lista + editor)** — Fase 2, 2026-12-06; motivo: lista vertical de cartões aprovada.
- **Atalhos de teclado** — Fase 1, 2026-12-06; motivo: fora do MVP; os controles nativos e o Enter bastam.
- **Pasta sem build ou HTML único escrito à mão** — Fase 4, 2026-12-06; motivo: fontes separadas + build zero-dependência aprovado; entrega em HTML único.
- **React, Vue, Svelte ou Alpine.js** — Fase 4, 2026-12-06; motivo: dependência/build desproporcional; vanilla aprovado.
- **Vite ou esbuild** — Fase 4, 2026-12-06; motivo: o build atual (cerca de 30 linhas) basta, sem dependências.
- **IndexedDB** — Fase 4, 2026-12-06; motivo: complexidade assíncrona desnecessária para o volume; `localStorage` basta.
- **File System Access API** — Fase 4, 2026-12-06; motivo: suporte e permissões irregulares.
- **Biome, Vitest/Jest, pnpm ou bun** — Fase 4, 2026-12-06; motivo: ESLint, Prettier, `node:test` e npm atendem.
- **Somente local, Pages na raiz, deploy manual, Netlify ou Vercel** — Fase 4, 2026-12-06; motivo: Pages via Actions com gates e artefato único aprovado.
- **Múltiplas abas abertas ao mesmo tempo** — Fase 9 (Etapa 3), 2026-12-06; motivo: um workspace local; sincronização entre abas fora do escopo.
