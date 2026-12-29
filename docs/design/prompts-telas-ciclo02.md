# Prompts de telas — promptador-html (ciclo 02)

- **Versão:** 1.0 (rascunho)
- **Data:** 2026-12-29
- **Status:** proposto para aprovação
- **Ferramenta:** Google Stitch (Stitch with Google); notas e fontes em `notas-ferramenta-ciclo02.md`
- **Referências:** `estilo-base-ciclo02.md`, `descricao-telas-ciclo02.md`

## Como usar

1. Crie um único projeto no Stitch em modo **Web** (não App), com um nome como "Promptador — ciclo 02"; use o modo de maior qualidade/raciocínio disponível e evite o modo Redesign.
2. Envie os prompts na ordem, um por vez, no mesmo projeto e na mesma sessão; aguarde a geração terminar antes do próximo. O Prompt 1 já contém o bloco de diretrizes gerais copiado literalmente de `estilo-base-ciclo02.md`; os demais não repetem o bloco.
3. Cada batch pede 4 telas, dentro do limite de 5 telas por geração registrado em `notas-ferramenta-ciclo02.md`. Se o Stitch gerar menos telas, telas misturadas ou textos errados, use um prompt da seção "Prompts de ajuste" ou repita apenas a descrição da tela faltante na mesma sessão.
4. Salve as telas geradas em `docs/design/telas/` como PNG, com os nomes de arquivo exatos indicados em cada item (formato `NN-tela-estado-tamanho.png`). Use apenas dados sintéticos; não há rodapé em nenhuma tela.
5. Confira em cada tela: textos em pt-BR exatamente iguais aos entre aspas, paleta e tema corretos, fontes do sistema, sem gradientes/vidro/ícones de biblioteca, cabeçalho fixo e os controles de reordenar/remover conforme a plataforma.

## Prompt 1 — primeiro lote (4 telas)

