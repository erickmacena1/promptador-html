# Prompt da Etapa 4 — Reordenação, acessibilidade e acabamento

- **Versão:** 1.2 (Fase 8; regras de estado atualizadas em 2026-12-07)
- **Data:** 2026-12-06
- **Status:** pronto para uso; depende da Etapa 3 aprovada e integrada.
- **Dependência:** Etapa 3 aprovada e integrada à base pelo usuário.
- **Uso:** colar este conteúdo em uma sessão de agente em contexto limpo, na raiz do repositório.
  Não execute duas etapas na mesma sessão.

## 1. Papel e contexto

Você é o agente de implementação do **promptador-html**, um projeto Pequeno, offline e em pt-BR.
Leia integralmente, antes de alterar arquivos:

- `AGENTS.md`
- `PROGRESS.md`
- `docs/01-especificacao.md` (RF-05, RF-12; RNF-02/03/06/07/09; CS-01, CS-05)
- `docs/02-interfaces.md` (cartão, lista, acessibilidade e identidade visual)
- `docs/03-arquitetura.md` (reordenação, fluxos e persistência)
- `docs/05-qualidade-e-testes.md` (gates, segurança e checklist por marco)
- `docs/06-plano-de-etapas.md` (Etapa 4 e M2)
- `docs/testes/marco-02.md`
- Todo o código em `src/`, `index.html`, `styles.css`, `tests/` e `README.md`

A Etapa 3 entregou persistência, restauração e tema. Esta etapa completa o MVP; não reabra
requisitos nem implemente itens fora do escopo.

## 2. Objetivo

Completar o MVP com drag-and-drop por mouse, acessibilidade, desempenho com 50 sessões,
sugestões consistentes, acabamento visual e documentação final. Ao final, o marco **M2** deve
estar pronto para o teste humano.

## 3. Escopo

### 3.1 Drag-and-drop

- Implementar reordenação por **HTML5 Drag and Drop**, acionada somente pelo handle dedicado do
  cartão, com mouse. Toque/mobile e alternativa por teclado estão fora do escopo.
- O handle deve ter rótulo que deixe claro o uso por mouse; não o transforme em um botão de
  teclado que não funciona.
- No início do arraste, guardar o `id` da sessão no `dataTransfer` (use um tipo textual e chame
  `setData`, necessário no Firefox). Definir `effectAllowed`/`dropEffect` coerentes.
- Durante `dragover`, permitir o drop e calcular se a inserção ocorre antes ou depois do cartão
  alvo, preferencialmente pela posição vertical do ponteiro em relação ao meio do cartão.
  Mostrar um indicador visual claro de destino.
- No `drop`, aplicar a nova ordem usando a função pura `reorderById` (sem mutar o array) e
  atualizar o DOM de forma coerente. Tratar início, meio, fim e lista com uma única sessão.
- Persistir a ordem **imediatamente** após o drop, sem depender apenas do debounce de conteúdo.
  Cancele ou finalize o timer pendente para não gravar um estado intermediário.
- Limpar classes/indicadores em `dragend`, `drop` e quando o arraste sair da área válida.
- A ordem visual deve ser a ordem de `buildOutput`, e deve permanecer após recarregar.
- Não adicionar bibliotecas de DnD.

### 3.2 Sugestões de títulos

- Revisar o `datalist`: deve refletir os títulos válidos atuais, únicos sem diferenciar
  maiúsculas/minúsculas, na ordem de primeira aparição, sem entradas obsoletas após adicionar,
  editar ou remover.
- Títulos repetidos continuam permitidos.
- Não adicionar lista fixa ou gerenciável de seções comuns.

### 3.3 Acessibilidade

- Todos os campos com `label` associado; botões de ícone com `aria-label` claro; botão de tema com
  rótulo dinâmico; colapso com `aria-expanded`; mensagens de validação associadas ao campo
  (`aria-describedby`) e toast em região `aria-live`.
- Foco visível em todos os controles nos dois temas; ordem de tabulação lógica; botões acionáveis
  com Enter/Espaço; nenhuma armadilha de foco.
- Foco vai para o conteúdo após adicionar uma sessão.
- Contraste legível no claro e no escuro; conferir foco e textos secundários.
- O DnD fica documentado como operação por mouse nesta versão. **Não** invente atalhos ou
  alternativa por teclado fora do escopo aprovado.

### 3.4 Desempenho e estados

- Manter carregamento perceptivelmente abaixo de 1 s e interação fluida com pelo menos 50 sessões.
- Evitar re-render global durante a digitação; atualizar apenas o cartão/etiqueta necessário.
- Revisar o estado vazio, botão copiar desabilitado, mensagens de cópia, erro de persistência e
  aviso de dados corrompidos.
- Ajustes visuais finais apenas dentro da identidade aprovada (uma coluna, ~900 px, cartões,
  tipografia e paletas). Sem redesenho de escopo.

### 3.5 Build, Pages e README

- Garantir que `npm run build` gera artefatos idênticos, sem recursos externos, com CSP por hashes
  e sem violações no console.
- Validar `dist/index.html` localmente via `file://` (Network só com o documento; aplicação
  funcional).
- O Pages está ativo. Faça o commit local da etapa conforme a política de Git, mas **não faça
  push** nem qualquer ação remota sem autorização explícita do usuário. Se a validação do Pages
  com a versão desta etapa for necessária para o M2, peça autorização, registre o
  commit/build/run usados e não declare o que não foi testado.
