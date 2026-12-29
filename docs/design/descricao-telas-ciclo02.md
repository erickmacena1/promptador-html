# Descrição das telas — promptador-html (ciclo 02)

- **Versão:** 2.0 (rascunho)
- **Data:** 2026-12-29
- **Status:** proposto para aprovação
- **Referências:** `docs/design/briefing.md` (ciclo 02), `estilo-base-ciclo02.md`, `prompts-telas-ciclo02.md` e `docs/02-interfaces.md` (base para consolidação pelo planejador)
- **Escopo:** substitui visualmente todas as telas e estados do ciclo 01 (RF-20); mantém RF-01 a RF-19, RNF-02/03/09 e CS-06/07/09, com a alteração de RF-04 descrita em §2.6 e registrada em §6.

## 1. Estrutura geral e premissas

- O produto continua sendo uma tela única, em pt-BR, sem login, sem backend e sem requisições de rede; todas as telas geradas usam dados sintéticos.
- A identidade visual nova ("folha de prova") está em `estilo-base-ciclo02.md`; este documento define estrutura, estados, tamanhos, pontos de quebra, comportamentos e rastreabilidade.
- Textos e mensagens existentes de `docs/02-interfaces.md` §4 são preservados literalmente; os únicos textos novos de interface são o rótulo acessível "Mais opções" no gatilho do menu mobile e a descrição "Segure para remover" na lixeira.
- A marca no cabeçalho é um placeholder geométrico neutro até a Etapa B; no SVG final ela ocupará 28 px no desktop, 24 px no cabeçalho mobile e 20 px na tarja do menu, sem mudar layout ou cores.
- Não existe estado de carregamento: o app é local e síncrono; os estados cobertos são os do briefing e de `docs/02-interfaces.md` §4.
- Não há barra de rodapé; o link "GitHub" fica no cabeçalho no desktop e no menu "Mais opções" no mobile.

## 2. Componentes, estados e interações

### 2.1 Cabeçalho

- **Desktop (`>=48rem`):** barra fixa no topo com 64 px, fundo Papel sólido, régua inferior de 1 px em Régua e conteúdo alinhado à coluna máxima de `48rem` com padding lateral de 24 px; à esquerda, marca de 28 px e "Promptador" em 18 px/700; à direita, nesta ordem, link de texto "GitHub" (14 px, Grafite, sublinhado, alvo de 36 px), botão fantasma "Instalar app" (ícone de download, 36 px de altura), botão de ícone de tema sol/lua (36×36, `aria-label` dinâmico atual) e botão primário "Copiar resultado" (40 px de altura, fundo Tinta, texto Papel, ícone de copiar, 15 px/600).
- **Mobile (`<48rem`):** barra fixa no topo com 56 px, padding lateral de 16 px, uma única linha; à esquerda, marca de 24 px (o nome "Promptador" em 16 px/700 aparece a partir de `24rem` e fica oculto visualmente abaixo disso, preservando o nome acessível do produto); à direita, botão primário compacto "Copiar resultado" (44 px de altura em `pointer: coarse`, 40 px em `pointer: fine`, padding horizontal de 12 px, 14 px/600, ícone de 18 px) e gatilho de ícone "⋯" de 44×44 (folha Folha, borda 1 px Régua, raio 8 px, ícone Tinta; `aria-label="Mais opções"`, `aria-haspopup` e `aria-expanded`).
- **Gatilho do menu aberto:** borda Grafite, fundo Papel e ícone Tinta-verde; o cabeçalho não muda de altura.
- **"Copiar resultado" habilitado:** fundo Tinta, texto Papel, ícone de copiar; hover escurece levemente a Tinta no claro e clareia no escuro (sem cor nova); foco com contorno de 2 px em Tinta-verde e deslocamento de 2 px.
- **"Copiar resultado" desabilitado:** fundo Folha, borda 1 px Grafite, texto e ícone Grafite, cursor impedido; a dica "Nada para copiar" aparece em 14 px Grafite à esquerda do botão no desktop e em linha discreta alinhada à direita logo abaixo do cabeçalho no mobile (não fixa, 8 px de margem superior), visível somente enquanto o botão estiver desabilitado.
- **Ação de copiar:** mantém o fluxo atual (Clipboard API com fallback), mostra o aviso de sucesso ou de erro e não altera o rótulo do botão; fica desabilitado quando nenhuma sessão tem conteúdo (RF-07, RF-10, RF-15).
- **Tema:** no desktop alterna pelo botão de ícone; no mobile a mesma ação fica no menu; a preferência manual é persistida e a inicial segue `prefers-color-scheme` (RF-12, RF-13, RF-14); o ícone sol/lua e o `aria-label` dinâmico atuais são preservados.
- **"Instalar app":** aparece apenas quando o navegador permite a instalação; fica oculto quando já instalado ou sem suporte, sem reservar espaço nem criar mensagens; no desktop é botão fantasma com 36 px de altura, no mobile é linha do menu (RF-19, CS-07).
- **"GitHub":** link de texto com rótulo exato "GitHub", cor Grafite, sublinhado com deslocamento de 2 px, sem ícone; no desktop fica no cabeçalho, no mobile no menu; abre `https://github.com/erickmacena1/promptador-html` em nova aba com `rel="noopener noreferrer"`; sem rodapé (RF-18).
- **Rastreabilidade:** RF-12, RF-13, RF-14, RF-15, RF-17, RF-18, RF-19, RF-20, RNF-09, CS-09.

