# Prompt da Etapa 2 — Sessões, saída e cópia

- **Versão:** 1.2 (Fase 8; regras de estado atualizadas em 2026-12-07)
- **Data:** 2026-12-06
- **Status:** pronto para uso; a Etapa 1 já foi aprovada e está em `main`.
- **Dependência:** Etapa 1 aprovada e presente na base.
- **Uso:** colar este conteúdo em uma sessão de agente em contexto limpo, na raiz do repositório.
  Não execute duas etapas na mesma sessão.

## 1. Papel e contexto

Você é o agente de implementação do **promptador-html**, um projeto Pequeno, offline e em pt-BR.
Leia integralmente, antes de alterar arquivos:

- `AGENTS.md`
- `PROGRESS.md`
- `docs/01-especificacao.md` (RF-01 a RF-04, RF-06, RF-07, RF-09, RF-15; CS-01, CS-04, CS-05)
- `docs/02-interfaces.md` (tela, estados, mensagens e identidade visual)
- `docs/03-arquitetura.md` (fluxos de dados e segurança de renderização)
- `docs/05-qualidade-e-testes.md` (gates e checklist de segurança)
- `docs/06-plano-de-etapas.md` (Etapa 2 e M1)
- `docs/testes/marco-01.md`
- `index.html`, `styles.css`, `src/domain.js`, `src/app.js`, `tests/build.test.js` e
  `tests/security.test.js`

A Etapa 1 entregou o domínio e o build. Não altere as regras de domínio aprovadas sem necessidade
comprovada; se precisar, justifique no relatório.

## 2. Objetivo

Entregar o app utilizável **em memória**: adicionar, editar, remover, colapsar, sugerir títulos e
copiar a saída. Ao final, o marco **M1** deve estar pronto para o teste humano.

## 3. Escopo

### 3.1 Shell e layout

- Manter o cabeçalho com "Promptador" e o botão "Copiar resultado". **Não** adicionar botão de
  tema nesta etapa.
- Adicionar a barra de adição:
  - campo de título com `label` associado (visualmente oculto se necessário), placeholder
    "Título da nova sessão";
  - `datalist` com sugestões;
  - botão "Adicionar";
  - mensagem de validação em região acessível, com o texto aprovado.
- Renderizar a lista vertical de cartões, o estado vazio e o toast de feedback existente.
- Aplicar a identidade visual da Fase 2: uma coluna, largura máxima de ~900 px, cartões com borda
  sutil e cantos de 8 px, UI em sans-serif do sistema, tags em monoespaçada, contraste legível e
  foco visível. Manter o tema claro; o tema escuro e a alternância entram na Etapa 3.

### 3.2 Estado em memória

- Manter um estado único com `sessions` (array na ordem visual; cada item com `id`, `title`,
  `content` e `collapsed`). A tag nunca é armazenada; é sempre derivada.
- Usar `crypto.randomUUID()` para o `id`, com fallback de timestamp + aleatório quando indisponível.
- Não usar `localStorage`, `matchMedia`, persistência, autosave ou restauração nesta etapa.
- Recarregar a página perde os dados; isso é uma limitação conhecida e aceita do M1.

### 3.3 Adicionar sessão

- Aparar o título nas extremidades.
- Validar com `isValidTitle`/`slugify` do domínio. Título inválido não cria sessão e mostra a
  mensagem "Informe um título com pelo menos uma letra ou número."
- Títulos repetidos são permitidos.
- Inserir a nova sessão no fim da lista e mover o foco para o `textarea` de conteúdo.
- Enter no campo de título também adiciona.
- Atualizar o `datalist` com `uniqueTitles(sessions)` e o estado do botão copiar.

### 3.4 Cartão de sessão

Cada cartão deve conter:

- handle visual de arrastar (⠿) **não interativo nesta etapa**; não adicionar eventos de
  drag-and-drop. Pode ser um elemento decorativo (`aria-hidden="true"`); não o anuncie como botão
  nem crie affordance de teclado. O handle funcional com rótulo acessível é da Etapa 4.
- botão de colapsar/expandir com `aria-expanded` e rótulo acessível; quando colapsado, apenas o
  cabeçalho do cartão fica visível.
