# Prompts de telas — promptador-html (ciclo 02)

- **Versão:** 1.1 (rascunho)
- **Data:** 2026-12-29
- **Status:** proposto para aprovação
- **Ferramenta:** Google Stitch (Stitch with Google); notas e fontes em `notas-ferramenta-ciclo02.md`
- **Referências:** `estilo-base-ciclo02.md`, `descricao-telas-ciclo02.md`

## Como usar

1. Crie um único projeto no Stitch em modo **Web** (não App), com um nome como "Promptador — ciclo 02"; use o modo de maior qualidade/raciocínio disponível e evite o modo Redesign.
2. Envie os prompts na ordem, um por vez, no mesmo projeto e na mesma sessão; aguarde a geração terminar antes do próximo. O Prompt 1 já contém o bloco de diretrizes gerais copiado literalmente de `estilo-base-ciclo02.md`; o Prompt 2 não repete o bloco.
3. O conjunto tem **12 capturas de referência em `docs/design/telas/`**: 6 telas claras geradas no Stitch (Prompt 1 com 3 e Prompt 2 com 3, dentro do limite de 5 telas por geração registrado em `notas-ferramenta-ciclo02.md`) e 6 versões escuras derivadas delas pela troca dos tokens de cor, com ícone de tema sol e rótulo "Alternar para tema claro". Os demais estados (avisos, arraste, remoção, 50 itens, zoom 200% etc.) são derivados das telas e definidos em `descricao-telas-ciclo02.md`; o prompt de ajuste de tema escuro fica como alternativa para refazer a troca no Stitch.
4. Salve as telas geradas em `docs/design/telas/` como PNG, com os nomes de arquivo exatos indicados em cada item (formato `NN-tela-estado-tamanho.png`). Use apenas dados sintéticos; não há rodapé em nenhuma tela.
5. Confira em cada tela: textos em pt-BR exatamente iguais aos entre aspas, paleta clara correta, fontes do sistema, sem gradientes/vidro/ícones de biblioteca, cabeçalho fixo e os controles de reordenar/remover conforme a plataforma.

## Prompt 1 — primeiro lote (3 telas)