### 2.2 Menu "Mais opções" (mobile, `<48rem`)

- Painel ancorado logo abaixo do cabeçalho, alinhado à direita e deslocado 16 px da borda; largura `min(16.5rem, calc(100vw - 2rem))` (264 px em 320 px); altura máxima `calc(100vh - 72px)` com rolagem interna se necessário; fundo Folha, borda 1 px Régua, raio 10 px, padding 6 px, sombra `0 8px 24px` com baixa opacidade no claro e mais forte no escuro; sem scrim e sem alterar o cabeçalho.
- **Tarja de identidade:** linha de 40 px com marca de 20 px e "Promptador" em 14 px/700 Tinta, separada por régua de 1 px em Régua.
- **Itens de ação:** linhas de 44 px de altura, raio 8 px, padding horizontal de 12 px, ícone inline de 20 px em Grafite e rótulo em 15 px/500 Tinta; fundo Papel no hover e no foco; foco com contorno interno de 2 px em Tinta-verde. Ordem: tema (ícone do tema de destino + rótulo dinâmico existente "Alternar para tema escuro" ou "Alternar para tema claro"), "Instalar app" (ícone de download; só quando permitido) e, após régua de 1 px em Régua, "GitHub" como link de texto sublinhado em Grafite, sem ícone.
- Se "Instalar app" estiver oculto, a régua permanece separando o tema do "GitHub", sem espaço vazio extra.
- **Comportamento:** abrir leva o foco ao primeiro item; ↑/↓ e Home/End percorrem os itens; Enter/Espaço acionam; Esc fecha e devolve o foco ao gatilho; acionar um item fecha o menu (o link "GitHub" abre em nova aba); tocar ou clicar fora fecha. A abertura anima opacidade e deslocamento de 4 px em 120 ms, removidos em `prefers-reduced-motion`.
- **Rastreabilidade:** RF-13, RF-18, RF-19, RF-20, RNF-02, RNF-03, RNF-09, CS-06, CS-09.

### 2.3 Barra de adição

- Container na mesma coluna do conteúdo; campo "Título da nova sessão" com rótulo visualmente oculto associado e placeholder igual, 16 px, texto Tinta, fundo Folha, borda 1 px Grafite, raio 8 px, altura de 44 px em `pointer: coarse` e 40 px em `pointer: fine`; foco com contorno de 2 px em Tinta-verde e deslocamento de 2 px; sugestões pelo `datalist` nativo com os títulos já usados, únicos e sem diferenciar maiúsculas/minúsculas (a lista é do navegador e não é estilizada).
- Botão secundário "Adicionar" com ícone de mais, fundo Folha, borda 1 px Grafite, texto Tinta 15 px/600 (14 px/600 no mobile), altura de 44 px em `pointer: coarse` e 40 px em `pointer: fine`; hover com fundo Papel; foco de 2 px em Tinta-verde.
- Em `>=30rem`, campo e botão ficam lado a lado com 8 px de intervalo e o campo ocupa o espaço restante; abaixo de `30rem`, empilham em largura total com 8 px de intervalo.
- Enter no campo e clique em "Adicionar" adicionam a sessão no fim da lista, com foco no conteúdo da nova sessão; título vazio ou de slug vazio não é adicionado e exibe, abaixo do campo, ícone de alerta e a mensagem exata "Informe um título com pelo menos uma letra ou número." em 14 px Ferrugem, com borda do campo em Ferrugem e `aria-describedby`/região de aviso preservados (RF-01, RF-08, RF-09).
- **Rastreabilidade:** RF-01, RF-08, RF-09, RF-12, RF-14, RF-16, RNF-09, CS-06.

