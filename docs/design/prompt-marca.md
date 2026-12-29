# Prompt da marca — promptador-html (ciclo 02)

- **Versão:** 1.0 (rascunho)
- **Data:** 2026-12-29
- **Status:** proposto para aprovação
- **Ferramenta:** ChatGPT (geração de imagens)
- **Direção aprovada:** 2 — Sinal de prova (¶)
- **Referências:** `docs/design/briefing.md`, `estilo-base-ciclo02.md`, `docs/design/telas/` e `notas-ferramenta-ciclo02.md`

## 1. Decisão e identidade

- **Escopo:** apenas o ícone/símbolo do aplicativo; sem wordmark, sem letras e sem o nome "Promptador" dentro do símbolo.
- **Conceito:** "Sinal de prova" — o sinal tipográfico de parágrafo (¶) como unidade de composição do prompt, com ar editorial de folha de prova.
- **Forma:** pilcrow geométrico, preenchido, com bojo superior arredondado e duas hastes verticais paralelas; espessura uniforme, sem serifa, sem inclinação, sem caixa externa e desenhado como geometria própria (não digitar o caractere em uma fonte).
- **Cores (tokens de `estilo-base-ciclo02.md`):**
  - Símbolo sobre fundo claro: hastes em Tinta `#191B17` e bojo em Tinta-verde `#1C6B58`, sobre fundo transparente.
  - Símbolo sobre fundo escuro: hastes em Tinta `#EEEBE0` e bojo em Tinta-verde `#6FD0B6`, sobre fundo transparente.
  - Ícone e favicon: fundo Tinta `#191B17`, hastes Papel `#F3F2ED` e bojo Tinta-verde `#6FD0B6`; cantos arredondados de 22% nas versões "any" e favicon; fundo cheio, sem cantos arredondados, na versão mascarável.
  - Monocromático: silhueta preta `#000000` sobre fundo transparente, sem acento.
- **Proibido:** gradientes, sombras, brilho, textura, 3D, contorno decorativo, letras, marcas d'água, molduras de aplicativo ou elementos de interface.
- **Legibilidade:** o símbolo precisa ser reconhecível em 16 e 32 px; em 16 px, simplifique se necessário sem mudar a silhueta, mantendo espessuras de pelo menos 2 px na grade final.

## 2. Como usar

1. Abra uma conversa nova no ChatGPT com geração de imagens e envie o **Prompt 1**. Não anexe imagens de terceiros; as referências de estilo estão descritas em texto.
2. Confira o símbolo mestre em 16 e 32 px, a silhueta, as cores e o aviso da ferramenta sobre SVG vetorial, transparência e tamanhos exatos.
3. Com o símbolo mestre aprovado, envie o **Prompt 2** na mesma conversa para gerar as variantes e os arquivos finais. Se a ferramenta não permitir algum formato, peça o aviso explícito; não aceite SVG que seja apenas um bitmap embutido.
4. Salve os arquivos em `docs/design/icones/` com os nomes exatos da tabela da seção 5. Os SVGs precisam ser texto vetorial editável; os PNGs precisam de canal alfa verdadeiro e tamanho exato.
5. Use um dos prompts de ajuste da seção 6 apenas se necessário, sempre na mesma conversa.

## 3. Prompt 1 — símbolo mestre