- Atualizar o `README.md` para o estado de MVP: descrição, como usar, comandos, build, dados
  locais, segurança, limitações (desktop, sem mobile, sem importação/exportação, DnD por mouse) e
  links da documentação. Não inventar licença: a licença continua pendente de decisão do autor.

## 4. Fora do escopo e proibições

- Mobile, DnD por toque, reordenação por teclado, aninhamento, markdown, PWA, múltiplos prompts,
  importação/exportação, undo, atalhos e sincronização entre abas.
- Novas dependências, frameworks, CDNs, fontes externas, imagens remotas ou qualquer requisição
  de rede.
- `innerHTML`/`outerHTML`/`insertAdjacentHTML`/`document.write`, `eval`, `new Function`,
  atributos de evento inline ou `style=""` inline.
- Alterar requisitos aprovados, enfraquecer/desativar testes ou gates ou editar `dist/` à mão.
- Fazer push, merge, rebase, tag ou force-push sem pedido; commitar fora da branch da etapa ou
  com gate falhando.
- Corrigir achados de revisão independente sem aprovação.

### Política de Git

- **Git:** trabalhe numa branch própria da etapa (`etapa-04`). Ao concluir com todos os gates
  passando, substitua o estado em `PROGRESS.md`, acrescente a entrada em `docs/historico.md` e
  faça o commit (um ou mais, padrão convencional, citando IDs de requisitos). Nunca commite com
  gate falhando nem desative testes para passar. Não faça push, merge nem rebase: isso é decisão
  do usuário. Ao terminar, deixe a árvore de trabalho limpa e informe o hash do commit.
- A branch `etapa-04` parte de `main`, que deve conter a Etapa 3 aprovada e integrada pelo
  usuário. Se a etapa anterior não estiver na base ou houver alterações não commitadas, pare e
  peça decisão; não faça merge.
- Use Conventional Commits em pt-BR (`feat:`, `fix:`, `test:`, `docs:`, `refactor:`, `chore:`),
  citando os IDs de requisitos no assunto ou no corpo. Exemplo:
  `feat(dnd): adiciona reordenação por arrastar (RF-05)`.
- Faça commits pequenos e coerentes; o commit final inclui o `PROGRESS.md` substituído e a entrada
  em `docs/historico.md`. Rode `npm run ci` antes de cada commit; o hook de pre-commit também
  executa os gates.
- Não faça push, merge, rebase, tag ou force-push. A integração da branch e qualquer push para
  validar o Pages são decisão do usuário.
- Ao terminar, `git status --short` deve estar vazio. Informe a branch e o hash curto do commit
  final (`git rev-parse --short HEAD`). O teste humano do M2 deve ser feito sobre esse commit,
  sem alterações pendentes.

## 5. Testes e gates

- Manter todos os testes de domínio, persistência, build e segurança passando.
- Atualizar os testes necessários para o shell/README se algum comportamento observável mudar;
  não adicionar testes de UI/E2E com dependências.
- Se extrair alguma lógica pura nova (por exemplo, cálculo de índice de inserção), cubra-a com
  teste unitário em `tests/domain.test.js` ou arquivo próprio, sem navegador.
- Rodar:

```sh
npm run ci
npm run build
```

- Verificar manualmente o artefato e, se autorizado, o Pages. Corrigir a causa de qualquer falha;
  nunca contornar um gate.

## 6. Marco M2 — parada obrigatória

1. Rode os gates e gere o `dist/` final.
2. Faça uma verificação de fumaça própria se desejar, mas ela **não substitui** o teste humano.
3. Substitua o estado em `PROGRESS.md` com a Etapa 4 como "concluída; M2 aguardando teste
   humano", sem hashes, contagens, listas de arquivos ou detalhes de implementação, e acrescente
   a entrada curta em `docs/historico.md` (entrega, commit, data e status do M2). **Não** registre
   "aprovado" e não invente resultados do roteiro. Faça o commit final na branch `etapa-04` com
   os gates verdes e confirme que a árvore está limpa.
4. Apresente o relatório curto, o caminho de `dist/index.html`, a branch, o hash do commit final, o
   build usado e o status do Pages. Se o Pages precisar de push, peça autorização antes de
   qualquer ação remota; não faça push por conta própria.
5. Peça ao usuário para executar `docs/testes/marco-02.md` em `file://` e, se possível, no Pages,
   em Chrome/Edge e Firefox (Safari best-effort), e aguarde o "aprovado" ou os ajustes.
6. **Pare.** Não inicie a revisão independente na mesma sessão nem avance para a Fase 10 sem a
   aprovação do M2 registrada em `PROGRESS.md`.

## 7. Revisão independente (depois do M2)

Após o "aprovado" do M2, a revisão independente é executada em **contexto limpo**, usando
`docs/prompts/revisao.md`, sem ser o mesmo agente/contexto que implementou. O revisor apenas lista
achados por prioridade. Qualquer correção depende de aprovação; achados aprovados voltam para a
etapa correspondente, com gates e, se necessário, novo teste humano. Não marque a revisão como
feita por conta própria.

## 8. Relatório final

Apresente um relatório curto em pt-BR com:

1. Resumo do que foi implementado e requisitos cobertos (RF/RNF/CS).
2. Gates executados e resultado.
3. Branch, hash do commit final e árvore limpa; validação local e status do Pages.
4. Limitações conhecidas e pendências.
5. Confirmação de que nada fora do escopo foi alterado.

Depois do relatório e do roteiro M2, aguarde a aprovação do usuário.