### 2.4 Lista e cartão de sessão

- Lista vertical com 12 px de intervalo entre cartões, na mesma largura da coluna; suporta 50 sessões sem mudança de ritmo, altura ou degradação visual (rolagem vertical natural).
- **Cartão em repouso:** fundo Folha, borda 1 px Régua, raio 10 px, sem sombra; cabeçalho separado do corpo por régua de 1 px em Régua; colapsado exibe somente o cabeçalho.
- **Cabeçalho no desktop (`>=48rem`):** uma linha com altura mínima de 52 px e padding 8 px 12 px; handle de 6 pontos (32×36 px, Grafite, cursor grab/grabbing, só em `pointer: fine`, rótulo acessível atual preservado), botão de colapsar/expandir (chevron 36×36, ícone 20 px), título editável inline (16 px/600 Tinta, fundo transparente, sem caixa, `flex: 1`, largura mínima 0), etiqueta da tag, setas ↑/↓ de 44×44 somente se `pointer: coarse` (antes da lixeira) e lixeira (36×36 em fine, 44×44 em coarse); intervalos de 8 px.
- **Cabeçalho no mobile (`<48rem`):** duas linhas com padding 10 px 12 px; primeira linha: handle (somente se `pointer: fine`, como no zoom 200% em desktop), chevron, título inline e lixeira; segunda linha: etiqueta da tag à esquerda e setas ↑/↓ de 44×44 à direita (somente se `pointer: coarse`). Em `pointer: coarse` o handle não aparece; em `pointer: fine` as setas não aparecem.
- **Chevron:** aponta para baixo quando expandido e para a direita quando colapsado, com `aria-expanded`; a rotação de 120 ms respeita `prefers-reduced-motion`; o estado de colapso é persistido por sessão (RF-06, RF-12, RF-14).
- **Título inline:** edita o título e recalcula a tag a cada digitação; ao sair do campo com título inválido, restaura o último título válido; foco visível em Tinta-verde; durante a edição inválida, a sublinha do campo fica Ferrugem (RF-02, RF-08).
- **Etiqueta da tag:** chip monoespaçado 13 px/500, texto Tinta-verde, fundo Papel, borda 1 px Régua, raio 4 px, padding 2 px 8 px; no desktop usa no máximo 12 rem com reticências; no mobile ocupa a segunda linha e pode truncar. Título inválido durante a edição troca o conteúdo para o texto exato "título inválido", em Ferrugem com borda Ferrugem (RF-08).
- **Corpo:** `textarea` com largura total, fundo transparente, borda superior 1 px Régua já do cabeçalho do cartão, padding 12 px 16 px 16 px e altura mínima de 8 rem; 16 px/400 Tinta com entrelinha 1,6; placeholder "Escreva o conteúdo desta sessão…" em Grafite; sem redimensionamento horizontal, mantendo o redimensionamento vertical permitido no desktop; o conteúdo é copiado literalmente sem escaping e sessões com conteúdo vazio não entram na saída (RF-03, RF-10, RF-11).
- **Lixeira:** ícone de 20 px, em Grafite em repouso; hover/foco com fundo Papel e ícone Tinta; ver §2.6 para pressão contínua; rótulo acessível atual preservado e descrição "Segure para remover" (RF-04).
- **Rastreabilidade:** RF-02, RF-03, RF-04, RF-06, RF-08, RF-10, RF-11, RF-12, RF-14, RF-16, RNF-09, CS-06.

### 2.5 Reordenação e arraste

