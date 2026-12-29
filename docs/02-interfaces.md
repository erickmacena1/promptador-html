# 02 — Interfaces: promptador-html

- **Versão:** 2.0
- **Data:** 2026-12-29
- **Status:** em revisão
- **Referência:** `docs/01-especificacao.md` v1.6; `docs/design/estilo-base.md` v2.0

## 1. Plataforma e contexto de uso

- Aplicação web de **página única**, em português do Brasil, para **desktop e mobile Android**, com a mesma prioridade.
- Executada localmente ao abrir o arquivo no navegador (`file://`), publicada no GitHub Pages (HTTPS) e instalável como PWA (Chrome Android e desktop) com funcionamento offline.
- Um único workspace/prompt por navegador; dados no `localStorage` da origem.
- Navegadores-alvo: Chrome, Edge e Firefox recentes; Safari em best-effort.
- Tema claro e escuro; interface minimalista "folha de prova" definida em `docs/design/estilo-base.md`.

## 2. Jornadas de usuário

### J-01 — Montar um prompt do zero

1. Abre a página; vê o estado vazio com o slot tracejado e a instrução de adicionar a primeira sessão.
2. Digita o título na barra de adição; recebe sugestões de títulos já usados, se houver.
3. Clica em "Adicionar" ou pressiona Enter; a sessão surge no fim da lista, com foco no conteúdo.
4. Escreve o conteúdo; o autosave grava a cada alteração.
5. Repete para as demais sessões.
6. Reordena arrastando pelo handle (mouse) ou usando botões de seta (mobile).
7. Clica em "Copiar resultado" e vê o aviso "Copiado!".

### J-02 — Retomar e editar um prompt salvo

1. Abre a página; sessões, ordem, colapso e tema são restaurados.
2. Edita títulos e conteúdos; a tag é recalculada e o autosave grava.
3. Colapsa sessões para navegar; o estado persiste.
4. Copia a saída atualizada.

### J-03 — Reordenar e remover

1. Reordena arrastando pelo handle (mouse) ou usando botões de seta (mobile); a ordem é persistida.
2. No ponteiro (mouse ou toque), pressiona e segura a lixeira por 600 ms com anel de progresso; completar remove a sessão imediatamente, sem desfazer.
3. Por teclado ou tecnologia assistiva, a lixeira abre a confirmação nativa do navegador antes de remover.

### J-04 — Alternar o tema

1. No desktop, clica no botão de tema no cabeçalho; no mobile, abre "Mais opções" e aciona o item de tema.
2. A interface alterna entre claro e escuro; o rótulo acessível indica a ação ("Alternar para tema escuro" / "Alternar para tema claro").
3. A escolha é persistida e prevalece sobre a preferência do sistema nas próximas aberturas.

### J-05 — Primeiro uso / dados corrompidos

1. Sem dados salvos, vê o estado vazio.
2. Se o `localStorage` estiver corrompido, a página inicia vazia e mostra um aviso discreto.

### J-06 — Instalar como PWA

1. Acessa a versão publicada (HTTPS) com manifest e service worker.
2. Quando o navegador permitir a instalação, vê o botão "Instalar app" (no cabeçalho no desktop ou no menu "Mais opções" no mobile) e pode acioná-lo; o mecanismo de instalação do navegador (ex.: "Adicionar à tela inicial") continua disponível.
3. A versão instalada abre e funciona offline (cache local cache-first).
4. Uma nova versão publicada é aplicada automaticamente na próxima abertura/recarga, sem aviso na interface.

## 3. Tela única — Promptador