```text
PROMPTADOR — DIRETRIZES GERAIS (CICLO 02)
Produto: página web única, offline, pt-BR, para compor prompts em sessões de título + conteúdo (título vira tag HTML; conteúdo livre). Estilo "folha de prova": papel neutro, tinta escura, réguas finas, acento tinta verde; cartões como folhas planas. Limpo e discreto; sem rodapé, gradientes, vidro, texturas, sombras decorativas ou marcas de terceiros. Ícones SVG inline (20 px, traço 1,75); fontes do sistema; sem webfont ou imagem externa. Todo texto visível em pt-BR, exatamente as strings entre aspas; conteúdo de exemplo sintético.
Cores claro/escuro: Papel #F3F2ED/#131512 (fundo); Folha #FDFCF8/#1B1E1A (superfícies); Tinta #191B17/#EEEBE0 (texto, botão primário); Grafite #5E6259/#A7AC9F (texto secundário, borda de controle); Régua #D8D6CB/#343830 (bordas/divisores); Tinta-verde #1C6B58/#6FD0B6 (foco, tag, arraste, gatilho aberto); Ferrugem #A93122/#FF9180 (erro, inválido, alerta). Contraste AA: texto >=4,5:1; controles/foco >=3:1; primário fundo Tinta com texto Papel.
Tipografia: UI system-ui, -apple-system, "Segoe UI", Roboto, Arial; mono ui-monospace, "SFMono-Regular", "Cascadia Mono", Consolas. Wordmark 18/700 desktop e 16/700 mobile; campos/conteúdo 16 px (conteúdo entrelinha 1,6); botões 15/600 desktop e 14/600 mobile; tag mono 13/500; avisos 14 px.
Layout: coluna única, máx. 48rem, padding 16 px (24 px >=30rem); espaço em múltiplos de 4 px; breakpoints 24rem, 30rem, 48rem. Cabeçalho fixo Papel com régua inferior: 56 px no mobile (<48rem), 64 px no desktop (>=48rem). Superfícies planas; sombra só em painel de menu, aviso e cartão arrastado. Raios: cartões/painéis 10 px, campos/botões 8 px, tag 4 px. Bordas 1 px Régua (estrutura) ou Grafite (controles).
Cabeçalho mobile: marca 24 px (nome oculto <24rem), "Copiar resultado" primário compacto e gatilho 44x44 "⋯" ("Mais opções"); tema, "Instalar app" (condicional) e "GitHub" (link de texto sublinhado, sem ícone) ficam no painel "Mais opções": Folha, borda Régua, raio 10, sombra discreta, tarja com marca 20 px + "Promptador", linhas 44 px, separador, sem scrim. Desktop: marca 28 px + "Promptador" à esquerda; à direita "GitHub", "Instalar app" fantasma, tema e "Copiar resultado".
Componentes: campo Folha, borda Grafite, raio 8, 16 px; barra de adição com "Título da nova sessão" + "Adicionar" (ícone +; lado a lado >=30rem, empilhados antes), erro em Ferrugem abaixo. Cartão Folha, borda Régua, raio 10, lista 12 px: handle de 6 pontos (só pointer:fine), chevron, título inline, tag mono Tinta-verde sobre Papel, lixeira; textarea ("Escreva o conteúdo desta sessão…") separada por régua. Em <48rem o cabeçalho tem 2 linhas: chevron/título/lixeira e tag + setas. Em pointer:coarse: sem handle, setas ↑/↓ 44x44 visíveis; em pointer:fine: handle visível, setas ocultas. Vazio: slot tracejado com "Nenhuma sessão ainda. Adicione a primeira acima." centralizado. Aviso fixo embaixo: máx. 26rem, Folha, borda Grafite, raio 10, sombra discreta, ícone sucesso Tinta-verde ou alerta Ferrugem, texto 14 px.
Acessibilidade: foco 2 px Tinta-verde (offset 2 px); alvos 44 coarse / 36 fine; temas claro/escuro com mesma hierarquia; nunca só cor; preservar rótulos, aria-live e textos; transições 120 ms respeitam prefers-reduced-motion.

Projeto Promptador: página web única e responsiva. Modo Web, sem moldura de celular, de navegador ou barra de status nativa. Gere as 4 telas separadas abaixo no mesmo projeto, com títulos iguais aos nomes de arquivo, todo texto visível em pt-BR e dados sintéticos. Não crie rodapé.

1. "01-sessoes-claro-desktop-1280x800" (1280×800, claro): cabeçalho desktop fixo com marca geométrica simples de 28 px, "Promptador", link "GitHub", botão fantasma "Instalar app" com ícone de download, ícone de lua e botão primário "Copiar resultado". Abaixo, barra de adição com campo "Título da nova sessão" e botão "Adicionar" com ícone de mais. Três cartões: "Vaga 1" expandido com tag "vaga_1" e conteúdo sintético de duas linhas; "Ação & Reação" colapsado com tag "acao_reacao"; "Pós-venda" expandido vazio com placeholder "Escreva o conteúdo desta sessão…". Handle de 6 pontos visível, sem setas, lixeira no fim do cabeçalho.

2. "02-sessoes-escuro-desktop-1280x800" (1280×800, escuro): mesmo layout com cores escuras; sem "Instalar app"; ícone de sol; dois cartões ("Vaga 1" expandido com conteúdo e "Ação & Reação" colapsado).

3. "03-vazio-claro-desktop-1280x800" (1280×800, claro): mesmo cabeçalho sem "Instalar app"; barra de adição normal; lista vazia com slot tracejado e a mensagem exata "Nenhuma sessão ainda. Adicione a primeira acima."; "Copiar resultado" desabilitado (discreto, texto Grafite) com a dica "Nada para copiar" à esquerda.

4. "04-erro-titulo-claro-desktop-1280x800" (1280×800, claro): dois cartões com conteúdo; campo da barra de adição com borda Ferrugem e título sintético inválido "???"; abaixo do campo, ícone de alerta e a mensagem exata "Informe um título com pelo menos uma letra ou número." em Ferrugem.
```

## Prompt 2 — segundo lote (4 telas)

