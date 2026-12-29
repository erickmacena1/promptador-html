# Estilo base — promptador-html (ciclo 02)

- **Versão:** 2.3 (rascunho)
- **Data:** 2026-12-29
- **Status:** proposto para aprovação
- **Referência:** `docs/design/briefing.md` (ciclo 02) e `docs/design/estilo-base.md` (ciclo 01, substituído)
- **Uso:** o conteúdo de §1 é copiado literalmente no Prompt 1 de `prompts-telas-ciclo02.md`; as demais seções registram as decisões e o que mudou.

## Mudanças em relação ao ciclo 01

- A identidade visual é substituída por completo (RF-20): paleta, tipografia, superfícies, componentes, cabeçalho e estados foram redesenhados; nada do estilo anterior é mantido como contrato visual.
- Entram a marca no cabeçalho (RF-17; símbolo "Sinal de prova" em `docs/design/icones/`), o link "GitHub" no cabeçalho no desktop e no menu no mobile (RF-18, sem rodapé), o botão "Instalar app" condicional (RF-19), o menu "Mais opções" no mobile e a remoção por pressão contínua.
- As capturas do ciclo 01 em `docs/design/telas/` servem apenas como referência de comportamento e devem ser marcadas como substituídas pelo planejador.

## 1. Bloco de diretrizes gerais

```text
PROMPTADOR — DIRETRIZES GERAIS (CICLO 02)
Produto: página web única, offline, pt-BR, para compor prompts em sessões de título + conteúdo (título vira tag HTML; conteúdo livre). Estilo "folha de prova": papel neutro, tinta escura, réguas finas, acento tinta verde; cartões como folhas planas. Limpo e discreto; sem rodapé, gradientes, vidro, texturas, sombras decorativas ou marcas de terceiros. Ícones SVG inline (20 px, traço 1,75); fontes do sistema; sem webfont ou imagem externa. Todo texto visível em pt-BR, exatamente as strings entre aspas; conteúdo de exemplo sintético.
Cores claro/escuro: Papel #F3F2ED/#131512 (fundo); Folha #FDFCF8/#1B1E1A (superfícies); Tinta #191B17/#EEEBE0 (texto, botão primário); Grafite #5E6259/#A7AC9F (texto secundário, borda de controle); Régua #D8D6CB/#343830 (bordas/divisores); Tinta-verde #1C6B58/#6FD0B6 (foco, tag, arraste, gatilho aberto); Ferrugem #A93122/#FF9180 (erro, inválido, alerta). Contraste AA: texto >=4,5:1; controles/foco >=3:1; primário fundo Tinta com texto Papel.
Tipografia: UI system-ui, -apple-system, "Segoe UI", Roboto, Arial; mono ui-monospace, "SFMono-Regular", "Cascadia Mono", Consolas. Wordmark 18/700 desktop e 16/700 mobile; campos/conteúdo 16 px (conteúdo entrelinha 1,6); botões 15/600 desktop e 14/600 mobile; tag mono 13/500; avisos 14 px.
Layout: coluna única, máx. 48rem, padding 16 px (24 px >=30rem); espaço em múltiplos de 4 px; breakpoints 24rem, 30rem, 48rem. Cabeçalho fixo Papel com régua inferior: 56 px no mobile (<48rem), 64 px no desktop (>=48rem). Superfícies planas; sombra só em painel de menu, aviso e cartão arrastado. Raios: cartões/painéis 10 px, campos/botões 8 px, tag 4 px. Bordas 1 px Régua (estrutura) ou Grafite (controles).
Cabeçalho mobile: marca 24 px (nome oculto <24rem), "Copiar resultado" primário compacto e gatilho 44x44 "⋯" ("Mais opções"); tema, "Instalar app" (condicional) e "GitHub" (link de texto sublinhado, sem ícone) ficam no painel "Mais opções": Folha, borda Régua, raio 10, sombra discreta, tarja com marca 20 px + "Promptador", linhas 44 px, separador, sem scrim. Desktop: marca 28 px + "Promptador" à esquerda; à direita "GitHub", "Instalar app" fantasma, tema e "Copiar resultado".
Componentes: campo Folha, borda Grafite, raio 8, 16 px; barra de adição com "Título da nova sessão" + "Adicionar" (ícone +; lado a lado >=30rem, empilhados antes), erro em Ferrugem abaixo. Cartão Folha, borda Régua, raio 10, lista 12 px: handle de 6 pontos (só pointer:fine), chevron, título inline, tag mono Tinta-verde sobre Papel, lixeira; textarea ("Escreva o conteúdo desta sessão…") separada por régua. Em <48rem o cabeçalho tem 2 linhas: chevron/título/lixeira e tag + setas. Em pointer:coarse: sem handle, setas ↑/↓ 44x44 visíveis; em pointer:fine: handle visível, setas ocultas. Vazio: slot tracejado com "Nenhuma sessão ainda. Adicione a primeira acima." centralizado. Aviso fixo embaixo: máx. 26rem, Folha, borda Grafite, raio 10, sombra discreta, ícone sucesso Tinta-verde ou alerta Ferrugem, texto 14 px.
Acessibilidade: foco 2 px Tinta-verde (offset 2 px); alvos 44 coarse / 36 fine; temas claro/escuro com mesma hierarquia; nunca só cor; preservar rótulos, aria-live e textos; transições 120 ms respeitam prefers-reduced-motion.
```

