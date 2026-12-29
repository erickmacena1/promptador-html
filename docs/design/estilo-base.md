# Estilo base — promptador-html

- **Versão:** 2.0
- **Data:** 2026-12-29
- **Status:** em revisão
- **Referências:** `docs/01-especificacao.md` v1.6, `docs/02-interfaces.md` v2.0, `docs/design/briefing.md`, `docs/design/estilo-base-ciclo02.md` (entrega do designer), capturas e ícones indexados em `docs/02-interfaces.md` §8.

## 1. Direção visual

- Identidade "folha de prova": papel neutro, tinta escura, réguas finas e um único acento em tinta verde; cartões como folhas planas.
- Limpo e discreto: sem rodapé, gradientes, vidro, texturas, sombras decorativas ou marcas de terceiros.
- Superfícies planas; sombra apenas em painel de menu, aviso e cartão arrastado.
- Ícones em SVG inline (20 px, traço 1,75); fontes do sistema; sem webfont ou imagem externa.

## 2. Cores

| Papel                                      | Claro     | Escuro    |
| ------------------------------------------ | --------- | --------- |
| Papel (fundo)                              | `#F3F2ED` | `#131512` |
| Folha (superfícies)                        | `#FDFCF8` | `#1B1E1A` |
| Tinta (texto, botão primário)              | `#191B17` | `#EEEBE0` |
| Grafite (texto secundário, borda controle) | `#5E6259` | `#A7AC9F` |
| Régua (bordas e divisores)                 | `#D8D6CB` | `#343830` |
| Tinta-verde (foco, tag, arraste, gatilho)  | `#1C6B58` | `#6FD0B6` |
| Ferrugem (erro, inválido, alerta)          | `#A93122` | `#FF9180` |

- Contraste AA: texto ≥ 4,5:1; controles e foco ≥ 3:1; botão primário com fundo Tinta e texto Papel.
- Texto principal 15,5:1 (claro) e 15,4:1 (escuro); texto secundário 6,1:1 e 7,3:1; acento 6,2:1 e 9,1:1; erro 6,5:1 e 7,7:1 sobre Folha.

## 3. Tipografia

- UI: `system-ui`, `-apple-system`, `"Segoe UI"`, `Roboto`, `Arial`, sans-serif.
- Monoespaçada: `ui-monospace`, `"SFMono-Regular"`, `"Cascadia Mono"`, `Consolas`, monospace.
- Wordmark 18 px/700 no desktop e 16 px/700 no mobile.
- Campos e conteúdo 16 px (conteúdo com entrelinha 1,6); botões 15/600 no desktop e 14/600 no mobile; tag mono 13/500; avisos 14 px.

## 4. Espaçamento, grade, raios e sombras

- Coluna única com largura máxima de `48rem`, padding lateral de 16 px (24 px a partir de `30rem`); espaço em múltiplos de 4 px.
- Breakpoints: `24rem`, `30rem` e `48rem`.
- Cabeçalho fixo Papel com régua inferior: 56 px no mobile (`<48rem`) e 64 px no desktop (`>=48rem`).
- Raios: cartões e painéis 10 px; campos e botões 8 px; tag 4 px. Bordas de 1 px em Régua (estrutura) ou Grafite (controles).
- Sombra discreta apenas no painel do menu, no aviso e no cartão arrastado (no escuro, mais forte).
- Foco visível: contorno de 2 px em Tinta-verde com deslocamento de 2 px.
- Alvos de toque: 44×44 px em `pointer: coarse`; 36×36 px em `pointer: fine`.

## 5. Componentes recorrentes

- **Cabeçalho desktop (`>=48rem`):** marca de 28 px + "Promptador" à esquerda; à direita, "GitHub", "Instalar app" (condicional), tema e "Copiar resultado".
- **Cabeçalho mobile (`<48rem`):** marca de 24 px (wordmark oculto visualmente abaixo de `24rem`, preservando o nome acessível), "Copiar resultado" compacto e gatilho "⋯" (`aria-label="Mais opções"`, 44×44); tema, "Instalar app" (condicional) e "GitHub" ficam no painel "Mais opções".
- **Painel "Mais opções":** Folha, borda Régua, raio 10 px, sombra discreta, sem scrim; tarja com marca de 20 px + "Promptador"; linhas de 44 px; itens de tema ("Alternar para tema escuro/claro"), "Instalar app" (condicional) e link "GitHub"; separador entre grupos.
- **Campos e botões:** campo Folha com borda Grafite e raio 8 px, 16 px; foco em Tinta-verde; botão primário com fundo Tinta e texto Papel; botão secundário/ghost Folha com borda Grafite e texto Tinta.
- **Cartão de sessão:** Folha, borda Régua, raio 10 px, sem sombra; cabeçalho separado do corpo por régua; handle de 6 pontos só em `pointer: fine`; setas ↑/↓ só em `pointer: coarse`; tag mono Tinta-verde sobre Papel; lixeira com anel de progresso de 2 px em Ferrugem durante a pressão contínua.
- **Estado vazio:** slot tracejado com borda Régua, fundo Folha, raio 10 px, texto centralizado em Grafite.
- **Aviso/toast:** fixo na base central, largura máxima de `26rem`, Folha, borda Grafite, raio 10 px, sombra discreta, ícone de 20 px (check Tinta-verde no sucesso; alerta Ferrugem no erro) e texto 14 px.
- Movimento: transições de 120 ms em painel, chevron e cartão, removidas em `prefers-reduced-motion: reduce`.

## 6. Acessibilidade

- Temas claro e escuro com a mesma hierarquia; nunca depender só de cor.
- Rótulos associados, `aria-label` em botões de ícone, `aria-expanded` no colapso e no menu, `aria-live` nos avisos e no toast.
- Ordem de tabulação: cabeçalho, barra de adição, cartões e controles internos; foco visível em todos os controles.
- Teclado e tecnologia assistiva mantêm a confirmação nativa na remoção; ⌘/Ctrl, Esc, ↑/↓, Home/End e Enter/Espaço operam o menu mobile.

## 7. Marca

- Símbolo "Sinal de prova" (pilcrow ¶ geométrico), com 12 arquivos em `docs/design/icones/` e contrato de uso em `docs/design/prompt-marca.md`; descrição e índice em `docs/02-interfaces.md` §5 e §8.
- No cabeçalho, usar o SVG inline `marca-simbolo-cor.svg` no tema claro ou `marca-simbolo-cor-escuro.svg` no tema escuro, em 28 px no desktop, 24 px no mobile e 20 px na tarja do menu; `marca-simbolo-mono.svg` para uso monocromático.
- Favicon e ícones do PWA usam o tile Tinta com o símbolo; ver arquivos e usos em `docs/02-interfaces.md` §8.
- As capturas de referência usam um placeholder geométrico; a marca final deve substituí-lo sem alterar layout, tamanhos ou cores de contorno.