- campo de título editável inline, com `label` associado.
- etiqueta monoespaçada com a tag gerada, refletindo `slugify`.
- botão "Remover" com ícone de lixeira e rótulo acessível.
- `textarea` de conteúdo com placeholder "Escreva o conteúdo desta sessão…" e `label` associado.

Comportamentos:

- **Título válido durante a edição:** atualizar a prévia da tag e o título em memória (aparado).
- **Título inválido durante a edição:** mostrar "título inválido" na etiqueta, não gravar o valor
  inválido no estado e manter o último título válido. Ao sair do campo (`blur`), restaurar o
  último título válido no campo e na etiqueta.
- **Conteúdo:** atualizar o estado a cada alteração, sem re-render global da lista e sem
  persistência.
- **Colapsar/expandir:** alternar `collapsed` no estado e atualizar apenas o cartão.
- **Remover:** usar a confirmação nativa do navegador com a mensagem
  `Remover a sessão "{título}"? Esta ação não pode ser desfeita.`; cancelar mantém a sessão;
  confirmar remove do estado e da lista. Sem undo.

### 3.5 Saída e cópia

- O botão "Copiar resultado" fica desabilitado quando nenhuma sessão tem conteúdo não vazio
  (após `trim()`), com a dica "Nada para copiar". Caso contrário, fica habilitado.
- Ao copiar, gerar o texto exclusivamente com `buildOutput(sessions)`.
- Tentar `navigator.clipboard.writeText` quando disponível; se falhar ou não existir, usar o
  fallback aprovado: criar um `textarea` temporário, selecionar seu conteúdo, executar
  `document.execCommand('copy')` e remover o `textarea` em `finally`. Não deixar elementos órfãos
  nem perder o foco do usuário de forma desnecessária.
- Sucesso: exibir "Copiado!" por cerca de 2 s no toast/região `aria-live`.
- Falha: exibir "Não foi possível copiar. Tente novamente." sem bloquear o app.
- A cópia só pode ocorrer por ação explícita do usuário.

### 3.6 Estado vazio e mensagens

- Estado vazio: "Nenhuma sessão ainda. Adicione a primeira acima."
- Título inválido na barra: "Informe um título com pelo menos uma letra ou número."
- Título inválido na edição: etiqueta "título inválido".
- Copiar sem conteúdo: botão desabilitado e dica "Nada para copiar".
- Cópia com sucesso/erro: mensagens acima.

## 4. Segurança e acessibilidade desta etapa

- Renderizar títulos e conteúdos somente com `textContent`/`value`; nunca `innerHTML`,
  `outerHTML`, `insertAdjacentHTML`, `document.write` ou atributos de evento inline.
- Não criar links, `href`, `src` ou `iframe` a partir de dados do usuário.
- Não usar `eval`, `new Function`, `style=""` inline, `fetch`, `XMLHttpRequest`, `WebSocket` ou
  `sendBeacon`.
- Rótulos associados, `aria-label` nos botões de ícone, `aria-expanded` no colapso, foco visível e
  controles operáveis por teclado. A revisão final de acessibilidade é da Etapa 4.
- Nenhuma requisição de rede e nenhuma dependência nova.

## 5. Fora do escopo e proibições

- Persistência, autosave, restauração, `localStorage` e avisos de corrupção (Etapa 3).
- Tema escuro, alternância de tema e `prefers-color-scheme` (Etapa 3).
- Drag-and-drop e reordenação (Etapa 4).
- Responsividade mobile, aninhamento, markdown, múltiplos prompts, importação/exportação, undo,
  PWA e atalhos de teclado.
- Alterar requisitos, adicionar dependências, enfraquecer gates ou editar `dist/` à mão.
- Fazer push, merge, rebase, tag ou force-push; commitar fora da branch da etapa ou com gate
  falhando.

### Política de Git

- **Git:** trabalhe numa branch própria da etapa (`etapa-02`). Ao concluir com todos os gates
  passando, substitua o estado em `PROGRESS.md`, acrescente a entrada em `docs/historico.md` e
  faça o commit (um ou mais, padrão convencional, citando IDs de requisitos). Nunca commite com
  gate falhando nem desative testes para passar. Não faça push, merge nem rebase: isso é decisão
  do usuário. Ao terminar, deixe a árvore de trabalho limpa e informe o hash do commit.