```text
Desktop (>=48rem) — tema claro de referência:
┌──────────────────────────────────────────────────────────────┐
│ [marca] Promptador      GitHub  [Instalar app]  [tema]  [Copiar resultado] │
├──────────────────────────────────────────────────────────────┤
│  [ Título da nova sessão...                  ] [ + Adicionar ] │
│  (erro de título aparece abaixo do campo, em Ferrugem)         │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │ ⠿  ▾  [ Vaga 1                ]  vaga_1            [lixeira] │ │
│  │ ┌──────────────────────────────────────────────────────┐ │ │
│  │ │ Conteúdo da sessão...                                │ │ │
│  │ └──────────────────────────────────────────────────────┘ │ │
│  └──────────────────────────────────────────────────────────┘ │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │ ⠿  ▾  [ Ação & Reação         ]  acao_reacao        [lixeira] │ │
│  └──────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────┘

Mobile (<48rem):
┌──────────────────────────────────────┐
│ [marca]        [Copiar resultado] [⋯] │
│                         (Nada para copiar)│
│ [ Título da nova sessão          ]   │
│ [ + Adicionar                      ] │
│ ┌──────────────────────────────────┐ │
│ │  ▾  Vaga 1               [lixeira] │ │
│ │  vaga_1                    ↑   ↓  │ │
│ │ ──────────────────────────────── │ │
│ │  Conteúdo da sessão...           │ │
│ └──────────────────────────────────┘ │
└──────────────────────────────────────┘
```

### 3.1 Cabeçalho

- **Desktop (`>=48rem`):** barra fixa de 64 px, fundo Papel sólido, régua inferior de 1 px em Régua e conteúdo alinhado à coluna máxima de `48rem` com padding lateral de 24 px. À esquerda, marca de 28 px e "Promptador" em 18 px/700. À direita, nesta ordem: link de texto "GitHub" (14 px, Grafite, sublinhado, alvo de 36 px), botão fantasma "Instalar app" (ícone de download, 36 px de altura), botão de ícone de tema sol/lua (36×36, `aria-label` dinâmico "Alternar para tema escuro/claro") e botão primário "Copiar resultado" (40 px de altura, fundo Tinta, texto Papel, ícone de copiar, 15 px/600).
- **Mobile (`<48rem`):** barra fixa de 56 px, padding lateral de 16 px, uma única linha. À esquerda, marca de 24 px (o nome "Promptador" em 16 px/700 aparece a partir de `24rem` e fica oculto visualmente abaixo disso, preservando o nome acessível do produto). À direita, botão primário compacto "Copiar resultado" (44 px de altura em `pointer: coarse`, 40 px em `pointer: fine`, padding horizontal de 12 px, 14 px/600, ícone de 18 px) e gatilho de ícone "⋯" de 44×44 (folha Folha, borda 1 px Régua, raio 8 px, ícone Tinta; `aria-label="Mais opções"`, `aria-haspopup` e `aria-expanded`).
- **Gatilho do menu aberto:** borda Grafite, fundo Papel e ícone Tinta-verde; o cabeçalho não muda de altura.
- **"Copiar resultado" habilitado:** fundo Tinta, texto Papel, ícone de copiar; hover escurece levemente a Tinta no claro e clareia no escuro (sem cor nova); foco com contorno de 2 px em Tinta-verde e deslocamento de 2 px.
- **"Copiar resultado" desabilitado:** fundo Folha, borda 1 px Grafite, texto e ícone Grafite, cursor impedido; a dica "Nada para copiar" aparece em 14 px Grafite à esquerda do botão no desktop e em linha discreta alinhada à direita logo abaixo do cabeçalho no mobile (não fixa, 8 px de margem superior), visível somente enquanto o botão estiver desabilitado.
- **"Instalar app":** aparece apenas quando o navegador permite a instalação; fica oculto quando já instalado ou sem suporte, sem reservar espaço nem criar mensagens; no desktop é botão fantasma de 36 px, no mobile é linha do menu (RF-19, CS-07).
- **"GitHub":** link de texto com rótulo exato "GitHub", cor Grafite, sublinhado com deslocamento de 2 px, sem ícone; no desktop fica no cabeçalho, no mobile no menu "Mais opções"; abre `https://github.com/erickmacena1/promptador-html` em nova aba com `rel="noopener noreferrer"`; **não há barra de rodapé** (RF-18).

