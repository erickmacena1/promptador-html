# Notas das ferramentas de design — promptador-html (ciclo 02)

- **Versão:** 1.7 (rascunho)
- **Data da consulta:** 2026-12-29
- **Ferramentas indicadas no briefing:** Google Stitch (telas) e ChatGPT (marca, Etapa B)

## 1. Google Stitch (telas)

### 1.1 Fontes consultadas em 2026-12-29

- Google Blog — "Introducing 'vibe design' with Stitch" (2026-03-18): https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-ai-ui-design/ (acesso direto; anúncio do canvas infinito nativo em IA, agente de design, DESIGN.md, protótipos, voz, MCP/Skills e exportações).
- Stitch — `llms.txt` (oficial, acesso direto): https://stitch.withgoogle.com/llms.txt (framework de prompt em 3 camadas, capacidades e link para o guia oficial de prompts).
- Stitch Docs — "Everything you need to know to design with Stitch" (oficial; página dinâmica consultada por trechos indexados): https://stitch.withgoogle.com/docs/learn/overview/ (fórmula IDEA/THEME/CONTENT/IMAGE; um ajuste principal por vez; exportação de código e imagens em ZIP).
- Stitch Docs — "Effective Prompting" (oficial; trechos indexados): https://stitch.withgoogle.com/docs/learn/prompting/ (começar amplo e iterar tela a tela; um ou dois ajustes por prompt; troca de idioma dos textos por prompt).
- Stitch Docs — "Design Modes" (oficial; trechos indexados): https://stitch.withgoogle.com/docs/learn/design-modes/ (modos Thinking with 3 Pro, Redesign, 2.5 Pro e Fast; Thinking indicado para lógica complexa e candidato de produção; Redesign para modernizar telas existentes).
- Stitch Docs — "Using Variations" (oficial; trechos indexados): https://stitch.withgoogle.com/docs/learn/variants/ (de 1 a 5 variações por geração).
- Stitch Docs — "Device Types" (oficial; trechos indexados): https://stitch.withgoogle.com/docs/learn/device-types/ (modo App vs Web; a escolha define a superfície principal e o comportamento responsivo).
- Stitch Docs — "Controls & Hotkeys" (oficial; trechos indexados): https://stitch.withgoogle.com/docs/learn/controls/ (seleção e download de telas; atalhos).
- Stitch Docs — "What is DESIGN.md" e "View, edit, and export" (oficial; trechos indexados): https://stitch.withgoogle.com/docs/design-md/overview/ e https://stitch.withgoogle.com/docs/design-md/usage/ (tokens de design system aplicados a novas telas, não retroativamente).
- Google for Developers Blog — "From idea to app: Introducing Stitch" (2025-05-20, oficial; acesso direto): https://developers.googleblog.com/stitch-a-new-way-to-design-uis/ (prompt/imagem para UI, variantes, Figma e código).
- Google AI Developers Forum — "Stitch Prompt Guide" (guia oficial da equipe Stitch, 2025-05-19; acesso direto): https://discuss.ai.google.dev/t/stitch-prompt-guide/83844 (especificidade, um ajuste principal por vez, tema, troca de idioma por prompt).
- Fontes secundárias, usadas apenas para limites não detalhados na documentação oficial: cobertura de imprensa de 2026-03 sobre a atualização do Stitch citando geração de até 5 telas por vez (por exemplo, SiliconANGLE, 2026-03-19: https://siliconangle.com/2026/03/19/google-upgrades-stitch-ai-interface-development-tool/) e relatos de comunidade sobre prompts acima de ~5.000 caracteres (por exemplo, Stitch Prompt Optimiser: https://github.com/anonymort/Stitch-Prompt-Optimiser e referências de skills de terceiros).
- Observação de acesso: as páginas de `stitch.withgoogle.com/docs` são renderizadas por JavaScript e o `fetch` retornou apenas o título; os trechos oficiais foram confirmados por resultados indexados da própria documentação e pelo `llms.txt`. O blog oficial e o fórum oficial foram lidos integralmente.

### 1.2 Capacidades confirmadas

- Stitch é uma ferramenta experimental do Google Labs no navegador, com conta Google; o canvas infinito aceita prompts de texto, imagens, URLs, código e voz no mesmo projeto.
- O fluxo oficial recomenda começar amplo e refinar tela a tela, com um ou dois ajustes específicos por prompt; prompts podem definir tema, cores, fontes, bordas e conteúdo.
- Há modos de design distintos (Thinking with 3 Pro, Redesign, 2.5 Pro e Fast na documentação oficial); Thinking with 3 Pro é recomendado para lógica/hierarquia complexa e candidato a produção; Redesign é voltado a reformular telas existentes a partir de referência.
- A ferramenta gera telas de UI e código HTML/CSS (Tailwind), permite variantes (1 a 5 opções por geração), tem Design System/DESIGN.md e exporta imagens e HTML em ZIP, além de copiar para Figma e integrar via MCP/Skills.
- A escolha App/Web no início do projeto define a superfície primária; a documentação recomenda "traduzir" o layout entre modos em vez de apenas redimensionar.
- A documentação oficial mostra como trocar o idioma dos textos da interface por prompt (exemplo: "Switch all product copy and button text to Spanish").

### 1.3 Limites e incertezas

- **Telas por geração:** relatos de imprensa de 2026-03 citam até 5 telas simultâneas por prompt; a documentação oficial acessível não fixa esse número em uma página de limites. Tratado como limite prático de 5 telas; adotado lote de 3 telas por prompt (2 lotes, 6 telas claras) para economizar gerações; **incerto** e sujeito a mudança.
- **Tamanho máximo de prompt:** não foi encontrado limite numérico oficial; relatos de comunidade citam omissão de componentes acima de ~5.000 caracteres e recomendam prompts curtos. O Prompt 1 foi mantido em ~4.950 caracteres (inclui o bloco literal), o Prompt 2 em ~1.930 e os ajustes em até ~860; **incerto**.
- **Idioma:** a documentação oficial exemplifica prompts em inglês e oferece troca de idioma por prompt; relatos de uso no Brasil apontam que rótulos podem sair em inglês mesmo com pedido em português. Os prompts foram escritos em pt-BR com todas as strings visíveis entre aspas e uma regra explícita de idioma; conferir tela a tela e usar o prompt de ajuste de textos; **incerto**.
- **Dimensões exatas de exportação:** o download exporta imagem e HTML, mas não há confirmação oficial de que a imagem exportada respeite exatamente 320×640 ou 1920×1080 sem moldura; os prompts pedem modo Web e viewport explícito. Se a imagem sair com moldura ou largura diferente, recortar/redimensionar para o tamanho pedido na pasta `docs/design/telas/`; **incerto**.
- **Fidelidade de tokens:** o Stitch pode usar fontes e cores aproximadas ou gerar classes Tailwind; as telas são referência visual, não código de produção. Conferir a paleta e as fontes do sistema após cada lote; **mitigação** nos prompts de ajuste.
- **Consistência entre lotes:** o canvas e o agente de design mantêm contexto, mas a consistência não é garantida entre gerações; o Prompt 2 remete às diretrizes do Prompt 1 e o ajuste de consistência reaproveita componentes; **incerto**.
- **Modelos e limites de uso:** a documentação oficial de Design Modes (2026-05-22) e relatos posteriores divergem nos nomes dos modos/modelos (Fast/Balanced/Speed/Flash em versões mais recentes), e os limites de créditos/gerações não são públicos de forma estável; o plano prevê 2 lotes + eventuais ajustes; **incerto**.
- **DESIGN.md:** pode ser importado/exportado, mas não é necessário para a entrega desta etapa e não atualiza telas existentes retroativamente; não foi usado como arquivo do projeto, pois as diretrizes vão no Prompt 1.

### 1.4 Adaptação adotada

- Projeto único no Stitch em modo **Web**, sem moldura de aparelho ou navegador; telas geradas em 2 lotes de 3 (dentro do limite relatado de 5) para manter prompts curtos e legíveis pelo modelo.
- Prompt 1 contém o bloco de diretrizes gerais copiado literalmente de `estilo-base-ciclo02.md` e as 3 primeiras telas (desktop); o Prompt 2 traz as 3 telas mobile seguintes e manda continuar as diretrizes gerais já enviadas; a seção "Prompts de ajuste" cobre correções na mesma sessão e, ao final, a troca opcional de parâmetros para o tema escuro.
- São 6 telas claras geradas em 2 lotes, cobrindo sessões e vazio no desktop e no mobile, erros de título e o menu "Mais opções"; as 6 versões escuras foram derivadas dessas telas pela troca dos tokens de cor, sem novas gerações no Stitch, e os demais estados (avisos, arraste, remoção, 50 itens, zoom 200% etc.) são derivados das telas e descritos em `descricao-telas-ciclo02.md`; a saída final são 12 PNGs em `docs/design/telas/`.
- O tema escuro não consumiu gerações no Stitch: as versões escuras foram derivadas pela troca dos tokens de cor de `estilo-base-ciclo02.md`, com ícone de tema sol e rótulo "Alternar para tema claro"; os arquivos originais do Stitch ficam em `docs/design/stitch_promptador_web_interface/` como histórico de referência.
- Nenhuma limitação do Stitch gerou item fora de escopo ou adiado nesta etapa; a exportação de código do Stitch não será usada como implementação do app.

### 1.5 Resultado da geração e organização

- O Stitch entregou 6 PNGs (sem molduras), exportados em 1280×1024 e 320×884; a área abaixo de 800 px/640 px era fundo Papel uniforme (`#F3F2ED`), então as imagens claras foram recortadas para 1280×800 e 320×640, sem escala, e salvas em `docs/design/telas/` com os nomes planejados. Os arquivos originais (`code.html` e `screen.png`) ficam preservados em `docs/design/stitch_promptador_web_interface/` como histórico de referência.
- Verificação visual: textos em pt-BR conforme as strings, cabeçalho, cartões, barra de adição, menu "Mais opções", estados vazio e de erro presentes; paleta principal fiel (`#F3F2ED`, `#FDFCF8`, `#191B17`, `#D8D6CB`, `#5E6259`, com `#1C6B58` no acento e `#A93122` nos erros).
- O placeholder da marca gerado pelo Stitch será substituído pelos SVGs finais em `docs/design/icones/`, sem mudar layout, tamanhos ou cores do restante da interface.
- As 4 capturas do ciclo 01 em `docs/design/telas/` foram removidas por terem sido substituídas por este conjunto.
- As 6 versões escuras foram geradas a partir dos `code.html` originais: as classes `light-*` foram trocadas por `dark-*` com os tokens escuros definidos no próprio export, a fonte foi fixada em Arial/Liberation Sans para reproduzir a renderização das capturas claras, o ícone de lua virou sol e o rótulo "Alternar para tema escuro" virou "Alternar para tema claro"; as telas foram renderizadas em Chromium headless em 1280×800 e 320×640 e salvas como `NN-...-escuro-...png`.

## 2. ChatGPT (marca, Etapa B)

### 2.1 Fontes consultadas em 2026-12-29

- OpenAI Developers — "Image generation" (oficial, acesso direto): https://developers.openai.com/api/docs/guides/image-generation.md (modelos GPT Image 2.5/2.6, qualidade, complexidade, tamanhos, transparência, formatos e SVG via API).
- OpenAI Developers — "Images" reference (oficial; trecho indexado): https://developers.openai.com/api/reference/resources/images.md (parâmetros de `output_format`, `svg`, `background`, tamanhos e limites de dimensão).
- OpenAI Help Center — "ChatGPT Image Inputs FAQ" (oficial; trecho indexado): https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq (tipos de imagem aceitos: PNG, JPEG, GIF não animado; limite de 20 MB por imagem).
- Fontes secundárias sobre a chegada do Images 2.6 ao ChatGPT (SVG e GIF, novembro de 2026), usadas apenas como indício: https://apidog.com/blog/what-is-chatgpt-images-2-6/ e https://www.ithome.com.tw/news/180340.
- Observação: a página de anúncio da OpenAI tentada não respondeu (404) e a documentação oficial consultada cobre a **API** de imagens; não foi confirmado em fonte oficial que a interface web do ChatGPT no plano do usuário exporte SVG, PNG transparente ou tamanhos específicos diretamente.

### 2.2 Capacidades confirmadas e incertezas

- Confirmado oficialmente na API: GPT Image 2.6 (Sunburst e Flare) gera e edita imagens com controle de complexidade, qualidade, tamanhos customizados (múltiplos de 16, até 4K), fundo transparente em PNG/WebP e saída SVG na geração (n=1); a documentação também cita SVG e GIF na API para o 2.6.
- Confirmado oficialmente no suporte ao ChatGPT: entrada de imagens PNG/JPEG/GIF não animado com limite de 20 MB por imagem.
- Incerto para a Etapa B: se o ChatGPT web/app permite baixar SVG vetorial, PNG com transparência ou tamanhos 16/32/192/512 diretamente; se a geração de ícone mantém consistência entre rodadas; e quais formatos exatos o botão de download oferece. Verificar na ferramenta antes de escrever/fechar `prompt-marca.md`.
- Fora do escopo da ferramenta: conversão nativa para `.ico`/`.icns`; o briefing não pede empacotamento desktop, então a marca precisará de SVG e PNGs (favicon, 192, 512, mascarável e monocromático), com o contorno definido na Etapa B caso o ChatGPT não exporte SVG.
- Nenhum item de escopo foi adiado por essa incerteza; a Etapa B começa depois da entrega das telas, quando as capacidades reais da conta/ferramenta serão confirmadas e registradas antes do prompt da marca.

### 2.3 Direção aprovada e prompt da marca

- **Escopo:** apenas o ícone do aplicativo, sem wordmark; direção escolhida: 2 — "Sinal de prova" (pilcrow ¶ geométrico, preenchido, com bojo em Tinta-verde e hastes em Tinta).
- **Verificação em 2026-12-29:** a documentação oficial da API de imagens da OpenAI (GPT-Image-2.6) confirma saída SVG e fundo transparente via API; não foi confirmado que a interface web/app do ChatGPT da conta do usuário exporte SVG vetorial, PNG transparente e tamanhos exatos diretamente. O `prompt-marca.md` pede aviso explícito se a ferramenta não permitir, aceita mestre PNG transparente como contingência e não aceita SVG com bitmap embutido.
- **Arquivos e tokens:** definidos em `prompt-marca.md` §5 (3 SVGs do símbolo, 1 SVG de favicon, 2 PNGs de favicon, 2 PNGs "any", 2 PNGs mascaráveis e 2 PNGs monocromáticos).

### 2.4 Correção manual do símbolo, revisão de cores e geração dos PNGs

- **Falha da geração:** com o limite de geração do ChatGPT esgotado, os arquivos produzidos pela ferramenta não serviram como entrega: o SVG `promptador-simbolo.svg` tinha três retângulos (duas barras e um bloco), sem formar um pilcrow, e a PNG `Teal Pilcrow Icon.png` ficou próxima da silhueta, mas lia-se como "π" em vez de "¶".
- **Solução de forma:** o símbolo foi redesenhado manualmente como SVG vetorial em viewBox 64×64, com bojo arredondado, barra superior e duas hastes paralelas, sem serifa, inclinação ou contorno; o arquivo `docs/design/promptador-simbolo.svg` foi atualizado e os SVGs canônicos do contrato estão em `docs/design/icones/`.
- **Revisão de cores:** o acento Tinta-verde ficou restrito ao bojo (`marca-acento`), e a barra superior e as duas hastes ficaram em Tinta (`marca-tinta`), corrigindo a divisão anterior que também pintava de verde o trecho superior da haste direita. Tokens: claro com bojo `#1C6B58` e hastes/barra `#191B17`; escuro com bojo `#6FD0B6` e hastes/barra `#EEEBE0`; tile do favicon com fundo `#191B17`, bojo `#6FD0B6` e hastes/barra `#F3F2ED`; monocromático todo em `#000000`.
- **Geração após aprovação:** com o SVG aprovado, os 8 PNGs do contrato foram gerados em `docs/design/icones/` a partir dos SVGs aprovados, completando os 12 arquivos de `prompt-marca.md` §5: favicon 16/32, ícones "any" 192/512, mascaráveis 192/512 e monocromáticos 192/512. Os PNGs renderizados antes da aprovação do SVG foram removidos e refeitos; o favicon de 16 px usa uma grade simplificada própria, com hastes de 2 px e vãos de 2 px, para leitura nítida.
- **Validação:** os SVGs são vetoriais, sem `<style>`, `style=""`, `<image>`, filtros ou máscaras, mantêm os grupos `marca-tinta` e `marca-acento` e usam apenas tokens da paleta; os PNGs têm os tamanhos exatos, são RGBA com canal alfa real, têm cantos transparentes nas versões arredondadas e nos monocromáticos, e as mascaráveis são RGBA opacos (alfa 255) com o símbolo dentro do círculo seguro de 80% (raio máximo de 38,7% no de 192 px e 38,9% no de 512 px). A tentativa em PNG do ChatGPT foi mantida sem alterações fora do contrato de entrega.