```text
Crie o símbolo da marca Promptador, um app de composição de prompts estruturados em sessões de título + conteúdo. A identidade visual é "folha de prova": papel neutro, tinta escura, réguas finas e um único acento em tinta verde. O símbolo é um sinal de parágrafo (¶) geométrico, preenchido, sem serifa e sem inclinação, desenhado como geometria própria (não use uma fonte ou o caractere digitado).

Forma: bojo fechado no topo, com cantos arredondados de raio pequeno e constante, ligado a duas hastes verticais paralelas que descem abaixo do bojo. Use espessura uniforme e formas cheias, sem contorno vazado, sem serifa, sem inclinação, sem caixa externa e sem detalhes finos. Na grade de referência 64×64, o símbolo inteiro deve ocupar cerca de 24 px de largura por 44 px de altura, centralizado, de modo que todos os pontos fiquem dentro do círculo seguro central de 80% (raio 25,6 px na grade 64×64).

Cores exatas: hastes em Tinta #191B17 e bojo em Tinta-verde #1C6B58. Fundo transparente de verdade, sem tile, sem borda, sem sombra, sem gradiente, sem textura, sem brilho, sem 3D e sem texto.

Gere um único símbolo mestre quadrado em PNG de alta resolução (1024×1024 ou maior), com fundo transparente e o símbolo centralizado. Mostre também uma prévia pequena em 16×16 px e 32×32 px para conferir a leitura. Antes de gerar, verifique e informe explicitamente se a sua versão consegue exportar SVG vetorial, PNG com transparência real e tamanhos exatos; se não conseguir algum desses formatos, avise e entregue o que for possível sem simular SVG com bitmap.
```

## 4. Prompt 2 — variações e arquivos finais

```text
A partir do símbolo mestre aprovado, preserve exatamente a mesma geometria, proporções e leitura em tamanhos pequenos, sem redesenhar a forma e sem adicionar texto, sombra, gradiente, textura ou contorno decorativo. Gere as variações abaixo como arquivos separados, com os nomes indicados.

A) SVGs do símbolo, com viewBox="0 0 64 64", fundo transparente, sem <style>, sem atributos style="", sem filtros, sem <image> e sem máscaras; use atributos de apresentação fill e agrupe as formas em <g id="marca-tinta"> para a cor principal e <g id="marca-acento"> para o bojo:
1. marca-simbolo-cor.svg — hastes #191B17, bojo #1C6B58.
2. marca-simbolo-cor-escuro.svg — hastes #EEEBE0, bojo #6FD0B6.
3. marca-simbolo-mono.svg — todas as formas em #000000.

B) Favicon e ícones em PNG com canal alfa verdadeiro, usando uma forma quadrada de cantos arredondados com raio de 22% do lado, fundo Tinta #191B17, hastes Papel #F3F2ED e bojo Tinta-verde #6FD0B6; os cantos ficam transparentes fora do quadrado arredondado:
4. marca-favicon-cor-32.svg — o mesmo tile em SVG vetorial, viewBox="0 0 32 32".
5. marca-favicon-cor-16.png — 16×16 px, com a silhueta legível e sem detalhes abaixo de 2 px.
6. marca-favicon-cor-32.png — 32×32 px.
7. marca-icone-cor-192.png — 192×192 px, o símbolo dentro da área segura central.
8. marca-icone-cor-512.png — 512×512 px, o símbolo dentro da área segura central.

C) Ícones mascaráveis, com fundo Tinta #191B17 sólido cobrindo todo o quadrado (sem cantos arredondados, sem transparência e sem borda), hastes Papel #F3F2ED, bojo Tinta-verde #6FD0B6; mantenha o símbolo inteiro dentro do círculo seguro central de 80% do lado, sem conteúdo importante fora dele:
9. marca-icone-mascara-192.png — 192×192 px.
10. marca-icone-mascara-512.png — 512×512 px.

D) Ícones monocromáticos, com fundo transparente e apenas o símbolo em preto puro #000000, sem tile e sem acento, centralizado e dentro da área segura central:
11. marca-icone-mono-192.png — 192×192 px.
12. marca-icone-mono-512.png — 512×512 px.

Entregue cada arquivo separadamente, com o nome indicado. Se a ferramenta não permitir SVG vetorial, transparência real ou tamanho exato de algum item, informe explicitamente qual limitação encontrou e entregue o mestre em alta resolução e os formatos disponíveis; não converta bitmap em SVG nem preencha fundo branco onde deveria ser transparente.
```