### 3.2 Menu "Mais opções" (mobile, `<48rem`)

- Painel ancorado logo abaixo do cabeçalho, alinhado à direita e deslocado 16 px da borda; largura `min(16.5rem, calc(100vw - 2rem))` (264 px em 320 px); altura máxima `calc(100vh - 72px)` com rolagem interna se necessário; fundo Folha, borda 1 px Régua, raio 10 px, padding 6 px e sombra discreta; sem scrim e sem alterar o cabeçalho.
- **Tarja de identidade:** linha de 40 px com marca de 20 px e "Promptador" em 14 px/700 Tinta, separada por régua de 1 px em Régua.
- **Itens de ação:** linhas de 44 px de altura, raio 8 px, padding horizontal de 12 px, ícone inline de 20 px em Grafite e rótulo em 15 px/500 Tinta; fundo Papel no hover e no foco; foco com contorno interno de 2 px em Tinta-verde. Ordem: tema (ícone do tema de destino + rótulo dinâmico "Alternar para tema escuro" ou "Alternar para tema claro"), "Instalar app" (ícone de download; só quando permitido) e, após régua de 1 px em Régua, "GitHub" como link de texto sublinhado em Grafite, sem ícone.
- Se "Instalar app" estiver oculto, a régua permanece separando o tema do "GitHub", sem espaço vazio extra.
- **Comportamento:** abrir leva o foco ao primeiro item; ↑/↓ e Home/End percorrem os itens; Enter/Espaço acionam; Esc fecha e devolve o foco ao gatilho; acionar um item fecha o menu (o link "GitHub" abre em nova aba); tocar ou clicar fora fecha. A abertura anima opacidade e deslocamento de 4 px em 120 ms, removidos em `prefers-reduced-motion`.

### 3.3 Barra de adição

- Container na mesma coluna do conteúdo; campo "Título da nova sessão" com rótulo visualmente oculto associado e placeholder igual, 16 px, texto Tinta, fundo Folha, borda 1 px Grafite, raio 8 px, altura de 44 px em `pointer: coarse` e 40 px em `pointer: fine`; foco com contorno de 2 px em Tinta-verde e deslocamento de 2 px; sugestões pelo `datalist` nativo com os títulos já usados, únicos e sem diferenciar maiúsculas/minúsculas (o menu do datalist é do navegador e não é estilizado).
- Botão secundário "Adicionar" com ícone de mais, fundo Folha, borda 1 px Grafite, texto Tinta 15 px/600 (14 px/600 no mobile), altura de 44 px em `pointer: coarse` e 40 px em `pointer: fine`; hover com fundo Papel; foco de 2 px em Tinta-verde.
- Em `>=30rem`, campo e botão ficam lado a lado com 8 px de intervalo e o campo ocupa o espaço restante; abaixo de `30rem`, empilham em largura total com 8 px de intervalo.
- Enter no campo e clique em "Adicionar" adicionam a sessão no fim da lista, com foco no conteúdo da nova sessão; título vazio ou de slug vazio não é adicionado e exibe, abaixo do campo, ícone de alerta e a mensagem exata `Informe um título com pelo menos uma letra ou número.` em 14 px Ferrugem, com borda do campo em Ferrugem e `aria-describedby`/região de aviso preservados (RF-01, RF-08, RF-09).

### 3.4 Cartão de sessão