```text
Continue no mesmo projeto e nas diretrizes gerais já enviadas no Prompt 1, sem refazer as telas anteriores. Gere as 4 novas telas separadas abaixo, em modo Web, com títulos iguais aos nomes de arquivo, textos em pt-BR e dados sintéticos.

1. "05-edicao-invalida-claro-desktop-1280x800" (1280×800, claro): dois cartões; no primeiro, o título está sendo editado para "???" e a etiqueta mostra o texto exato "título inválido" em Ferrugem, com sublinha do campo em Ferrugem; o segundo cartão está normal com conteúdo; cabeçalho desktop com "Copiar resultado" habilitado e sem "Instalar app".

2. "06-arrastando-claro-desktop-1280x800" (1280×800, claro): três cartões; o terceiro está sendo arrastado pelo handle, com borda Tinta-verde, sombra elevada e cursor de arraste; entre o primeiro e o segundo cartões aparece o marcador de destino de 3 px em Tinta-verde; os demais cartões ficam normais.

3. "07-copia-sucesso-escuro-desktop-1280x800" (1280×800, escuro): cartões com conteúdo; aviso fixo na base central com fundo Folha, borda Grafite, ícone de check em Tinta-verde e o texto exato "Copiado!"; cabeçalho escuro com ícone de sol, "Instalar app" visível e "Copiar resultado" habilitado.

4. "08-copia-erro-claro-desktop-1280x800" (1280×800, claro): cartões com conteúdo; aviso fixo na base central com ícone de alerta em Ferrugem e o texto exato "Não foi possível copiar. Tente novamente."; cabeçalho claro com "Copiar resultado" habilitado e sem "Instalar app".
```

## Prompt 3 — terceiro lote (4 telas)

```text
Continue no mesmo projeto e nas diretrizes gerais do Prompt 1, sem refazer as telas anteriores. Gere as 4 novas telas separadas abaixo, em modo Web, com títulos iguais aos nomes de arquivo, textos em pt-BR e dados sintéticos.

1. "09-armazenamento-indisponivel-claro-desktop-1280x800" (1280×800, claro): cartões com conteúdo; aviso fixo na base central com ícone de alerta em Ferrugem e o texto exato "Não foi possível acessar o armazenamento local. As alterações não serão salvas."; cabeçalho claro sem "Instalar app".

2. "10-dados-corrompidos-escuro-desktop-1280x800" (1280×800, escuro): lista vazia com slot tracejado e a mensagem exata "Nenhuma sessão ainda. Adicione a primeira acima."; "Copiar resultado" desabilitado com a dica "Nada para copiar" visível; aviso fixo na base central com ícone de alerta em Ferrugem e o texto exato "Não foi possível restaurar os dados salvos. Começando um novo prompt."; cabeçalho escuro com ícone de sol e sem "Instalar app".

3. "11-sessoes-claro-mobile-320x640" (viewport 320×640, claro, sem moldura de aparelho): cabeçalho mobile de uma linha com marca de 24 px sem o nome "Promptador", botão primário compacto "Copiar resultado" e gatilho "⋯" de 44x44; barra de adição empilhada com campo "Título da nova sessão" e botão "Adicionar"; dois cartões: "Vaga 1" expandido com tag "vaga_1" e conteúdo sintético em duas linhas, e "Ação & Reação" colapsado com tag "acao_reacao"; cabeçalho de cartão em duas linhas (chevron, título e lixeira; abaixo, tag à esquerda e setas ↑/↓ à direita), sem handle, alvos de 44 px e sem rolagem horizontal.

4. "12-sessoes-escuro-mobile-320x640" (viewport 320×640, escuro, sem moldura de aparelho): mesmo layout mobile do item anterior com as cores escuras; um cartão expandido e um colapsado; cabeçalho com marca, "Copiar resultado" habilitado e gatilho "⋯"; sem handle, com setas ↑/↓ e sem rolagem horizontal.
```

## Prompt 4 — quarto lote (4 telas)

