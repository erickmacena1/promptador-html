# Briefing de design — promptador-html (ciclo 02)

- **Modo:** evolução
- **Ciclo:** 02

## Produto

Promptador: página web única, offline e em pt-BR para compor prompts estruturados em sessões de título + conteúdo; o título vira uma tag HTML e o botão de copiar gera os blocos na ordem visual. Uso pessoal/local, sem login, sem sincronização e sem backend. Neste ciclo, todas as telas e a marca são refeitas do zero (nova identidade visual), e o app passa a ser instalável como PWA.

## Requisitos relevantes ao design

- RF-01 — adicionar sessão exigindo título não vazio, com sugestões dos títulos já usados.
- RF-02 — editar o título de uma sessão; a tag é recalculada.
- RF-03 — editar o conteúdo em texto livre multilinha.
- RF-04 — remover sessão, com confirmação nativa do navegador.
- RF-05 — reordenar arrastando pelo handle (mouse) ou com botões de seta (mobile).
- RF-06 — colapsar e expandir cada sessão.
- RF-07 — gerar e copiar a saída completa na ordem visual.
- RF-08 — título inválido (slug vazio) é rejeitado com aviso; durante a edição a etiqueta mostra "título inválido" e o último título válido é restaurado ao sair.
- RF-09 — títulos repetidos são permitidos.
- RF-10 — sessões com conteúdo vazio não entram na saída (mas permanecem na tela).
- RF-11 — o conteúdo é copiado literalmente, sem escaping.
- RF-12/14 — autosave e restauração automática de sessões, ordem, colapso e tema.
- RF-13 — alternância entre tema claro e escuro, persistida.
- RF-15 — confirmação visual após copiar ("Copiado!" por ~2 s; mensagem de erro em falha).
- RF-16 — responsividade mobile a partir de viewport de 320 px, sem scroll horizontal, controles utilizáveis; mobile e desktop com mesma prioridade.
- RF-17 — nova marca (logo/ícone) integrada como SVG inline no cabeçalho e usada em favicon e ícones do manifest.
- RF-18 — link de texto "GitHub" discreto para o repositório, em nova aba, **sem barra de rodapé**; a posição é definida pelo design para manter a interface limpa.
- RF-19 — PWA instalável: botão "Instalar app" visível apenas quando o navegador permitir a instalação (oculto quando já instalado ou sem suporte), sem depender dele para instalar; versão instalada funciona offline.
- RF-20 — redesign visual completo: nova identidade visual (marca, paleta, tipografia, layout e componentes) em todas as telas e estados, desktop e mobile, temas claro e escuro, mantendo RF-01 a RF-19, acessibilidade e os textos/mensagens atuais.
- RNF-02/03/09 — navegadores modernos; interface pt-BR, tema claro/escuro com contraste legível e foco visível; controles e botões operáveis por teclado, com rótulos.
- CS-06 — em 320 px, sem scroll horizontal e com controles utilizáveis.
- CS-07 — app instalável como PWA no Chrome Android/desktop e funcional offline.
- CS-09 — nova identidade aplicada a todas as telas, estados, tamanhos e temas.

## Usuários e jornadas

- Um único usuário, que escreve prompts no desktop (com VS Code) e no celular Android; usa também o app instalado como PWA, inclusive offline.
- Jornadas: montar um prompt do zero; retomar e editar um prompt salvo; reordenar e remover; alternar o tema; primeiro uso/dados corrompidos; instalar como PWA.

## Plataformas, tamanhos de tela, tema e restrições

- **Plataformas e tamanhos de tela:** web desktop (1280×800 e 1920×1080, zoom 200%) e mobile Android (viewport mínimo 320 px, toque, 2x); cabeçalho e cartões adaptam-se aos breakpoints definidos no design.
- **Tema:** claro e escuro com a mesma hierarquia visual; preferência inicial do sistema, alternância manual persistida.
- **Restrições técnicas e de acessibilidade que afetam o design:** app offline, sem requisições de rede, CDNs ou webfonts externas (fontes do sistema); zero dependências de runtime; ícones em SVG inline; sem `style` inline; contraste legível, foco visível, área de toque adequada, `prefers-reduced-motion`; rótulos e regiões de acessibilidade preservados; textos e mensagens atuais mantidos.

## Telas, fluxos e estados

- **Telas/fluxos esperados (todos redesenhados):** tela única com cabeçalho (marca/logo, título "Promptador", alternância de tema, botão primário "Copiar resultado", botão "Instalar app" quando aplicável, link "GitHub" discreto), barra de adição com sugestões e erro, lista de cartões de sessão, estado vazio, toast/avisos e rodapé inexistente.
- **Estados:** sem sessões; com sessões; sessão colapsada; arrastando com indicador de destino; título inválido na edição; erro de título na barra; cópia com sucesso ("Copiado!"), cópia com erro, cópia desabilitada ("Nada para copiar"); dados corrompidos; armazenamento indisponível; falha ao salvar; tema claro e escuro; botão "Instalar app" visível/oculto; desktop (`pointer: fine`, handle visível, setas ocultas) e mobile (`pointer: coarse`, setas visíveis, handle oculto); inclusão de sessões (50 itens sem degradação).

## Modo evolução

- **Telas atuais afetadas:** todas as telas e estados (redesign completo); capturas atuais de referência em `docs/design/telas/estado-vazio.png`, `docs/design/telas/sessoes-claro.png`, `docs/design/telas/sessoes-escuro.png` e `docs/design/telas/mobile-320.png`; contrato atual em `docs/02-interfaces.md` §3–§6.
- **Identidade visual que deve ser mantida:** nenhuma — a nova identidade visual completa é o objeto deste ciclo (RF-20); as capturas e o estilo atuais servem apenas como referência do comportamento existente e serão marcados como substituídos.

## Ferramentas

- **Ferramenta para as telas:** Stitch
- **Ferramenta para a marca:** ChatGPT

## Marca

- **Precisa de ícone/marca?** Sim. Nova marca usada como logo/ícone SVG inline no cabeçalho, favicon e ícones do PWA (192 e 512 px, com variante mascarável e monocromática; legível em 16 e 32 px e em fundos claro e escuro). Não há empacotamento desktop.

## Preferências e referências (opcional)

- Interface limpa e discreta (sem barra de rodapé; atribuição e instalação sem poluir a tela).
- Nova direção visual livre, sem referências obrigatórias; evitar marcas/estilos de terceiros.

## Já decidido e que não deve mudar

- Textos e mensagens atuais de `docs/02-interfaces.md` §4.
- Comportamento de RF-01 a RF-19 e fluxos de `docs/testes/regressao.md`.
- Link "GitHub" (RF-18) para `https://github.com/erickmacena1/promptador-html`, em nova aba com `rel="noopener noreferrer"`, sem rodapé.
- Botão "Instalar app" apenas quando o navegador permitir a instalação, oculto quando já instalado ou sem suporte.
- PWA nativo com manifest e service worker cache-first, sem dependências (ADR-006 e ADR-007).
- Dados no `localStorage` na chave `promptador-html:state:v1`; nenhuma requisição de rede.