```text
PROMPTADOR — DIRETRIZES GERAIS (CICLO 02)
Produto: página web única, offline, pt-BR, para compor prompts em sessões de título + conteúdo (título vira tag HTML; conteúdo livre). Estilo "folha de prova": papel neutro, tinta escura, réguas finas, acento tinta verde; cartões como folhas planas. Limpo e discreto; sem rodapé, gradientes, vidro, texturas, sombras decorativas ou marcas de terceiros. Ícones SVG inline (20 px, traço 1,75); fontes do sistema; sem webfont ou imagem externa. Todo texto visível em pt-BR, exatamente as strings entre aspas; conteúdo de exemplo sintético.
Cores claro/escuro: Papel #F3F2ED/#131512 (fundo); Folha #FDFCF8/#1B1E1A (superfícies); Tinta #191B17/#EEEBE0 (texto, botão primário); Grafite #5E6259/#A7AC9F (texto secundário, borda de controle); Régua #D8D6CB/#343830 (bordas/divisores); Tinta-verde #1C6B58/#6FD0B6 (foco, tag, arraste, gatilho aberto); Ferrugem #A93122/#FF9180 (erro, inválido, alerta). Contraste AA: texto >=4,5:1; controles/foco >=3:1; primário fundo Tinta com texto Papel.
Tipografia: UI system-ui, -apple-system, "Segoe UI", Roboto, Arial; mono ui-monospace, "SFMono-Regular", "Cascadia Mono", Consolas. Wordmark 18/700 desktop e 16/700 mobile; campos/conteúdo 16 px (conteúdo entrelinha 1,6); botões 15/600 desktop e 14/600 mobile; tag mono 13/500; avisos 14 px.
Layout: coluna única, máx. 48rem, padding 16 px (24 px >=30rem); espaço em múltiplos de 4 px; breakpoints 24rem, 30rem, 48rem. Cabeçalho fixo Papel com régua inferior: 56 px no mobile (<48rem), 64 px no desktop (>=48rem). Superfícies planas; sombra só em painel de menu, aviso e cartão arrastado. Raios: cartões/painéis 10 px, campos/botões 8 px, tag 4 px. Bordas 1 px Régua (estrutura) ou Grafite (controles).
Cabeçalho mobile: marca 24 px (nome oculto <24rem), "Copiar resultado" primário compacto e gatilho 44x44 "⋯" ("Mais opções"); tema, "Instalar app" (condicional) e "GitHub" (link de texto sublinhado, sem ícone) ficam no painel "Mais opções": Folha, borda Régua, raio 10, sombra discreta, tarja com marca 20 px + "Promptador", linhas 44 px, separador, sem scrim. Desktop: marca 28 px + "Promptador" à esquerda; à direita "GitHub", "Instalar app" fantasma, tema e "Copiar resultado".
Componentes: campo Folha, borda Grafite, raio 8, 16 px; barra de adição com "Título da nova sessão" + "Adicionar" (ícone +; lado a lado >=30rem, empilhados antes), erro em Ferrugem abaixo. Cartão Folha, borda Régua, raio 10, lista 12 px: handle de 6 pontos (só pointer:fine), chevron, título inline, tag mono Tinta-verde sobre Papel, lixeira; textarea ("Escreva o conteúdo desta sessão…") separada por régua. Em <48rem o cabeçalho tem 2 linhas: chevron/título/lixeira e tag + setas. Em pointer:coarse: sem handle, setas ↑/↓ 44x44 visíveis; em pointer:fine: handle visível, setas ocultas. Vazio: slot tracejado com "Nenhuma sessão ainda. Adicione a primeira acima." centralizado. Aviso fixo embaixo: máx. 26rem, Folha, borda Grafite, raio 10, sombra discreta, ícone sucesso Tinta-verde ou alerta Ferrugem, texto 14 px.
Acessibilidade: foco 2 px Tinta-verde (offset 2 px); alvos 44 coarse / 36 fine; temas claro/escuro com mesma hierarquia; nunca só cor; preservar rótulos, aria-live e textos; transições 120 ms respeitam prefers-reduced-motion.

Gere as 3 telas separadas abaixo no mesmo projeto, em modo Web, sem moldura de aparelho ou navegador, todas no tema claro, com títulos iguais aos nomes de arquivo, todo texto visível em pt-BR e dados sintéticos. Não crie rodapé.

1. "01-sessoes-claro-desktop-1280x800" (1280×800, claro): cabeçalho desktop fixo com marca geométrica simples de 28 px, "Promptador", link "GitHub", botão fantasma "Instalar app" com ícone de download, ícone de lua e botão primário "Copiar resultado". Abaixo, barra de adição com campo "Título da nova sessão" e botão "Adicionar" com ícone de mais. Três cartões: "Vaga 1" expandido com tag "vaga_1" e conteúdo sintético de duas linhas; "Ação & Reação" colapsado com tag "acao_reacao"; "Pós-venda" expandido vazio com placeholder "Escreva o conteúdo desta sessão…". Handle de 6 pontos visível, sem setas, lixeira no fim do cabeçalho.

2. "02-vazio-claro-desktop-1280x800" (1280×800, claro): mesmo cabeçalho sem "Instalar app"; barra de adição normal; lista vazia com slot tracejado e a mensagem exata "Nenhuma sessão ainda. Adicione a primeira acima."; "Copiar resultado" desabilitado (discreto, texto Grafite) com a dica "Nada para copiar" à esquerda.

3. "03-titulos-erro-claro-desktop-1280x800" (1280×800, claro): dois cartões; o primeiro expandido com título "Vaga 1", tag "vaga_1" e conteúdo sintético; o segundo expandido com título em edição "???" e etiqueta exata "título inválido" em Ferrugem, com sublinha do campo em Ferrugem; barra de adição com campo "???" e borda Ferrugem, e abaixo ícone de alerta com a mensagem exata "Informe um título com pelo menos uma letra ou número." em Ferrugem; cabeçalho com "Copiar resultado" habilitado e sem "Instalar app".
```

## Prompt 2 — segundo lote (3 telas)

```text
Continue no mesmo projeto e nas diretrizes gerais já enviadas no Prompt 1, sem refazer as telas anteriores. Gere as 3 novas telas separadas abaixo, em modo Web, todas no tema claro, com títulos iguais aos nomes de arquivo, textos em pt-BR e dados sintéticos.

1. "04-sessoes-claro-mobile-320x640" (viewport 320×640, claro, sem moldura de aparelho): cabeçalho mobile de uma linha com marca de 24 px sem o nome "Promptador", botão primário compacto "Copiar resultado" e gatilho "⋯" de 44x44; barra de adição empilhada com campo "Título da nova sessão" e botão "Adicionar"; dois cartões: "Vaga 1" expandido com tag "vaga_1" e conteúdo sintético em duas linhas, e "Ação & Reação" colapsado com tag "acao_reacao"; cabeçalho de cartão em duas linhas (chevron, título e lixeira; abaixo, tag à esquerda e setas ↑/↓ à direita), sem handle, alvos de 44 px e sem rolagem horizontal.

2. "05-menu-opcoes-claro-mobile-320x640" (viewport 320×640, claro, sem moldura de aparelho): tela mobile com um cartão ao fundo e o painel "Mais opções" aberto logo abaixo do cabeçalho, alinhado à direita, com largura de 264 px, fundo Folha, borda Régua, raio 10 px e sombra discreta, sem escurecer o fundo; no topo do painel, tarja com marca de 20 px e "Promptador"; separador; linha com ícone de lua e "Alternar para tema escuro"; linha com ícone de download e "Instalar app"; separador; link de texto sublinhado "GitHub" sem ícone; linhas de 44 px e raio 8 px; gatilho "⋯" aberto com ícone Tinta-verde; "Copiar resultado" habilitado.

3. "06-vazio-claro-mobile-320x640" (viewport 320×640, claro, sem moldura de aparelho): cabeçalho mobile com marca, "Copiar resultado" desabilitado e gatilho "⋯"; abaixo do cabeçalho, alinhada à direita, uma linha discreta em Grafite com a dica exata "Nada para copiar"; barra de adição empilhada; slot tracejado com a mensagem exata "Nenhuma sessão ainda. Adicione a primeira acima."; sem cartões e sem rolagem horizontal.
```

