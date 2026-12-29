# Estilo base — promptador-html

- **Versão:** 1.0
- **Data:** 2026-12-29
- **Status:** vigente
- **Referências:** `docs/02-interfaces.md` §3 e §5; `styles.css`; capturas em `docs/design/telas/`

## 1. Direção visual

- Estilo minimalista inspirado em editores de código: superfícies planas, bordas sutis e foco no conteúdo.
- Interface em português do Brasil, uma coluna, com largura máxima de `56rem` (~896 px) e padding lateral adaptável.
- Tema claro e escuro com a mesma hierarquia visual; a paleta e os tokens de cor estão em `docs/02-interfaces.md` §5 e implementados como variáveis CSS em `styles.css`.

## 2. Tipografia

- UI em sans-serif do sistema (`system-ui`, `-apple-system`, `Segoe UI`, `Roboto`, sans-serif).
- Títulos, textos de apoio e mensagens usam a mesma família, com pesos 600/700 para títulos e controles principais.
- Etiqueta de tag e exemplos técnicos usam monoespaçada do sistema (`ui-monospace`, `SFMono-Regular`, `Consolas`, monospace), em tamanho reduzido.
- Campos multilinha usam `line-height` confortável e redimensionamento vertical desabilitado quando aplicável.

## 3. Espaçamento, bordas e superfícies

- Escala baseada em `rem` e `px` pequenos: padding de cartão e barra de adição em torno de `0.75rem` a `1rem`; lacunas entre cartões em torno de `0.75rem`.
- Cartões e campos com cantos de `8px`; botões e etiquetas com cantos de `6px`.
- Cartões com superfície do tema, borda de 1px e sombra discreta; estado de arraste/indicador usa a cor de destaque.
- Foco visível com contorno de 2px na cor de destaque e deslocamento de 2px.

## 4. Layout e responsividade

- Cabeçalho com título à esquerda e ações (tema e copiar) à direita; em telas estreitas, o cabeçalho compacta e mantém os controles utilizáveis.
- Barra de adição com campo de título flexível e botão "Adicionar"; abaixo, lista vertical de cartões.
- Cartão com cabeçalho em linha (handle/setas, colapsar, título, tag, remover) e corpo expansível com textarea.
- Breakpoint de layout em `30rem`: cabeçalho do cartão compacta e a etiqueta da tag vai para uma segunda linha.
- Em `pointer: coarse`, o handle é oculto e as setas ↑/↓ ficam visíveis; em `pointer: fine`, o handle fica visível e as setas são ocultas.
- Viewport mínima suportada: 320 px, sem scroll horizontal.

## 5. Componentes e estados

- **Botão primário** (copiar/adicionar): fundo na cor de destaque, texto contrastante; estado desabilitado reduz o destaque e mantém a dica visível.
- **Botão de ícone** (tema, colapsar, remover, setas): área clicável compacta, `aria-label` descritivo e estado de foco visível.
- **Cartão:** cabeçalho e corpo; colapsado exibe apenas o cabeçalho; durante o arraste exibe indicador de destino.
- **Tag:** etiqueta monoespaçada com corte/elipse quando necessário no desktop e quebra para a linha inferior no mobile; título inválido usa estado visual distinto e o texto "título inválido".
- **Mensagens:** erro de título na barra de adição; toast discreto para cópia e avisos de armazenamento/dados corrompidos, com região `aria-live`.
- **Estado vazio:** texto centralizado e instrução para adicionar a primeira sessão.

## 6. Temas e movimento

- Tema resolvido por `data-theme` no elemento raiz (`light`/`dark`); o tema inicial segue `prefers-color-scheme` e a escolha manual persistida prevalece.
- Transições curtas em cartões e chevron; respeitam `prefers-reduced-motion: reduce`.
- Sem imagens externas, fontes remotas, ícones de biblioteca ou animações decorativas.

## 7. Capturas de referência

| Arquivo | Estado |
| --- | --- |
| [`telas/estado-vazio.png`](telas/estado-vazio.png) | Desktop 1280×800, tema claro, estado vazio |
| [`telas/sessoes-claro.png`](telas/sessoes-claro.png) | Desktop 1280×800, tema claro, três sessões |
| [`telas/sessoes-escuro.png`](telas/sessoes-escuro.png) | Desktop 1280×800, tema escuro, uma sessão colapsada |
| [`telas/mobile-320.png`](telas/mobile-320.png) | Mobile 320 px (2x), tema claro, duas sessões com setas |

As capturas usam dados sintéticos. As imagens de marca (`docs/design/icones/`) serão adicionadas junto com a RF-17; ainda não existem.