## 5. Arquivos esperados em `docs/design/icones/`

| Arquivo | Formato | Tamanho | Uso | Observações |
| --- | --- | --- | --- | --- |
| `marca-simbolo-cor.svg` | SVG vetorial | viewBox 64×64 | Cabeçalho inline no tema claro | Fundo transparente; Tinta `#191B17` + Tinta-verde `#1C6B58`; grupos `marca-tinta` e `marca-acento` |
| `marca-simbolo-cor-escuro.svg` | SVG vetorial | viewBox 64×64 | Cabeçalho inline no tema escuro | Fundo transparente; Tinta `#EEEBE0` + Tinta-verde `#6FD0B6` |
| `marca-simbolo-mono.svg` | SVG vetorial | viewBox 64×64 | Uso monocromático e máscaras | Fundo transparente; tudo em `#000000` |
| `marca-favicon-cor-32.svg` | SVG vetorial | viewBox 32×32 | Favicon vetorial | Tile Tinta com cantos arredondados de 22% |
| `marca-favicon-cor-16.png` | PNG RGBA | 16×16 | Favicon | Tile Tinta; legível em 16 px |
| `marca-favicon-cor-32.png` | PNG RGBA | 32×32 | Favicon | Tile Tinta |
| `marca-icone-cor-192.png` | PNG RGBA | 192×192 | Manifest PWA (`any`) | Tile Tinta arredondado; área segura |
| `marca-icone-cor-512.png` | PNG RGBA | 512×512 | Manifest PWA (`any`) | Tile Tinta arredondado; área segura |
| `marca-icone-mascara-192.png` | PNG RGBA opaco | 192×192 | Manifest PWA (`maskable`) | Fundo Tinta cheio; símbolo no círculo central de 80% |
| `marca-icone-mascara-512.png` | PNG RGBA opaco | 512×512 | Manifest PWA (`maskable`) | Fundo Tinta cheio; símbolo no círculo central de 80% |
| `marca-icone-mono-192.png` | PNG RGBA | 192×192 | Manifest PWA (`monochrome`) | Fundo transparente; símbolo `#000000` |
| `marca-icone-mono-512.png` | PNG RGBA | 512×512 | Manifest PWA (`monochrome`) | Fundo transparente; símbolo `#000000` |

Não gerar `.ico` nem `.icns`: o briefing não pede empacotamento desktop. O favicon usa SVG e PNG de 16/32 px.

## 6. Prompts de ajuste

Use apenas se o resultado precisar de correção, na mesma conversa.

```text
Ajuste de geometria: mantenha o símbolo como um sinal de parágrafo (¶) geométrico preenchido, com bojo superior arredondado e duas hastes verticais paralelas de espessura uniforme. Corrija para que não pareça uma letra P comum, um alfinete, uma lupa ou um ícone de documento; aumente a separação entre as hastes e o bojo se estiverem ambíguos, mantenha as formas cheias, sem serifa, sem inclinação, sem contorno fino e sem sombra. Preserve as cores exatas e o fundo transparente.
```

```text
Ajuste para 16 e 32 px: simplifique apenas o necessário para que a silhueta do pilcrow continue legível em 16×16 px, com hastes e bojo sem desaparecer. Não acrescente detalhes, letras, contornos externos, sombras ou cores novas; mantenha a mesma geometria, as mesmas proporções e os arquivos nos tamanhos exatos pedidos.
```

```text
Ajuste de consistência de arquivos: gere novamente as variantes a partir do mesmo símbolo mestre, sem alterar a geometria entre elas. Os SVGs precisam ser vetoriais de verdade, com viewBox="0 0 64 64" (ou 32×32 no favicon), fundo transparente, sem <style>, sem style="", sem <image>, sem filtros e com os grupos marca-tinta e marca-acento; os PNGs precisam ter os tamanhos exatos, canal alfa real e os nomes de arquivo indicados.
```