- **Lista:** vertical, com 12 px de intervalo entre cartões, na mesma largura da coluna; suporta 50 sessões sem mudança de ritmo, altura ou degradação visual (rolagem vertical natural).
- **Cartão em repouso:** fundo Folha, borda 1 px Régua, raio 10 px, sem sombra; cabeçalho separado do corpo por régua de 1 px em Régua; colapsado exibe somente o cabeçalho.
- **Cabeçalho no desktop (`>=48rem`):** uma linha com altura mínima de 52 px e padding 8 px 12 px; handle de 6 pontos (32×36 px, Grafite, cursor grab/grabbing, só em `pointer: fine`, rótulo acessível "Arraste para reordenar com o mouse"), botão de colapsar/expandir (chevron 36×36, ícone 20 px), título editável inline (16 px/600 Tinta, fundo transparente, sem caixa, `flex: 1`, largura mínima 0), etiqueta da tag, setas ↑/↓ de 44×44 somente se `pointer: coarse` (antes da lixeira) e lixeira (36×36 em fine, 44×44 em coarse); intervalos de 8 px.
- **Cabeçalho no mobile (`<48rem`):** duas linhas com padding 10 px 12 px; primeira linha: handle (somente se `pointer: fine`, como no zoom 200% em desktop), chevron, título inline e lixeira; segunda linha: etiqueta da tag à esquerda e setas ↑/↓ de 44×44 à direita (somente se `pointer: coarse`). Em `pointer: coarse` o handle não aparece; em `pointer: fine` as setas não aparecem.
- **Chevron:** aponta para baixo quando expandido e para a direita quando colapsado, com `aria-expanded` e rótulo "Recolher sessão"/"Expandir sessão"; rotação de 120 ms respeita `prefers-reduced-motion`; estado de colapso persistido por sessão.
- **Título inline:** edita o título e recalcula a tag a cada digitação; ao sair do campo com título inválido, restaura o último título válido; foco visível em Tinta-verde; durante a edição inválida, a sublinha do campo fica Ferrugem.
- **Etiqueta da tag:** chip monoespaçado 13 px/500, texto Tinta-verde, fundo Papel, borda 1 px Régua, raio 4 px, padding 2 px 8 px; no desktop usa no máximo 12 rem com reticências; no mobile ocupa a segunda linha e pode truncar. Título inválido durante a edição troca o conteúdo para o texto exato `título inválido`, em Ferrugem com borda Ferrugem.
- **Corpo:** `textarea` com largura total, fundo transparente, borda superior 1 px Régua, padding 12 px 16 px 16 px e altura mínima de 8 rem; 16 px/400 Tinta com entrelinha 1,6; placeholder `Escreva o conteúdo desta sessão…` em Grafite; sem redimensionamento horizontal, mantendo o redimensionamento vertical permitido no desktop; o conteúdo é copiado literalmente sem escaping e sessões com conteúdo vazio não entram na saída.
- **Lixeira:** ícone de 20 px, em Grafite em repouso; hover/foco com fundo Papel e ícone Tinta; rótulo acessível "Remover sessão" e descrição/título "Segure para remover"; comportamento em §3.6.

### 3.5 Reordenação e arraste

- **Desktop (`pointer: fine`):** arrastar pelo handle (6 pontos) com o cartão elevado: borda 1 px Tinta-verde e sombra discreta; o destino é indicado por uma linha de 3 px em Tinta-verde, com raio 4 px e largura da lista, entre os cartões; sem setas; soltar aplica a ordem visual e persiste (RF-05, RF-12).
- **Mobile e demais `pointer: coarse`:** setas ↑/↓ de 44×44 com ícone de 20 px Tinta, fundo transparente, raio 8 px, hover/foco em Papel e anel de foco Tinta-verde; sem handle; a ordem é persistida (RF-05, RF-12, RNF-09).
- Reordenação por teclado no desktop permanece fora do escopo; o estado de arraste usa cor e forma conforme `docs/design/estilo-base.md`.

### 3.6 Remoção por pressão contínua