- **Desktop (`pointer: fine`):** arrastar pelo handle (6 pontos) com o cartão elevado: borda 1 px Tinta-verde e sombra `0 12px 28px` de baixa opacidade no claro e mais forte no escuro; o destino é indicado por uma linha de 3 px em Tinta-verde, com raio 4 px e largura da lista, entre os cartões; sem setas; soltar aplica a ordem visual e persiste (RF-05, RF-12).
- **Mobile e demais `pointer: coarse`:** setas ↑/↓ de 44×44 com ícone de 20 px Tinta, fundo transparente, raio 8 px, hover/foco em Papel e anel de foco Tinta-verde; sem handle; a ordem é persistida (RF-05, RF-12, RNF-09).
- Reordenação por teclado no desktop permanece fora do escopo atual, como já registrado em `docs/02-interfaces.md` §6; o foco visível e o estado de arraste usam apenas cor e forma conforme `estilo-base-ciclo02.md`.
- **Rastreabilidade:** RF-05, RF-12, RF-16, RNF-09.

### 2.6 Remoção por pressão contínua

- No ponteiro (mouse ou toque), pressionar a lixeira inicia uma contagem visual de **600 ms**; durante a pressão, um anel de progresso de 2 px em Ferrugem preenche ao redor do ícone de 20 px (trilha em Régua) e o ícone passa para Ferrugem; soltar antes de completar, mover mais de 8 px, rolar a página ou receber `pointercancel` cancela e restaura o estado de repouso sem remover.
- Completar a pressão remove a sessão imediatamente, sem diálogo nativo e sem desfazer; não há vibração; o menu de contexto e a seleção de texto são suprimidos apenas nesse botão no toque.
- Teclado e tecnologia assistiva mantêm o caminho acessível: Enter/Espaço (ou ativação sem ponteiro) abre a confirmação nativa atual do navegador com a mensagem `Remover a sessão "{título}"? Esta ação não pode ser desfeita.`; a descrição "Segure para remover" fica disponível por `title`/descrição acessível no botão.
- A remoção altera RF-04 para ponteiro; a atualização normativa está registrada em §6 (Lacunas nos requisitos) e depende do planejador.
- **Rastreabilidade:** RF-04 (revisado), RF-12, RF-16, RNF-09, CS-06.

### 2.7 Estado vazio, cópia e avisos

- **Sem sessões:** a lista é substituída por um slot tracejado com a mesma largura dos cartões, borda 1 px tracejada em Régua, fundo Folha, raio 10 px, altura mínima de 8 rem (7 rem em mobile) e padding 24 px 16 px, com a mensagem exata "Nenhuma sessão ainda. Adicione a primeira acima." centralizada em 16 px Grafite; sem ilustração (RF-01, RF-14, RNF-08 no caso de dados corrompidos).
- **Dados corrompidos:** começa vazio com o slot e o aviso de erro correspondente; **armazenamento indisponível** e **falha ao salvar:** a edição continua em memória e o cartão permanece visível; os textos e tempos atuais são preservados (RF-14, RNF-08).
- **Aviso/toast:** fixo na parte inferior central, acima da área segura (`env(safe-area-inset-bottom)`), largura máxima de 26 rem, largura `calc(100vw - 2rem)` no mobile, fundo Folha, borda 1 px Grafite, raio 10 px, sombra discreta, padding 12 px 14 px, ícone de 20 px (check em Tinta-verde para sucesso; alerta em Ferrugem para erro) e texto em 14 px/500 Tinta com quebra de linha; não é clicável e não bloqueia o conteúdo (`pointer-events: none`); sem botão de fechar.
- Mensagens preservadas: "Copiado!" (~2 s), "Não foi possível copiar. Tente novamente.", "Não foi possível restaurar os dados salvos. Começando um novo prompt.", "Não foi possível acessar o armazenamento local. As alterações não serão salvas." (~6 s) e "Não foi possível salvar as alterações. O prompt continua nesta sessão." (~6 s); a região `aria-live` existente é preservada e cada aviso combina ícone, cor e texto (RF-15, RNF-08, RNF-09).
- **Rastreabilidade:** RF-07, RF-10, RF-14, RF-15, RNF-08, RNF-09.

### 2.8 Temas e acessibilidade