```text
Continue no mesmo projeto e nas diretrizes gerais do Prompt 1, sem refazer as telas anteriores. Gere as 4 novas telas separadas abaixo, em modo Web, com títulos iguais aos nomes de arquivo, textos em pt-BR e dados sintéticos.

1. "13-vazio-claro-mobile-320x640" (viewport 320×640, claro, sem moldura de aparelho): cabeçalho mobile com marca, "Copiar resultado" desabilitado e gatilho "⋯"; abaixo do cabeçalho, alinhada à direita, uma linha discreta em Grafite com a dica exata "Nada para copiar"; barra de adição empilhada; slot tracejado com a mensagem exata "Nenhuma sessão ainda. Adicione a primeira acima."; sem cartões e sem rolagem horizontal.

2. "14-menu-opcoes-claro-mobile-320x640" (viewport 320×640, claro, sem moldura de aparelho): mesma tela mobile com um cartão ao fundo e o painel "Mais opções" aberto logo abaixo do cabeçalho, alinhado à direita, com largura de 264 px, fundo Folha, borda Régua, raio 10 px e sombra discreta, sem escurecer o fundo; no topo do painel, tarja com marca de 20 px e "Promptador"; separador; linha com ícone de lua e "Alternar para tema escuro"; linha com ícone de download e "Instalar app"; separador; link de texto sublinhado "GitHub" sem ícone; linhas de 44 px e raio 8 px; gatilho "⋯" aberto com ícone Tinta-verde; "Copiar resultado" habilitado.

3. "15-titulo-invalido-escuro-mobile-320x640" (viewport 320×640, escuro, sem moldura de aparelho): um cartão expandido com título em edição "???" e etiqueta com o texto exato "título inválido" em Ferrugem, sublinha do campo em Ferrugem; outro cartão colapsado; cabeçalho mobile escuro com marca, "Copiar resultado" e gatilho "⋯"; setas ↑/↓ visíveis, sem handle e sem rolagem horizontal.

4. "16-erro-titulo-claro-mobile-320x640" (viewport 320×640, claro, sem moldura de aparelho): um cartão com conteúdo; campo da barra de adição com borda Ferrugem e texto "???"; abaixo do campo, ícone de alerta e a mensagem exata "Informe um título com pelo menos uma letra ou número." em Ferrugem; botão "Adicionar" empilhado em largura total; cabeçalho mobile compacto; sem rolagem horizontal.
```

## Prompt 5 — quinto lote (4 telas)

```text
Continue no mesmo projeto e nas diretrizes gerais do Prompt 1, sem refazer as telas anteriores. Gere as 4 novas telas separadas abaixo, em modo Web, com títulos iguais aos nomes de arquivo, textos em pt-BR e dados sintéticos.

1. "17-removendo-claro-mobile-320x640" (viewport 320×640, claro, sem moldura de aparelho): tela mobile com dois cartões; no primeiro, o botão de lixeira está pressionado, com o ícone em Ferrugem e um anel de progresso fino de 2 px em Ferrugem preenchendo cerca de 70% ao redor do ícone; sem diálogo ou modal; cabeçalho compacto com "Copiar resultado" habilitado e gatilho "⋯"; setas ↑/↓ visíveis e sem handle.

2. "18-falha-salvar-escuro-desktop-1280x800" (1280×800, escuro): cartões com conteúdo; aviso fixo na base central com fundo Folha, borda Grafite, ícone de alerta em Ferrugem e o texto exato "Não foi possível salvar as alterações. O prompt continua nesta sessão."; cabeçalho escuro com ícone de sol, "Copiar resultado" habilitado e sem "Instalar app".

3. "19-cinquenta-sessoes-claro-desktop-1920x1080" (1920×1080, claro): cabeçalho desktop fixo de 64 px; coluna central de 768 px com lista longa representando 50 sessões, mostrando cerca de 10 cartões visíveis em ritmo consistente (mistura de expandidos e colapsados, títulos e tags de exemplo sintéticos), sem degradação visual e sem rodapé; handle visível e sem setas.

4. "20-zoom200-claro-desktop-640x400" (viewport 640×400, claro, simulando desktop 1280×800 com zoom 200%): layout refluído sem rolagem horizontal; cabeçalho compacto de 56 px com marca de 24 px, "Promptador", "Copiar resultado" e gatilho "⋯"; barra de adição lado a lado (campo e "Adicionar"); um cartão expandido com cabeçalho em duas linhas (handle visível, chevron, título e lixeira; tag na segunda linha, sem setas).
```

## Prompts de ajuste

Use os prompts abaixo na mesma sessão do projeto, sem repetir as diretrizes gerais. Envie um por vez e gere novamente apenas as telas afetadas.