- No ponteiro (mouse ou toque), pressionar a lixeira inicia uma contagem visual de **600 ms**; durante a pressão, um anel de progresso de 2 px em Ferrugem preenche ao redor do ícone de 20 px (trilha em Régua) e o ícone passa para Ferrugem; soltar antes de completar, mover mais de 8 px, rolar a página ou receber `pointercancel` cancela e restaura o estado de repouso sem remover.
- Completar a pressão remove a sessão imediatamente, sem diálogo nativo e sem desfazer; não há vibração; o menu de contexto e a seleção de texto são suprimidos apenas nesse botão no toque.
- Teclado e tecnologia assistiva mantêm o caminho acessível: Enter/Espaço (ou ativação sem ponteiro) abre a confirmação nativa atual do navegador com a mensagem `Remover a sessão "{título}"? Esta ação não pode ser desfeita.`; a descrição `Segure para remover` fica disponível por `title`/descrição acessível no botão.

### 3.7 Estado vazio, cópia e avisos

- **Sem sessões:** a lista é substituída por um slot tracejado com a mesma largura dos cartões, borda 1 px tracejada em Régua, fundo Folha, raio 10 px, altura mínima de 8 rem (7 rem em mobile) e padding 24 px 16 px, com a mensagem exata `Nenhuma sessão ainda. Adicione a primeira acima.` centralizada em 16 px Grafite; sem ilustração.
- **Aviso/toast:** fixo na parte inferior central, acima da área segura (`env(safe-area-inset-bottom)`), largura máxima de `26rem`, largura `calc(100vw - 2rem)` no mobile, fundo Folha, borda 1 px Grafite, raio 10 px, sombra discreta, padding 12 px 14 px, ícone de 20 px (check em Tinta-verde para sucesso; alerta em Ferrugem para erro) e texto em 14 px/500 Tinta com quebra de linha; não é clicável e não bloqueia o conteúdo (`pointer-events: none`); sem botão de fechar.
- Mensagens preservadas: `Copiado!` (~2 s), `Não foi possível copiar. Tente novamente.`, `Não foi possível restaurar os dados salvos. Começando um novo prompt.`, `Não foi possível acessar o armazenamento local. As alterações não serão salvas.` (~6 s) e `Não foi possível salvar as alterações. O prompt continua nesta sessão.` (~6 s); a região `aria-live` existente é preservada e cada aviso combina ícone, cor e texto.

### 3.8 PWA: instalação, offline e atualização

- `dist/index.html` (GitHub Pages) referencia `manifest.webmanifest`, favicon e ícones locais e registra o service worker apenas em contexto seguro (HTTP/HTTPS); em `file://` o registro é ignorado sem erro e o app continua funcionando offline como arquivo local.
- `dist/promptador.html` é a cópia autocontida para baixar/compartilhar, sem referências PWA externas (ADR-007).
- O service worker usa estratégia cache-first para o app shell local, com cache versionado por build e limpeza de caches antigos no `activate`; a atualização entra na próxima abertura/recarga, sem aviso.
- O botão "Instalar app" aparece quando o navegador permite a instalação (evento de instalação disponível), fica oculto quando já instalado (modo standalone) ou sem suporte e não exibe mensagens novas; acioná-lo abre o prompt nativo de instalação.

### 3.9 Tamanhos, pontos de quebra e densidade

| Condição | Cabeçalho | Barra de adição | Cartão | Outros |
| --- | --- | --- | --- | --- |
| `<24rem` (320–383 px) | 56 px, marca de 24 px sem wordmark, "Copiar resultado" e gatilho 44×44 | Empilhada | 2 linhas, tag na 2ª linha, setas em coarse, sem handle | Container com padding 16 px; sem rolagem horizontal |
| `24rem–29.99rem` (384–479 px) | 56 px, marca + "Promptador" + ações compactas | Empilhada | 2 linhas | Sem rolagem horizontal |
| `30rem–47.99rem` (480–767 px) | 56 px compacto com menu | Lado a lado | 2 linhas | Padding lateral 24 px |
| `>=48rem` (768 px+) | 64 px desktop, ações inline | Lado a lado | 1 linha; handle em fine, setas em coarse | Container máx. 48 rem centralizado |
| Desktop 1280×800 | 64 px | Linha | Linha | Padding 24 px |
| Desktop 1920×1080 | 64 px | Linha | Linha | Coluna limitada a 48 rem; lista longa estável |
| Zoom 200% (1280×800 → viewport 640×400) | 56 px compacto com menu | Lado a lado (`>=30rem`) | 2 linhas em `<48rem`; handle visível por `pointer: fine`; sem setas | Sem rolagem horizontal |
| Mobile 320×640 (2x) | 56 px | Empilhada | 2 linhas; setas visíveis; sem handle | Área de toque 44 px; sem rolagem horizontal |

