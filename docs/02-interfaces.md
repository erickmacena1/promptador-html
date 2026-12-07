# 02 — Interfaces: promptador-html

- **Versão:** 1.1 (delta do ciclo de evolução)
- **Data:** 2026-12-07
- **Status:** aprovada (Fase 2); v1.1 registra o delta do ciclo de evolução, sem alterar interfaces anteriores sem novo aprovação.
- **Referência:** `docs/01-especificacao.md` v1.3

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

### J-06 — Instalar como PWA (prioridade última)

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

### 3.4 Lista e estado vazio

- Lista vertical na ordem exibida, que é a ordem usada na cópia.
- Estado vazio: "Nenhuma sessão ainda. Adicione a primeira acima."

### 3.5 Interações

- **Adicionar:** insere no fim; autosave.
- **Editar:** autosave com debounce curto.
- **Reordenar:** arrastar pelo handle com indicador de destino (mouse) ou usar setas (mobile); ordem persistida.
- **Colapsar/expandir:** estado persistido por sessão.
- **Remover:** confirmação nativa do navegador no MVP ("Remover a sessão \"{título}\"? Esta ação não pode ser desfeita."); sem undo.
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
- Reordenação por arrastar é feita com mouse nesta versão (alternativa por teclado fica para o futuro); no mobile, setas acessíveis por teclado.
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

## 8. Prompt para ferramenta de UI com IA — Tela única

```text
Crie uma aplicação web de página única em HTML, CSS e JavaScript puro, sem frameworks, sem etapa de build e sem dependências externas. Deve funcionar offline ao abrir o arquivo localmente. Interface em português do Brasil, para desktop e mobile (Android), com tema claro e escuro.

Objetivo: montar prompts estruturados em sessões (blocos de título + conteúdo), reordenáveis por arrastar ou por setas (mobile), e copiar o resultado como tags HTML.

Layout em uma coluna, largura máxima de 900px; mobile: ~100% com padding lateral; viewport mínima suportada ~320 px, sem scroll horizontal:
- Cabeçalho: logo/ícone (gerado via IA, SVG inline) + título "Promptador" à esquerda; à direita, botão de alternância de tema (ícone sol/lua) e botão primário "Copiar resultado".
- Rodapé: atribuição discreta com link de texto "GitHub" para o repositório; sem dados do usuário.
- Barra de adição: campo "Título da nova sessão", com sugestões (datalist) dos títulos já usados, e botão "Adicionar". Enter no campo também adiciona.
- Lista vertical de cartões de sessão.

Cada cartão:
- Handle de arrastar (⠿), botão colapsar/expandir (chevron), campo de título editável, etiqueta monoespaçada com a tag gerada (ex.: "Vaga 1" → vaga_1) e botão remover (lixeira); no mobile, botões de seta (↑/↓) como alternativa ao arrastar.
- Corpo expansível com textarea de conteúdo, placeholder "Escreva o conteúdo desta sessão…".
- Quando colapsado, apenas o cabeçalho do cartão fica visível.

Comportamentos:
1. Adicionar exige título com slug não vazio; caso contrário, mostre "Informe um título com pelo menos uma letra ou número." e não adicione. Após adicionar, foque o textarea de conteúdo da nova sessão.
2. Slug do título: minúsculas; sem acentos; pontuação removida; espaços viram "_"; underscores repetidos são colapsados; prefixo "s_" se o resultado começar com dígito. Exemplos: "Vaga 1" → vaga_1; "Ação & Reação" → acao_reacao; "1º Passo" → s_1_passo. A etiqueta atualiza ao digitar. Se o título ficar inválido durante a edição, mostre "título inválido" e restaure o último título válido ao sair do campo.
3. Arrastar pelo handle (mouse) ou usar setas (mobile) reordena; persista a ordem.
4. Remover pede confirmação nativa do navegador; sem desfazer.
5. Autosave em localStorage a cada alteração: sessões (título, conteúdo, ordem), estado de colapso e tema. Sem botão salvar. Ao abrir, restaure tudo.
6. Tema inicial segue prefers-color-scheme; a alternância manual persiste e prevalece.
7. "Copiar resultado" fica desabilitado se nenhuma sessão tiver conteúdo; caso contrário, gera uma tag por sessão, em blocos multilinha:

<tag>
conteúdo
</tag>

Separados por exatamente uma linha em branco, na ordem visual, omitindo sessões com conteúdo vazio ou só espaços. O conteúdo é copiado literalmente, sem escaping de <, > e &. Use a Clipboard API com fallback por textarea e execCommand. Mostre "Copiado!" por cerca de 2 segundos ou uma mensagem de erro.
8. Estado vazio: "Nenhuma sessão ainda. Adicione a primeira acima."
9. Dados corrompidos no localStorage: inicie vazio e mostre "Não foi possível restaurar os dados salvos. Começando um novo prompt."

Estilo: minimalista, inspirado em editores de código. Cartões com borda sutil e cantos de 8px. Sans-serif do sistema para a UI; monoespaçada para tags. Contraste acessível e foco visível.

Paleta:
- Tema claro: fundo #f7f7f8; superfície #ffffff; texto #1f2328; secundário #6b7280; borda #d0d7de; destaque #2563eb.
- Tema escuro: fundo #0d1117; superfície #161b22; texto #e6edf3; secundário #8b949e; borda #30363d; destaque #58a6ff.

Acessibilidade: labels associados, aria-labels nos botões, navegação por teclado nos controles e foco visível. Não implemente responsividade mobile, aninhamento de sessões, markdown, múltiplos documentos ou PWA.
```

## 9. Decisões e pendências desta fase

- **Q-01 resolvida:** remoção com confirmação nativa do navegador.
- **Q-02 resolvida:** botão copiar desabilitado quando não há conteúdo.
- **Q-03 resolvida:** layout de lista vertical de cartões, com etiqueta da tag visível.
- **Pendente (Fase 3/4):** detalhes do fallback de clipboard e da entrega em arquivo único.
- **Pendente (Fase 5):** tratamento de erro de quota do `localStorage`.
