# Prompt da Etapa 3 — Persistência, tema e restauração

- **Versão:** 1.2 (Fase 8; regras de estado atualizadas em 2026-12-07)
- **Data:** 2026-12-06
- **Status:** pronto para uso; depende do M1 aprovado e da branch da Etapa 2 integrada.
- **Dependência:** Etapa 2 concluída, **M1 aprovado** e registrado em `PROGRESS.md`, e branch da
  Etapa 2 integrada à base pelo usuário.
- **Uso:** colar este conteúdo em uma sessão de agente em contexto limpo, na raiz do repositório.
  Não execute duas etapas na mesma sessão.

## 1. Papel e contexto

Você é o agente de implementação do **promptador-html**, um projeto Pequeno, offline e em pt-BR.
Leia integralmente, antes de alterar arquivos:

- `AGENTS.md`
- `PROGRESS.md` (confirme a aprovação do M1)
- `docs/01-especificacao.md` (RF-05 ordem, RF-06, RF-12 a RF-14; RNF-04, RNF-08; CS-03)
- `docs/02-interfaces.md` (tema, estados, mensagens)
- `docs/03-arquitetura.md` (persistência, validação, fluxos e tema)
- `docs/05-qualidade-e-testes.md` (persistência, gates e segurança)
- `docs/06-plano-de-etapas.md` (Etapa 3)
- `src/app.js`, `src/persistence.js`, `src/domain.js`, `styles.css`, `index.html` e testes atuais

Não reabra decisões aprovadas nem altere a UI de sessões além do necessário para persistência e
tema.

## 2. Objetivo

Tornar o estado durável e resiliente, restaurar sessões/ordem/colapso/tema ao abrir e implementar
o tema claro/escuro com alternância manual persistida.

## 3. Escopo

1. Implementar `src/persistence.js` com UMD-lite (`module.exports` no Node e
   `PromptadorPersistence` no navegador) e storage injetável.
2. Integrar autosave com debounce de ~300 ms e restauração na inicialização.
3. Implementar tema inicial por `prefers-color-scheme`, alternância manual, aplicação em
   `<html data-theme="...">` e persistência.
4. Exibir avisos não bloqueantes para dados corrompidos/parcialmente inválidos e falha de
   persistência.
5. Criar `tests/helpers/fake-storage.js` e `tests/persistence.test.js`; atualizar os demais testes
   afetados.
6. Manter o layout e as interações existentes; ajustar o cabeçalho para o botão de tema.

## 4. Contrato de `src/persistence.js`

Exportar, no mínimo:

- `STATE_KEY = "promptador-html:state:v1"`;
- `STATE_VERSION = 1`;
- `loadState(storage)`;
- `saveState(storage, state)`.

O módulo não pode acessar `window`, DOM, `localStorage` global, rede ou estado mutável externo.
Toda leitura/gravação usa o objeto `storage` recebido (com `getItem`/`setItem`).

### 4.1 `loadState(storage)`

Retornar um objeto `{ state, warning }`:

- `state` sempre no formato padrão `{ version: 1, theme: null, sessions: [] }` ou uma versão
  carregada/normalizada;
- `warning` é booleano e indica que dados foram descartados/corrompidos.

Regras obrigatórias:

- Chave ausente (`getItem` retorna `null`) → estado padrão, `warning: false`.
- JSON válido com estrutura válida → estado carregado, `warning: false`.
- `getItem` lançando `SecurityError` (ou outra falha de leitura) → estado padrão,
  `warning: true`, sem lançar exceção.
- JSON inválido, `version` desconhecida ou topo inválido (não objeto, sem `sessions` array, etc.)
  → estado padrão, `warning: true`.
- `theme` inválido (diferente de `"light"`, `"dark"` ou `null`) → normalizar para `null`, **sem
  aviso**.
- Sessão individual inválida (não objeto; `id` ausente/vazio/não string; `title` não string ou
  com slug vazio; `content` não string) → descartar a sessão, preservar as válidas e marcar
  `warning: true`.
- `collapsed` ausente ou não booleano → normalizar para `false`, **sem aviso**.
- Aparar o título ao carregar (P-08) e usar o valor aparado no estado.
- Ignorar campos extras desconhecidos; não confiar no JSON.
- Não ler `localStorage` real; não gravar durante a leitura.