### 3.10 Interações

- **Adicionar:** insere no fim; autosave; foco no conteúdo.
- **Editar:** autosave com debounce curto (300 ms).
- **Reordenar:** arrastar pelo handle com indicador de destino (mouse) ou setas (mobile); ordem persistida.
- **Colapsar/expandir:** estado persistido por sessão.
- **Remover:** pressão contínua de 600 ms no ponteiro ou confirmação nativa por teclado/tecnologia assistiva; sem undo.
- **Copiar:** gera o texto, usa Clipboard API com fallback por `textarea`/`execCommand`; exibe "Copiado!" por cerca de 2 s ou mensagem de erro; botão desabilitado com a dica "Nada para copiar" quando não há conteúdo.
- **Tema:** aplica variáveis CSS no elemento raiz; alternância persistida; no mobile a ação fica no menu "Mais opções".
- **Instalar app:** exibe o botão apenas quando instalável e aciona o prompt nativo de instalação.
- **Menu "Mais opções":** abre/fecha por clique, toque ou Esc; fecha ao acionar um item ou clicar fora; foco preso ao painel enquanto aberto.

## 4. Estados e mensagens

| Estado | Comportamento / mensagem |
| --- | --- |
| Sem sessões | Slot tracejado com "Nenhuma sessão ainda. Adicione a primeira acima." |
| Título inválido | "Informe um título com pelo menos uma letra ou número." (barra) / etiqueta "título inválido" (edição) |
| Copiar sem conteúdo | Botão desabilitado; dica "Nada para copiar". |
| Cópia com sucesso | "Copiado!" por ~2 s. |
| Cópia com erro | "Não foi possível copiar. Tente novamente." |
| Remoção no ponteiro | Pressão contínua de 600 ms com anel de progresso; sem diálogo; sem undo. |
| Remoção por teclado/tecnologia assistiva | Confirmação nativa: `Remover a sessão "{título}"? Esta ação não pode ser desfeita.` |
| Dados corrompidos | Aviso discreto "Não foi possível restaurar os dados salvos. Começando um novo prompt." e estado vazio. |
| Armazenamento indisponível | Aviso discreto "Não foi possível acessar o armazenamento local. As alterações não serão salvas." por ~6 s; edição continua em memória. |
| Falha ao salvar | Aviso discreto "Não foi possível salvar as alterações. O prompt continua nesta sessão." por ~6 s; a próxima alteração tenta gravar novamente. |
| Tema | Claro/escuro, persistido; inicial segue `prefers-color-scheme`; rótulo "Alternar para tema escuro/claro". |
| Instalar app | Botão visível só quando instalável; oculto quando instalado ou sem suporte; sem mensagens novas. |
| Menu mobile | "Mais opções", "Alternar para tema escuro/claro", "Instalar app" (condicional), "GitHub". |

Textos novos aprovados neste ciclo: `Mais opções` (`aria-label` do gatilho), `Segure para remover` (descrição da lixeira) e `Alternar para tema escuro` / `Alternar para tema claro` (substitui o antigo `Ativar tema...`).

## 5. Identidade visual e marca