- A branch `etapa-02` parte de `main`, que deve conter a Etapa 1 aprovada. Se a base não contiver
  a etapa anterior ou houver alterações não commitadas, pare e peça decisão; não faça merge.
- Use Conventional Commits em pt-BR (`feat:`, `fix:`, `test:`, `docs:`, `refactor:`, `chore:`),
  citando os IDs de requisitos no assunto ou no corpo. Exemplo:
  `feat(ui): adiciona sessões e cópia da saída (RF-01, RF-07, RF-15)`.
- Faça commits pequenos e coerentes; o commit final inclui o `PROGRESS.md` substituído e a entrada
  em `docs/historico.md`. Rode `npm run ci` antes de cada commit; o hook de pre-commit também
  executa os gates.
- Não faça push, merge, rebase, tag ou force-push. A integração da branch é decisão do usuário.
- Ao terminar, `git status --short` deve estar vazio. Informe a branch e o hash curto do commit
  final (`git rev-parse --short HEAD`). O teste humano do M1 deve ser feito sobre esse commit,
  sem alterações pendentes.

## 6. Testes e gates

- Atualizar `tests/build.test.js` para conferir os elementos essenciais do shell desta etapa
  (barra de adição, `datalist`, lista, estado vazio, botão copiar), mantendo todas as verificações
  de artefato, CSP, ausência de recursos externos e determinismo.
- Atualizar `tests/security.test.js` se necessário; ele deve continuar passando sobre o
  `src/app.js` novo.
- Não adicionar testes de UI/E2E com dependências; a UI é validada pelo roteiro humano M1. Se
  extrair alguma função pura nova para o domínio, cubra-a com teste unitário.
- Rodar:

```sh
npm run ci
```

- Corrigir a causa de qualquer falha. Não desativar, ignorar, pular ou enfraquecer testes/gates.

## 7. Marco M1 — parada obrigatória

1. Rode os gates e gere o `dist/` final da etapa.
2. Faça uma verificação de fumaça própria se desejar, mas ela **não substitui** o teste humano.
3. Substitua o estado em `PROGRESS.md` com a Etapa 2 como "concluída; M1 aguardando teste humano",
   sem hashes, contagens, listas de arquivos ou detalhes de implementação, e acrescente a entrada
   curta em `docs/historico.md` (entrega, commit, data e status do M1). **Não** registre
   "aprovado" e não invente resultados do roteiro. Faça o commit final na branch `etapa-02` com
   os gates verdes e confirme que a árvore está limpa.
4. Apresente o relatório curto e informe o caminho do `dist/index.html`, a branch, o hash do commit
   final e o build usado.
5. Peça ao usuário para executar `docs/testes/marco-01.md` (Chrome/Edge; Firefox recomendado) e
   aguarde o "aprovado" ou os ajustes.
6. **Pare.** Não inicie a Etapa 3 sem a aprovação do M1 registrada em `PROGRESS.md`.

## 8. Revisão independente (depois do M1)

Após o "aprovado" do M1, a revisão independente é executada em **contexto limpo**, usando
`docs/prompts/revisao.md`, sem ser o mesmo agente/contexto que implementou. O revisor apenas lista
achados por prioridade. Qualquer correção depende de aprovação; achados aprovados voltam para a
etapa correspondente, com gates e, se necessário, novo teste humano. Não marque a revisão como
feita por conta própria e não avance para a Etapa 3 enquanto o usuário não decidir sobre os
achados.

## 9. Relatório final

Apresente um relatório curto em pt-BR com:

1. Resumo do que foi implementado e requisitos cobertos (RF/CS).
2. Gates executados e resultado.
3. Branch, hash do commit final e árvore limpa; caminho do `dist/index.html` e build usado.
4. Limitações conhecidas do M1: recarregar perde dados, sem tema e sem reordenação.
5. Pendências, riscos e confirmação de que o fora de escopo ficou intocado.

Depois do relatório e do roteiro M1, aguarde a aprovação do usuário.