### 4.2 `saveState(storage, state)`

- Gravar em `STATE_KEY` um JSON versionado com `version: 1`, `theme` e `sessions`; cada sessão
  contém apenas `id`, `title`, `content` e `collapsed`. A tag derivada **não** é gravada.
- Retornar `true` em sucesso e `false` em falha.
- Capturar `QuotaExceededError`, `SecurityError` e demais falhas de gravação sem lançar exceção.
- Não alterar o estado em memória e não bloquear a UI.
- A próxima chamada deve tentar gravar novamente; a falha não pode ser memorizada como
  definitiva.

## 5. Integração no app

### 5.1 Inicialização

- Obter o `localStorage` de forma defensiva (o acesso à propriedade também pode lançar). Se
  indisponível, iniciar vazio, operar em memória e mostrar aviso não bloqueante.
- Carregar com `loadState` **antes** de renderizar os cartões.
- Se `warning` for verdadeiro, iniciar com o estado retornado e mostrar o aviso aprovado:
  "Não foi possível restaurar os dados salvos. Começando um novo prompt." Quando houver sessões
  válidas preservadas, o app mantém essas sessões e o aviso continua adequado para indicar que
  parte dos dados foi descartada.
- Não sobrescrever o armazenamento corrompido durante a inicialização. A primeira alteração
  válida do usuário grava o estado reparado.
- Restaurar sessões, conteúdo, ordem e `collapsed`; renderizar como na Etapa 2.

### 5.2 Autosave

- Após adicionar, editar título válido, editar conteúdo, colapsar/expandir, remover e alternar o
  tema, agendar a gravação com debounce de ~300 ms.
- Uma única gravação pendente por vez; cada alteração reinicia o debounce. Não gravar a cada
  tecla.
- Não gravar imediatamente após carregar dados (sem alteração do usuário).
- Em falha de `saveState`, manter o estado em memória, mostrar aviso não bloqueante e continuar
  permitindo edições. A próxima alteração tenta novamente.
- Não usar botão "Salvar".

### 5.3 Tema

- Adicionar ao cabeçalho um botão de tema, com ícone sol/lua (SVG inline ou caractere), `type`
  explícito e `aria-label` dinâmico (por exemplo, "Ativar tema escuro" / "Ativar tema claro").
- Resolver o tema com `resolveTheme(state.theme, prefersDark)`, usando
  `matchMedia('(prefers-color-scheme: dark)')` quando `state.theme` for `null`.
- Aplicar em `document.documentElement.dataset.theme` (`light`/`dark`). Aplicar antes da primeira
  pintura/da renderização da lista, evitando flash perceptível ao recarregar com uma escolha
  manual oposta ao sistema. Não adicionar scripts inline extras: o build mantém um único
  `<script>` e um único `<style>`.
- Ao alternar, definir `state.theme` explicitamente como `"light"` ou `"dark"`, aplicar
  imediatamente e agendar o autosave. A escolha manual prevalece sobre o sistema nas próximas
  aberturas.
- Não é necessário ouvir mudanças do sistema em tempo real; o tema inicial é resolvido na carga.

### 5.4 Avisos e mensagens

- Avisos de dados corrompidos e de falha de persistência devem ser não bloqueantes, legíveis e
  em pt-BR. Use o toast existente ou uma faixa discreta; não use `alert`.
- O aviso de dados corrompidos deve aparecer na inicialização; o de falha de gravação, quando
  ocorrer.
- Manter as mensagens de cópia e validação da Etapa 2.

## 6. Testes obrigatórios

Criar `tests/helpers/fake-storage.js` com storage em memória e suporte a falhas configuráveis de
leitura/gravação (por exemplo, `SecurityError` e `QuotaExceededError`). Nenhum teste pode usar o
`localStorage` real ou navegador.

`tests/persistence.test.js` deve cobrir, no mínimo:

