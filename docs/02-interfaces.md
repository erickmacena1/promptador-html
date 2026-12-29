# 02 — Interfaces: promptador-html

- **Versão:** 1.2
- **Data:** 2026-12-29
- **Status:** aprovada
- **Referência:** `docs/01-especificacao.md` v1.4

## 1. Plataforma e contexto de uso

- Aplicação web de **página única**, em português do Brasil, para **desktop e mobile**.
- Executada localmente ao abrir o arquivo no navegador; sem servidor e sem internet.
- Um único workspace/prompt por navegador.
- Navegadores-alvo: Chrome, Edge e Firefox recentes; Safari em best-effort; mobile Android com prioridade.

## 2. Jornadas de usuário

### J-01 — Montar um prompt do zero

1. Abre a página; vê o estado vazio com a instrução de adicionar a primeira sessão.
2. Digita o título na barra de adição; recebe sugestões de títulos já usados, se houver.
3. Clica em "Adicionar" ou pressiona Enter; a sessão surge no fim da lista, com foco no conteúdo.
4. Escreve o conteúdo; o autosave grava a cada alteração.
5. Repete para as demais sessões.
6. Reordena arrastando pelo handle (mouse) ou usando botões de seta (mobile).
7. Clica em "Copiar resultado" e vê a confirmação "Copiado!".

### J-02 — Retomar e editar um prompt salvo

1. Abre a página; sessões, ordem, colapso e tema são restaurados.
2. Edita títulos e conteúdos; a tag é recalculada e o autosave grava.
3. Colapsa sessões para navegar; o estado persiste.
4. Copia a saída atualizada.

### J-03 — Reordenar e remover

1. Reordena arrastando pelo handle (mouse) ou usando botões de seta (mobile); a ordem é persistida.
2. Ao remover, confirma a ação; a sessão é apagada do estado e do armazenamento.

### J-06 — Instalar como PWA

1. Acessa a versão publicada (HTTPS) com manifest e service worker.
2. Usa o mecanismo de instalação do navegador (ex.: "Adicionar à tela inicial").
3. A versão instalada abre e funciona offline (cache local).

### J-04 — Alternar o tema

1. Clica no botão de tema no cabeçalho; a interface alterna entre claro e escuro.
2. A escolha é persistida e prevalece sobre a preferência do sistema nas próximas aberturas.

### J-05 — Primeiro uso / dados corrompidos

1. Sem dados salvos, vê o estado vazio.
2. Se o `localStorage` estiver corrompido, a página inicia vazia e mostra um aviso discreto.

## 3. Tela única — Promptador

```text
┌──────────────────────────────────────────────────────────┐
│ Promptador                          [tema]   [Copiar]    │
│                                                          │
│ [ Título da nova sessão...                ] [+ Adicionar]│
│                                                          │
│ ⠿  ▾  [ Vaga 1                ]  vaga_1          [Remover]│
│     ┌──────────────────────────────────────────────────┐ │
│     │ Conteúdo da sessão...                            │ │
│     └──────────────────────────────────────────────────┘ │
│                                                          │
│ ⠿  ▾  [ A seguir              ]  a_seguir        [Remover]│
│     ┌──────────────────────────────────────────────────┐ │
│     │ Conteúdo...                                      │ │
│     └──────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────┘
```

### 3.1 Cabeçalho

- Logo/ícone (RF-17) à esquerda do título; gerado via prompt de IA, integrado como SVG inline.
- Título "Promptador" à esquerda.
- Botão de alternância de tema (ícone sol/lua) com `aria-label` dinâmico.
- Botão primário "Copiar resultado"; desabilitado quando nenhuma sessão tem conteúdo, com dica "Nada para copiar".

### 3.2 Barra de adição

- Campo de título com placeholder "Título da nova sessão".
- Sugestões via `datalist` com os títulos já usados, únicos e sem diferenciar maiúsculas/minúsculas.
- Botão "Adicionar"; Enter no campo também adiciona.
- Validação: título vazio ou cujo slug resulte vazio não é adicionado; mensagem "Informe um título com pelo menos uma letra ou número."
- Após adicionar, o foco vai para o conteúdo da nova sessão, que entra no fim da lista.

### 3.3 Cartão de sessão

- **Handle** de arrastar (⠿) com rótulo acessível.
- **Colapsar/expandir** (chevron) com `aria-expanded`; quando colapsado, apenas o cabeçalho do cartão fica visível.
- **Título** editável inline; a tag é recalculada ao digitar.
- **Etiqueta da tag** em fonte monoespaçada (ex.: `vaga_1`), refletindo a regra de slug.
- **Remover** (ícone lixeira) com confirmação antes de apagar.
- **Conteúdo** em `textarea` multilinha, com placeholder "Escreva o conteúdo desta sessão…".
- **Setas de reordenação** (mobile, RF-05/RNF-09): botões ↑/↓ como alternativa ao arrastar; acessíveis por teclado.
- Título inválido durante a edição: a etiqueta mostra "título inválido"; ao sair do campo, o último título válido é restaurado.