- O sistema visual completo (paleta, tipografia, espaçamento, raios, sombras, componentes e acessibilidade) está em `docs/design/estilo-base.md` v2.0.
- **Marca:** símbolo "Sinal de prova" (pilcrow ¶ geométrico), com arquivos em `docs/design/icones/` e contrato em `docs/design/prompt-marca.md`. No cabeçalho, usar `marca-simbolo-cor.svg` no tema claro ou `marca-simbolo-cor-escuro.svg` no tema escuro, inline, em 28 px no desktop, 24 px no mobile e 20 px na tarja do menu; `marca-simbolo-mono.svg` para uso monocromático.
- **Resumo de tokens:** Papel `#F3F2ED`/`#131512`, Folha `#FDFCF8`/`#1B1E1A`, Tinta `#191B17`/`#EEEBE0`, Grafite `#5E6259`/`#A7AC9F`, Régua `#D8D6CB`/`#343830`, Tinta-verde `#1C6B58`/`#6FD0B6`, Ferrugem `#A93122`/`#FF9180` (claro/escuro).
- As capturas de referência usam um placeholder geométrico da marca; os SVGs finais o substituem sem alterar layout, tamanhos ou contornos.

## 6. Acessibilidade

- Campos com `label` associado (visualmente oculto quando necessário) e botões de ícone com `aria-label`; colapso e menu expõem `aria-expanded`; toast e avisos usam `aria-live`.
- Navegação por teclado para adicionar, editar, colapsar, remover (com confirmação nativa), copiar, alternar o tema, abrir/fechar o menu mobile e usar as setas no mobile.
- Reordenação por arrastar é feita com mouse no desktop; no mobile, os botões de seta são acessíveis por teclado. Reordenação por teclado no desktop fica para o futuro.
- Foco visível em todos os controles; alvos de 44×44 px em `pointer: coarse` e 36×36 px em `pointer: fine`; contraste AA nos dois temas; transições respeitam `prefers-reduced-motion`.
- Ações destrutivas no ponteiro exigem pressão contínua de 600 ms com indicador visual; teclado e tecnologia assistiva mantêm confirmação nativa.

## 7. Rastreabilidade

| Interface / jornada                          | Requisitos                          |
| -------------------------------------------- | ----------------------------------- |
| Barra de adição e sugestões                  | RF-01, RF-08, RF-09, RF-15          |
| Cartão: título e tag                         | RF-02, RF-08, RF-11                 |
| Cartão: conteúdo                             | RF-03, RF-10, RF-11                 |
| Cartão: colapsar/expandir                    | RF-06, RF-12, RF-14                 |
| Lista e arrastar/setas                       | RF-05, RF-12                        |
| Remover (pressão contínua/teclado)           | RF-04, RF-12, RNF-09                |
| Copiar resultado                             | RF-07, RF-10, RF-11, RF-15          |
| Tema (cabeçalho/menu)                        | RF-12, RF-13, RF-14                 |
| Restauração e tolerância a dados corrompidos | RF-14, RNF-08                       |
| Responsividade mobile e menu                 | RF-16, RF-20, RNF-02, RNF-09, CS-06 |
| Logo/ícone e marca                           | RF-17, CS-09                        |
| Atribuição "GitHub"                          | RF-18                               |
| Instalação PWA, offline e atualização        | RF-19, CS-07                        |
| Redesign visual completo                     | RF-20, CS-09                        |
| Reordenar com setas (mobile)                 | RF-05, RNF-09                       |

## 8. Capturas e marca (índice)

### 8.1 Capturas do ciclo 02 (vigentes)

Todas em `docs/design/telas/`, claras geradas no Stitch e escuras derivadas pela troca dos tokens de cor (originais preservados em `docs/design/stitch_promptador_web_interface/`).