```text
Ajuste de textos: em todas as telas afetadas, troque qualquer texto visível que esteja em inglês pelo texto exato em pt-BR informado nos prompts. Preserve estas strings sem alteração: "Promptador", "Copiar resultado", "Nada para copiar", "Instalar app", "Mais opções", "GitHub", "Título da nova sessão", "Adicionar", "Escreva o conteúdo desta sessão…", "Nenhuma sessão ainda. Adicione a primeira acima.", "Informe um título com pelo menos uma letra ou número.", "título inválido", "Copiado!", "Não foi possível copiar. Tente novamente.", "Não foi possível restaurar os dados salvos. Começando um novo prompt.", "Não foi possível acessar o armazenamento local. As alterações não serão salvas.", "Não foi possível salvar as alterações. O prompt continua nesta sessão.", "Alternar para tema escuro" e "Alternar para tema claro". Não crie textos novos nem rodapé.
```

```text
Ajuste de consistência visual: alinhe as telas afetadas às diretrizes gerais do Prompt 1. Remova sombras decorativas, gradientes, vidro, texturas, cartões aninhados e ícones de biblioteca; use superfícies planas Folha sobre Papel, bordas de 1 px (Régua na estrutura, Grafite nos controles), raios de 10 px em cartões e painéis, 8 px em campos e botões, 4 px em etiquetas; tag em fonte monoespaçada Tinta-verde com fundo Papel; fonte do sistema sem webfonts; ícones em SVG inline de traço fino. Mantenha exatamente a paleta clara ou escura do Prompt 1.
```

```text
Ajuste de tema escuro: aplique a paleta escura exata (Papel #131512, Folha #1B1E1A, Tinta #EEEBE0, Grafite #A7AC9F, Régua #343830, Tinta-verde #6FD0B6, Ferrugem #FF9180) nas telas afetadas, mantendo a mesma hierarquia, contraste e disposição do tema claro. Recoloque a tag em Tinta-verde sobre Papel, o botão primário com fundo Tinta e texto Papel e os avisos em Folha com borda Grafite.
```

```text
Ajuste do cabeçalho mobile: mantenha o cabeçalho fixo em uma única linha de 56 px, com a marca de 24 px sem o nome "Promptador" em 320 px, o botão "Copiar resultado" e o gatilho "⋯" de 44x44. Não mostre "GitHub", "Instalar app" nem o botão de tema fora do painel "Mais opções" no mobile. No desktop, mantenha as ações inline: "GitHub", "Instalar app" (quando aplicável), tema e "Copiar resultado". Não crie rodapé.
```

```text
Ajuste do painel "Mais opções": painel ancorado abaixo do cabeçalho à direita, largura de 264 px, Folha, borda Régua, raio 10 px, sombra discreta e sem escurecer o fundo; tarja com marca de 20 px e "Promptador"; linhas de 44 px com raio 8 px e ícone de 20 px; itens "Alternar para tema escuro" (ou "Alternar para tema claro"), "Instalar app" e o link de texto sublinhado "GitHub" sem ícone, separados por réguas; preserve o botão "Copiar resultado" no cabeçalho e o foco visível.
```

```text
Ajuste de estados de lista e remoção: em desktop com pointer fino, mostre o handle de 6 pontos e oculte as setas; em pointer grosso, oculte o handle e mostre setas ↑/↓ de 44x44. No cartão em arraste, use borda Tinta-verde, sombra elevada e marcador de destino de 3 px em Tinta-verde entre cartões. Na remoção pressionada, mostre o ícone da lixeira em Ferrugem com anel de progresso fino de 2 px ao redor, sem diálogo nativo.
```

```text
Ajuste de mobile 320 px: remova qualquer rolagem horizontal, empilhe o campo de título e o botão "Adicionar" em largura total, use alvos de 44x44 nos controles e cabeçalho de cartão em duas linhas (chevron, título e lixeira na primeira; tag à esquerda e setas ↑/↓ à direita na segunda), sem handle. Mantenha a mensagem de vazio e a dica "Nada para copiar" dentro da largura da tela.
```

```text
Ajuste de avisos: posicione o aviso fixo na base central, com largura máxima de 26rem, fundo Folha, borda de 1 px Grafite, raio 10 px, sombra discreta, ícone de 20 px (check Tinta-verde para "Copiado!" ou alerta Ferrugem para erros) e texto de 14 px em Tinta. Use exatamente o texto completo indicado na tela afetada, sem abreviar nem traduzir, e não cubra o conteúdo permanentemente.
```