### 3.4 Lista, estado vazio e responsividade

- Lista vertical na ordem exibida, que é a ordem usada na cópia.
- Estado vazio: "Nenhuma sessão ainda. Adicione a primeira acima."
- Em viewports de até `30rem`, o cabeçalho do cartão compacta e a etiqueta da tag vai para uma segunda linha; o handle é oculto em `pointer: coarse` e as setas são ocultas em `pointer: fine`.
- Em `pointer: coarse` (mobile), as setas ficam visíveis e o handle é oculto; em `pointer: fine` (desktop), o handle fica visível e as setas são ocultas.

### 3.5 Interações

- **Adicionar:** insere no fim; autosave.
- **Editar:** autosave com debounce curto.
- **Reordenar:** arrastar pelo handle com indicador de destino (mouse) ou usar setas (mobile); ordem persistida.
- **Colapsar/expandir:** estado persistido por sessão.
- **Remover:** confirmação nativa do navegador ("Remover a sessão \"{título}\"? Esta ação não pode ser desfeita."); sem undo.
- **Copiar:** gera o texto, usa Clipboard API com fallback por `textarea`/`execCommand`; exibe "Copiado!" por cerca de 2 s ou mensagem de erro.
- **Tema:** aplica variáveis CSS no elemento raiz; alternância persistida.

### 3.6 Rodapé

- Atribuição discreta ao usuário: link de texto com rótulo "GitHub" para o repositório, no rodapé da página.
- Conteúdo estático; sem dados do usuário.

## 4. Estados e mensagens

| Estado | Comportamento / mensagem |
| --- | --- |
| Sem sessões | "Nenhuma sessão ainda. Adicione a primeira acima." |
| Título inválido | "Informe um título com pelo menos uma letra ou número." (barra) / etiqueta "título inválido" (edição) |
| Copiar sem conteúdo | Botão desabilitado; dica "Nada para copiar". |
| Cópia com sucesso | "Copiado!" por ~2 s. |
| Cópia com erro | "Não foi possível copiar. Tente novamente." |
| Remoção | Confirmação nativa do navegador. |
| Dados corrompidos | Aviso discreto "Não foi possível restaurar os dados salvos. Começando um novo prompt." e estado vazio. |
| Armazenamento indisponível | Aviso discreto "Não foi possível acessar o armazenamento local. As alterações não serão salvas." por ~6 s; edição continua em memória. |
| Falha ao salvar | Aviso discreto "Não foi possível salvar as alterações. O prompt continua nesta sessão." por ~6 s; a próxima alteração tenta gravar novamente. |
| Tema | Claro/escuro, persistido; inicial segue `prefers-color-scheme`. |

## 5. Identidade visual

- Estilo minimalista, inspirado em editores de código; cartões com borda sutil e cantos de 8 px.
- UI em sans-serif do sistema; tags e trechos técnicos em monoespaçada.
- Contraste legível, foco visível e layout de uma coluna com largura máxima confortável (~900 px).

Paleta (variáveis CSS):

| Papel            | Claro     | Escuro    |
| ---------------- | --------- | --------- |
| Fundo            | `#f7f7f8` | `#0d1117` |
| Superfície       | `#ffffff` | `#161b22` |
| Texto            | `#1f2328` | `#e6edf3` |
| Texto secundário | `#6b7280` | `#8b949e` |
| Borda            | `#d0d7de` | `#30363d` |
| Destaque         | `#2563eb` | `#58a6ff` |

## 6. Acessibilidade

- Campos com `label` associado (visualmente oculto quando necessário) e botões com `aria-label`.
- Navegação por teclado para adicionar, editar, colapsar, remover e copiar.
- Reordenação por arrastar é feita com mouse no desktop; no mobile, os botões de seta são acessíveis por teclado. Reordenação por teclado no desktop fica para o futuro.
- Foco visível em todos os controles.

## 7. Rastreabilidade

| Interface / jornada                          | Requisitos                 |
| -------------------------------------------- | -------------------------- |
| Barra de adição e sugestões                  | RF-01, RF-08, RF-09, RF-15 |
| Cartão: título e tag                         | RF-02, RF-08, RF-11        |
| Cartão: conteúdo                             | RF-03, RF-10, RF-11        |
| Cartão: colapsar/expandir                    | RF-06, RF-12, RF-14        |
| Lista e arrastar                             | RF-05, RF-12               |
| Remover                                      | RF-04, RF-12               |
| Copiar resultado                             | RF-07, RF-10, RF-11, RF-15 |
| Tema                                         | RF-12, RF-13, RF-14        |
| Restauração e tolerância a dados corrompidos | RF-14, RNF-08              |
| Responsividade mobile                        | RF-16                      |
| Logo/ícone                                   | RF-17                      |
| Atribuição                                   | RF-18                      |
| Instalação PWA                               | RF-19                      |
| Reordenar com setas (mobile)                 | RF-05, RNF-09              |