| Claro | Escuro | Layout e estado | Tamanho | Requisitos |
| --- | --- | --- | --- | --- |
| `01-sessoes-claro-desktop-1280x800.png` | `01-sessoes-escuro-desktop-1280x800.png` | Sessões com 3 cartões (expandido, colapsado, expandido vazio); barra de adição; "Instalar app" visível | 1280×800 | RF-01, RF-02, RF-03, RF-06, RF-07, RF-08, RF-17, RF-18, RF-19, RF-20 |
| `02-vazio-claro-desktop-1280x800.png` | `02-vazio-escuro-desktop-1280x800.png` | Sem sessões; slot tracejado; cópia desabilitada com dica | 1280×800 | RF-01, RF-07, RF-14, RF-19, RF-20 |
| `03-titulos-erro-claro-desktop-1280x800.png` | `03-titulos-erro-escuro-desktop-1280x800.png` | Erro de título na barra e título inválido no cartão | 1280×800 | RF-01, RF-02, RF-08, RF-20, RNF-09 |
| `04-sessoes-claro-mobile-320x640.png` | `04-sessoes-escuro-mobile-320x640.png` | Sessões no mobile com dois cartões | 320×640 | RF-01, RF-03, RF-05, RF-06, RF-16, RF-20, CS-06 |
| `05-menu-opcoes-claro-mobile-320x640.png` | `05-menu-opcoes-escuro-mobile-320x640.png` | Menu "Mais opções" aberto | 320×640 | RF-13, RF-17, RF-18, RF-19, RF-20, RNF-09, CS-06 |
| `06-vazio-claro-mobile-320x640.png` | `06-vazio-escuro-mobile-320x640.png` | Estado vazio no mobile | 320×640 | RF-01, RF-07, RF-16, RF-20, CS-06 |

Estados derivados (sem captura própria): cópia com sucesso/erro, avisos de armazenamento/corrupção, arraste, remoção por pressão contínua, título inválido no mobile, lista de 50 sessões e zoom 200%; regras em §3.

### 8.2 Capturas do ciclo 01 (substituídas)

| Arquivo | Estado | Situação |
| --- | --- | --- |
| `estado-vazio.png` | Desktop 1280×800, estado vazio | Substituída por `02-vazio-claro-desktop-1280x800.png` |
| `sessoes-claro.png` | Desktop 1280×800, três sessões | Substituída por `01-sessoes-claro-desktop-1280x800.png` |
| `sessoes-escuro.png` | Desktop 1280×800, tema escuro | Substituída por `01-sessoes-escuro-desktop-1280x800.png` |
| `mobile-320.png` | Mobile 320 px, duas sessões | Substituída por `04-sessoes-claro-mobile-320x640.png` |

### 8.3 Arquivos da marca (`docs/design/icones/`)

| Arquivo | Formato | Tamanho | Uso |
| --- | --- | --- | --- |
| `marca-simbolo-cor.svg` | SVG vetorial | viewBox 64×64 | Cabeçalho inline no tema claro |
| `marca-simbolo-cor-escuro.svg` | SVG vetorial | viewBox 64×64 | Cabeçalho inline no tema escuro |
| `marca-simbolo-mono.svg` | SVG vetorial | viewBox 64×64 | Uso monocromático e máscaras |
| `marca-favicon-cor-32.svg` | SVG vetorial | viewBox 32×32 | Favicon vetorial |
| `marca-favicon-cor-16.png` | PNG RGBA | 16×16 | Favicon |
| `marca-favicon-cor-32.png` | PNG RGBA | 32×32 | Favicon |
| `marca-icone-cor-192.png` | PNG RGBA | 192×192 | Manifest PWA (`any`) |
| `marca-icone-cor-512.png` | PNG RGBA | 512×512 | Manifest PWA (`any`) |
| `marca-icone-mascara-192.png` | PNG RGBA opaco | 192×192 | Manifest PWA (`maskable`) |
| `marca-icone-mascara-512.png` | PNG RGBA opaco | 512×512 | Manifest PWA (`maskable`) |
| `marca-icone-mono-192.png` | PNG RGBA | 192×192 | Manifest PWA (`monochrome`) |
| `marca-icone-mono-512.png` | PNG RGBA | 512×512 | Manifest PWA (`monochrome`) |

Contrato de marca e prompts em `docs/design/prompt-marca.md`; arquivos finais não incluem `.ico`/`.icns` (sem empacotamento desktop).