## Prompts de ajuste

Use os prompts abaixo na mesma sessão do projeto, sem repetir as diretrizes gerais. Envie um por vez e gere novamente apenas as telas afetadas.

```text
Ajuste de textos: em todas as telas afetadas, troque qualquer texto visível que esteja em inglês pelo texto exato em pt-BR informado nos prompts. Preserve estas strings sem alteração: "Promptador", "Copiar resultado", "Nada para copiar", "Instalar app", "Mais opções", "GitHub", "Título da nova sessão", "Adicionar", "Escreva o conteúdo desta sessão…", "Nenhuma sessão ainda. Adicione a primeira acima.", "Informe um título com pelo menos uma letra ou número.", "título inválido", "Copiado!", "Não foi possível copiar. Tente novamente.", "Não foi possível restaurar os dados salvos. Começando um novo prompt.", "Não foi possível acessar o armazenamento local. As alterações não serão salvas.", "Não foi possível salvar as alterações. O prompt continua nesta sessão.", "Alternar para tema escuro" e "Alternar para tema claro". Não crie textos novos nem rodapé.
```

```text
Ajuste de consistência visual: alinhe as telas afetadas às diretrizes gerais do Prompt 1. Remova sombras decorativas, gradientes, vidro, texturas, cartões aninhados e ícones de biblioteca; use superfícies planas Folha sobre Papel, bordas de 1 px (Régua na estrutura, Grafite nos controles), raios de 10 px em cartões e painéis, 8 px em campos e botões, 4 px em etiquetas; tag em fonte monoespaçada Tinta-verde com fundo Papel; fonte do sistema sem webfonts; ícones em SVG inline de traço fino. Mantenha exatamente a paleta clara do Prompt 1.
```

```text
Ajuste de tema escuro (ao final, opcional): aplique a paleta escura exata (Papel #131512, Folha #1B1E1A, Tinta #EEEBE0, Grafite #A7AC9F, Régua #343830, Tinta-verde #6FD0B6, Ferrugem #FF9180) nas telas claras já geradas, mantendo a mesma hierarquia, contraste e disposição. Recoloque a tag em Tinta-verde sobre Papel, o botão primário com fundo Tinta e texto Papel, o aviso em Folha com borda Grafite e o ícone de tema como sol. Não crie telas novas nem altere textos.
```

```text
Ajuste do cabeçalho mobile: mantenha o cabeçalho fixo em uma única linha de 56 px, com a marca de 24 px sem o nome "Promptador" em 320 px, o botão "Copiar resultado" e o gatilho "⋯" de 44x44. Não mostre "GitHub", "Instalar app" nem o botão de tema fora do painel "Mais opções" no mobile. No desktop, mantenha as ações inline: "GitHub", "Instalar app" (quando aplicável), tema e "Copiar resultado". Não crie rodapé.
```

```text
Ajuste do painel "Mais opções": painel ancorado abaixo do cabeçalho à direita, largura de 264 px, Folha, borda Régua, raio 10 px, sombra discreta e sem escurecer o fundo; tarja com marca de 20 px e "Promptador"; linhas de 44 px com raio 8 px e ícone de 20 px; itens "Alternar para tema escuro" (ou "Alternar para tema claro"), "Instalar app" e o link de texto sublinhado "GitHub" sem ícone, separados por réguas; preserve o botão "Copiar resultado" no cabeçalho e o foco visível.
```

```text
Ajuste de mobile 320 px: remova qualquer rolagem horizontal, empilhe o campo de título e o botão "Adicionar" em largura total, use alvos de 44x44 nos controles e cabeçalho de cartão em duas linhas (chevron, título e lixeira na primeira; tag à esquerda e setas ↑/↓ à direita na segunda), sem handle. Mantenha a mensagem de vazio e a dica "Nada para copiar" dentro da largura da tela.
```

```text
Ajuste de avisos: posicione o aviso fixo na base central, com largura máxima de 26rem, fundo Folha, borda de 1 px Grafite, raio 10 px, sombra discreta, ícone de 20 px (check Tinta-verde para "Copiado!" ou alerta Ferrugem para erros) e texto de 14 px em Tinta. Use exatamente o texto completo indicado na tela afetada, sem abreviar nem traduzir, e não cubra o conteúdo permanentemente.
```