## 2. Notas de aplicação

- A marca é o símbolo "Sinal de prova" (pilcrow ¶ geométrico), com os SVGs e PNGs finais em `docs/design/icones/` e o contrato de uso em `prompt-marca.md`. No cabeçalho, usar `marca-simbolo-cor.svg` (tema claro) ou `marca-simbolo-cor-escuro.svg` (tema escuro) inline, em 28 px no desktop, 24 px no mobile e 20 px na tarja do menu; as capturas ainda mostram o placeholder geométrico do Stitch, que será substituído sem alterar tamanhos, alinhamento ou cores de contorno.
- O símbolo foi ajustado manualmente após a geração do ChatGPT: a versão final usa geometria própria em viewBox 64×64, com o bojo arredondado em Tinta-verde (`#1C6B58` no claro, `#6FD0B6` no escuro, `#6FD0B6` no tile), e a barra superior e as duas hastes em Tinta/Papel; a revisão de cores restringiu o acento ao bojo, sem pintar o trecho superior da haste direita. Com o SVG aprovado, os 12 arquivos do contrato estão completos em `docs/design/icones/`: os 4 SVGs e os 8 PNGs (favicon 16/32, PWA "any" 192/512, mascarável 192/512 e monocromático 192/512).
- O link "GitHub" tem rótulo exato "GitHub", abre `https://github.com/erickmacena1/promptador-html` em nova aba com `rel="noopener noreferrer"` e não tem ícone (permanece link de texto).
- O botão "Instalar app" só ocupa espaço quando o navegador permite a instalação; oculto quando já instalado ou sem suporte, sem mensagens novas.
- O menu "Mais opções" e a descrição "Segure para remover" são textos de interface novos; precisam ser incorporados pelo planejador em `docs/02-interfaces.md` e na especificação.
- O texto dinâmico do tema no menu reaproveita o rótulo já existente no app ("Alternar para tema escuro" / "Alternar para tema claro"); a implementação deve manter a string atual.
- O ciclo tem 6 pares de capturas em `docs/design/telas/` (claro e escuro); as versões escuras foram derivadas das claras pela troca dos tokens de cor (Papel, Folha, Tinta, Grafite, Régua, Tinta-verde e Ferrugem) listados no bloco, sem alterar layout, hierarquia ou componentes.
- A remoção por pressão contínua substitui o RF-04 atual para ponteiro; o acionamento por teclado/tecnologia assistiva mantém a confirmação nativa. A atualização de RF-04, `docs/02-interfaces.md` e `docs/testes/regressao.md` é pendência do planejador.