- chave ausente → padrão, sem aviso;
- JSON válido → estado carregado;
- `getItem` lançando `SecurityError` → padrão + aviso;
- JSON inválido, versão desconhecida e topo inválido → padrão + aviso;
- sessão com campo ausente/tipo errado → descartada, válidas preservadas + aviso;
- título com slug vazio → sessão descartada + aviso;
- `theme` inválido → `null` sem aviso;
- `collapsed` ausente/não booleano → `false` sem aviso;
- `saveState` grava a chave e o JSON versionado sem a tag derivada;
- `QuotaExceededError` e `SecurityError` em `setItem` → retorna falha sem lançar;
- após falha de gravação, uma nova chamada com storage recuperado grava com sucesso;
- nenhuma mutação indevida do estado de entrada.

Atualizar `tests/domain.test.js` se `resolveTheme` ainda não estiver coberto. Atualizar
`tests/build.test.js` para o botão de tema e o shell desta etapa, mantendo as verificações de
CSP/determinismo. Atualizar `tests/security.test.js` se necessário.

Não adicionar dependências nem testes de UI/E2E; a verificação formal de UI continua no roteiro
humano.

## 7. Fora do escopo e proibições

- Drag-and-drop/reordenação por arrastar, polimento final e testes de acessibilidade finais
  (Etapa 4).
- Mobile, aninhamento, markdown, PWA, múltiplos prompts, importação/exportação, undo, atalhos ou
  sincronização entre abas.
- Novas dependências, rede, telemetria, CDNs ou recursos externos.
- `innerHTML`/`outerHTML`/`insertAdjacentHTML`/`document.write`, `eval`, `new Function`,
  atributos de evento inline ou `style=""` inline.
- Editar `dist/` manualmente, enfraquecer gates/testes, fazer push/merge/rebase ou commitar fora
  da branch da etapa ou com gate falhando.

### Política de Git

- **Git:** trabalhe numa branch própria da etapa (`etapa-03`). Ao concluir com todos os gates
  passando, substitua o estado em `PROGRESS.md`, acrescente a entrada em `docs/historico.md` e
  faça o commit (um ou mais, padrão convencional, citando IDs de requisitos). Nunca commite com
  gate falhando nem desative testes para passar. Não faça push, merge nem rebase: isso é decisão
  do usuário. Ao terminar, deixe a árvore de trabalho limpa e informe o hash do commit.
- A branch `etapa-03` parte de `main`, que deve conter a Etapa 2 aprovada no M1 e integrada pelo
  usuário. Se o M1 não estiver aprovado/registrado ou a etapa anterior não estiver na base, pare
  e peça decisão; não faça merge.
- Use Conventional Commits em pt-BR (`feat:`, `fix:`, `test:`, `docs:`, `refactor:`, `chore:`),
  citando os IDs de requisitos no assunto ou no corpo. Exemplo:
  `feat(persistence): adiciona autosave e restauração (RF-12, RF-13, RF-14)`.
- Faça commits pequenos e coerentes; o commit final inclui o `PROGRESS.md` substituído e a entrada
  em `docs/historico.md`. Rode `npm run ci` antes de cada commit; o hook de pre-commit também
  executa os gates.
- Não faça push, merge, rebase, tag ou force-push. A integração da branch é decisão do usuário.
- Ao terminar, `git status --short` deve estar vazio. Informe a branch e o hash curto do commit
  final (`git rev-parse --short HEAD`).

## 8. Gates, relatório e parada

Rodar:

```sh
npm run ci
```

Todos os testes, o lint, a formatação e o build devem passar. Corrigir a causa de qualquer falha.

Substitua o estado em `PROGRESS.md` com a Etapa 3 (concluída; aguardando aprovação), sem hashes,
contagens, listas de arquivos ou detalhes de implementação, e acrescente a entrada curta em
`docs/historico.md` (entrega, commit, data e status da aprovação). Faça o commit final na branch
`etapa-03` com os gates verdes e a árvore limpa. Apresente um relatório curto em pt-BR com:

1. Resumo e requisitos cobertos (RF-12 a RF-14, RNF-08, CS-03).
2. Gates executados e resultado.
3. Branch, hash do commit final e árvore limpa.
4. Como validar manualmente restauração e tema, se desejar.
5. Riscos/pendências e confirmação de que o fora do escopo ficou intocado.

**Pare e peça aprovação.** Não inicie a Etapa 4 sem um "aprovado" explícito do usuário.