- Tema claro e escuro usam exatamente os tokens de `estilo-base-ciclo02.md`, com a mesma hierarquia de superfícies, bordas, texto e estados; a preferência manual persiste e a inicial segue o sistema (RF-12, RF-13, RF-14).
- Contrastes verificados: texto principal 15,5:1 (claro) e 15,4:1 (escuro); texto secundário 6,1:1 e 7,3:1; acento 6,2:1 e 9,1:1; erro 6,5:1 e 7,7:1 sobre Folha; bordas de controles em Grafite com pelo menos 3:1; foco de 2 px em Tinta-verde com deslocamento de 2 px em todos os controles.
- Ícones decorativos ficam ocultos de tecnologia assistiva quando há texto visível; botões de ícone mantêm `aria-label`; campos preservam rótulo associado; a ordem de tabulação segue cabeçalho, barra de adição, cartões e controles internos; alvos de toque de 44×44 px em `pointer: coarse` e 36×36 px em `pointer: fine`; transições de 120 ms são removidas em `prefers-reduced-motion`.
- **Rastreabilidade:** RNF-02, RNF-03, RNF-09, CS-09.

### 2.9 Tamanhos, pontos de quebra e densidade

| Condição | Cabeçalho | Barra de adição | Cartão | Outros |
| --- | --- | --- | --- | --- |
| `<24rem` (320–383 px) | 56 px, marca de 24 px sem wordmark, "Copiar resultado" e gatilho 44×44 | Empilhada | 2 linhas, tag na 2ª linha, setas em coarse, sem handle | Container com padding 16 px; sem rolagem horizontal |
| `24rem–29.99rem` (384–479 px) | 56 px, marca + "Promptador" + ações compactas | Empilhada | 2 linhas | Sem rolagem horizontal |
| `30rem–47.99rem` (480–767 px) | 56 px compacto com menu | Lado a lado | 2 linhas | Padding lateral 24 px |
| `>=48rem` (768 px+) | 64 px desktop, ações inline | Lado a lado | 1 linha; handle em fine, setas em coarse | Container máx. 48 rem centralizado |
| Desktop 1280×800 | 64 px | Linha | Linha | Padding 24 px; alturas de referência: 800 px |
| Desktop 1920×1080 | 64 px | Linha | Linha | Coluna limitada a 48 rem; lista longa estável |
| Zoom 200% (1280×800 → viewport 640×400) | 56 px compacto com menu | Lado a lado (`>=30rem`) | 2 linhas em `<48rem`; handle visível por `pointer: fine`; sem setas | Sem rolagem horizontal |
| Mobile 320×640 (2x) | 56 px | Empilhada | 2 linhas; setas visíveis; sem handle | Área de toque 44 px; sem rolagem horizontal |

## 3. Inventário de telas geradas

| Arquivo | Layout e estado | Tema e tamanho | Comportamentos e pontos de quebra | Requisitos |
| --- | --- | --- | --- | --- |
| `01-sessoes-claro-desktop-1280x800.png` | Sessões com 3 cartões: expandido, colapsado e expandido vazio; barra de adição; "Instalar app" visível | Claro, 1280×800 | Cabeçalho inline; handle visível, setas ocultas; tag inline; cartão colapsado só com cabeçalho | RF-01, RF-02, RF-03, RF-06, RF-07, RF-17, RF-18, RF-19, RF-20 |
| `02-sessoes-escuro-desktop-1280x800.png` | Sessões com cartão expandido e colapsado; sem "Instalar app" | Escuro, 1280×800 | Mesma hierarquia do claro; botão de tema como sol; GitHub inline | RF-06, RF-12, RF-13, RF-14, RF-18, RF-20 |
| `03-vazio-claro-desktop-1280x800.png` | Sem sessões; slot tracejado; cópia desabilitada com dica | Claro, 1280×800 | Estado vazio; botão desabilitado com "Nada para copiar" à esquerda; "Instalar app" oculto | RF-01, RF-07, RF-14, RF-19, RF-20 |
| `04-erro-titulo-claro-desktop-1280x800.png` | Erro de título na barra de adição | Claro, 1280×800 | Borda Ferrugem no campo; mensagem com ícone abaixo do campo; cartões normais | RF-01, RF-08, RF-20, RNF-09 |
| `05-edicao-invalida-claro-desktop-1280x800.png` | Título inválido durante edição no cartão | Claro, 1280×800 | Etiqueta "título inválido" em Ferrugem; sublinha do campo em Ferrugem; restauração ao sair | RF-02, RF-08, RF-20 |
| `06-arrastando-claro-desktop-1280x800.png` | Arraste pelo handle com marcador de destino | Claro, 1280×800 | Cartão elevado com borda Tinta-verde e sombra; linha de destino de 3 px entre cartões | RF-05, RF-12, RF-20 |
| `07-copia-sucesso-escuro-desktop-1280x800.png` | Cópia com sucesso; "Instalar app" visível no escuro | Escuro, 1280×800 | Aviso "Copiado!" com check Tinta-verde na base; botão de tema sol | RF-07, RF-13, RF-15, RF-19, RF-20 |
| `08-copia-erro-claro-desktop-1280x800.png` | Cópia com erro | Claro, 1280×800 | Aviso "Não foi possível copiar. Tente novamente." com alerta Ferrugem | RF-07, RF-15, RF-20, RNF-09 |
| `09-armazenamento-indisponivel-claro-desktop-1280x800.png` | Armazenamento indisponível | Claro, 1280×800 | Aviso "Não foi possível acessar o armazenamento local. As alterações não serão salvas."; cartões seguem editáveis | RF-14, RF-20, RNF-08, RNF-09 |
| `10-dados-corrompidos-escuro-desktop-1280x800.png` | Dados corrompidos no escuro | Escuro, 1280×800 | Slot vazio + cópia desabilitada + aviso "Não foi possível restaurar os dados salvos. Começando um novo prompt." | RF-14, RF-20, RNF-08 |
| `11-sessoes-claro-mobile-320x640.png` | Sessões no mobile com dois cartões | Claro, 320×640 | Cabeçalho compacto sem wordmark; barra empilhada; cartão em 2 linhas; setas ↑/↓ e sem handle | RF-01, RF-03, RF-05, RF-06, RF-16, RF-20, CS-06 |
| `12-sessoes-escuro-mobile-320x640.png` | Sessões no mobile, tema escuro | Escuro, 320×640 | Mesma disposição do mobile claro; cartões expandido e colapsado | RF-05, RF-12, RF-13, RF-14, RF-16, RF-20, CS-06 |
| `13-vazio-claro-mobile-320x640.png` | Estado vazio no mobile | Claro, 320×640 | Dica "Nada para copiar" abaixo do cabeçalho; barra empilhada; slot tracejado | RF-01, RF-07, RF-16, RF-20, CS-06 |
| `14-menu-opcoes-claro-mobile-320x640.png` | Menu "Mais opções" aberto | Claro, 320×640 | Painel com tarja, tema, "Instalar app" e "GitHub"; gatilho aberto em Tinta-verde; sem scrim | RF-13, RF-17, RF-18, RF-19, RF-20, RNF-09, CS-06 |
| `15-titulo-invalido-escuro-mobile-320x640.png` | Título inválido na edição no mobile escuro | Escuro, 320×640 | Etiqueta "título inválido" na 2ª linha; setas presentes; sem handle | RF-02, RF-08, RF-16, RF-20, CS-09 |
| `16-erro-titulo-claro-mobile-320x640.png` | Erro de título na barra no mobile | Claro, 320×640 | Campo em Ferrugem; mensagem completa abaixo; botão "Adicionar" em largura total | RF-01, RF-08, RF-16, RF-20, RNF-09, CS-06 |
| `17-removendo-claro-mobile-320x640.png` | Pressão contínua na lixeira | Claro, 320×640 | Ícone Ferrugem com anel de progresso de 2 px em ~70%; sem diálogo nativo; setas visíveis | RF-04 (revisado), RF-16, RF-20, CS-06 |
| `18-falha-salvar-escuro-desktop-1280x800.png` | Falha ao salvar no escuro | Escuro, 1280×800 | Aviso "Não foi possível salvar as alterações. O prompt continua nesta sessão." na base | RF-14, RF-20, RNF-08, RNF-09 |
| `19-cinquenta-sessoes-claro-desktop-1920x1080.png` | Lista longa com 50 sessões | Claro, 1920×1080 | Cabeçalho fixo; coluna de 48 rem; ~10 cartões visíveis com ritmo consistente; sem degradação | RF-05, RF-12, RF-16, RF-20 |
| `20-zoom200-claro-desktop-640x400.png` | Zoom 200% em desktop (viewport 640×400) | Claro, 640×400 | Cabeçalho compacto com menu; barra lado a lado; cartão em 2 linhas com handle e sem setas; sem rolagem horizontal | RF-05, RF-16, RF-20, RNF-09, CS-06 |

## 4. Textos preservados e textos novos

- Preservados literalmente: "Promptador", "Copiar resultado", "Nada para copiar", "Instalar app", "GitHub", "Título da nova sessão", "Adicionar", "Escreva o conteúdo desta sessão…", "Nenhuma sessão ainda. Adicione a primeira acima.", "Informe um título com pelo menos uma letra ou número.", "título inválido", "Copiado!", "Não foi possível copiar. Tente novamente.", "Não foi possível restaurar os dados salvos. Começando um novo prompt.", "Não foi possível acessar o armazenamento local. As alterações não serão salvas.", "Não foi possível salvar as alterações. O prompt continua nesta sessão.", "Remover a sessão \"{título}\"? Esta ação não pode ser desfeita." e o rótulo dinâmico de tema "Alternar para tema escuro"/"Alternar para tema claro".
- Novos: "Mais opções" (`aria-label` do gatilho do menu mobile) e "Segure para remover" (descrição/título da lixeira).

## 5. Lacunas nos requisitos

- **RF-04:** o briefing fixa remoção com confirmação nativa; o design adota pressão contínua de 600 ms para ponteiro e mantém a confirmação nativa para teclado/tecnologia assistiva. Precisa atualizar RF-04, `docs/01-especificacao.md`, `docs/02-interfaces.md` §3.3/§3.5/§4 e `docs/testes/regressao.md`, incluindo o texto da confirmação nativa e a proibição de desfazer.
- **Textos novos:** "Mais opções" e "Segure para remover" precisam constar em `docs/02-interfaces.md`/testes; confirmar também a string exata atual do rótulo dinâmico de tema na implementação antes da consolidação.
- **RF-18:** o briefing já retira o rodapé, mas `docs/02-interfaces.md` §3.6 ainda descreve o rodapé; a posição definida pelo design (cabeçalho no desktop, menu no mobile) substitui essa seção.
- **Título "Promptador" no cabeçalho mobile:** fica oculto visualmente abaixo de `24rem` e visível no menu/tarja e em nomes acessíveis; isso ajusta a leitura literal de `docs/02-interfaces.md` §3.1 e deve ser registrado.
- **Dica "Nada para copiar":** no mobile passa a ser uma linha abaixo do cabeçalho somente no estado desabilitado; o desktop mantém a dica ao lado do botão.
- **Menu mobile:** temas, "Instalar app" e "GitHub" saem do cabeçalho para o menu em `<48rem`; testes de interface devem cobrir essa mudança e o foco por teclado do menu.
- **Marca:** as capturas usam placeholder geométrico; favicon, ícones de 192/512 px, mascarável e monocromático entram na Etapa B (`prompt-marca.md`), sem alterar o layout.
- **Datalist:** as sugestões usam o menu nativo do navegador; não há como estilizá-lo sem substituir o elemento e o comportamento atual.
- **Tela de carregamento:** não existe; o app é local e síncrono, e os estados de erro/armazenamento usam os avisos definidos.

## 6. Ideias fora de escopo

- Desfazer remoção (undo) após apagar uma sessão: RF-04 atual não tem desfazer; a remoção por pressão contínua também não o adiciona.
- Barra inferior fixa ou botão flutuante de copiar no mobile: o cabeçalho fixo já mantém "Copiar resultado" acessível em qualquer rolagem.
- Reordenação por teclado no desktop: já adiada em `docs/02-interfaces.md` §6.
- Retorno tátil (vibração) na pressão contínua: suporte inconsistente em navegadores; não faz parte do escopo.
- Estilizar ou filtrar a lista de sugestões do `datalist`: o elemento nativo e o comportamento atual serão mantidos.
- Contagem de caracteres, prévia da saída, importação/exportação de prompt ou múltiplos workspaces: fora do briefing.
- Menu "Mais opções" no desktop: as ações continuam inline por haver espaço e mantêm a descoberta direta.
