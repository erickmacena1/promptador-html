# 01 — Especificação: promptador-html

- **Versão:** 1.6
- **Data:** 2026-12-29
- **Status:** aprovada
- **Porte:** Pequeno

## 1. Problema

Escrever prompts estruturados manualmente no VS Code é repetitivo: a estrutura de títulos, conteúdos e tags HTML precisa ser montada, reorganizada e formatada à mão a cada iteração.

## 2. Objetivo

Oferecer uma página HTML local e offline que permita montar prompts em blocos (sessões) de forma visual, reordenável e persistente, gerando o texto final delimitado por tags HTML com um clique.

## 3. Usuários e personas

- **Pessoa que escreve prompts (usuário principal):** trabalha em desktop, usa o VS Code e quer montar/editar prompts estruturados sem formatar tags manualmente.
- Uso pessoal e local: um único usuário, sem login, sem compartilhamento e sem sincronização.
- **Uso no mobile:** mesmo usuário, passa a compor prompts no celular Android, com layout adaptado; desktop com mesma prioridade.
- **Uso instalado (PWA):** o mesmo usuário pode instalar o app no Chrome Android e no desktop e usá-lo offline como aplicativo.

## 4. Critérios de sucesso (mensuráveis)

- **CS-01:** montar um prompt com 5 sessões, reordenar, copiar e colar a saída em menos de 2 minutos, sem editar HTML à mão.
- **CS-02:** 100% dos títulos válidos geram a tag conforme a regra de RF-08, verificado por testes automatizados.
- **CS-03:** após recarregar ou abrir offline, 100% das sessões, da ordem, do estado de colapso e do tema são restaurados.
- **CS-04:** a saída copiada contém apenas sessões com conteúdo, na ordem visual, com exatamente uma linha em branco entre blocos.
- **CS-05:** a página abre e funciona como arquivo local, sem servidor e com zero requisições de rede.
- **CS-06:** em viewport de 320 px, sem scroll horizontal e com controles utilizáveis; mobile e desktop com mesma prioridade.
- **CS-07:** o app é instalável como PWA no Chrome Android e no desktop (pelo botão "Instalar app" quando disponível ou pelo mecanismo do navegador) e a versão instalada funciona offline, com atualização automática na próxima abertura/recarga.
- **CS-08:** regressão: CS-01 a CS-07 permanecem válidos após o redesign e a PWA.
- **CS-09:** a nova identidade visual e as telas redesenhadas cobrem todas as telas, estados, tamanhos e temas de `docs/02-interfaces.md`, mantendo RF-01 a RF-19 e acessibilidade.

## 5. Requisitos funcionais

| ID | Requisito |
| --- | --- |
| RF-01 | Adicionar sessão exigindo título não vazio; o campo de título oferece sugestões dos títulos já usados no prompt atual. |
| RF-02 | Editar o título de uma sessão existente; a tag correspondente é recalculada. |
| RF-03 | Editar o conteúdo da sessão em texto livre multilinha. |
| RF-04 | Remover sessão: no ponteiro (mouse ou toque), pressionar e segurar a lixeira por 600 ms com indicador visual remove imediatamente (soltar antes, mover mais de 8 px, rolar ou cancelar interrompe sem remover); por teclado ou tecnologia assistiva, confirmação nativa do navegador. |
| RF-05 | Reordenar sessões arrastando pela UI (mouse) ou usando botões de seta (mobile); a nova ordem é persistida. |
| RF-06 | Colapsar e expandir cada sessão; o estado é persistido. |
| RF-07 | Gerar e copiar a saída completa: uma tag por sessão, em bloco multilinha, com uma linha em branco entre sessões, na ordem visual. |
| RF-08 | Converter título em tag: minúsculas; sem acentos; hífen (`-`) vira `_`; demais pontuações removidas; espaços viram `_`; `_` repetidos são colapsados; `_` nas extremidades são removidos; prefixo `s_` se o resultado começar com dígito. Ex.: "Vaga 1" → `vaga_1`; "Ação & Reação" → `acao_reacao`; "1º Passo" → `s_1_passo`; "Pós-venda" → `pos_venda`; "_vaga_" → `vaga`. Se o slug resultar vazio, o título é rejeitado com aviso. |
| RF-09 | Permitir títulos repetidos; tags iguais podem aparecer na saída. |
| RF-10 | Omitir da saída sessões com conteúdo vazio ou só com espaços. |
| RF-11 | Copiar o conteúdo literalmente, sem escaping de `<`, `>` e `&`. |
| RF-12 | Persistir automaticamente sessões (título, conteúdo e ordem), estado de colapso e tema; sem botão salvar. |
| RF-13 | Alternar entre tema claro e escuro; a preferência é persistida. |
| RF-14 | Restaurar o estado salvo ao abrir a página. |
| RF-15 | Exibir confirmação visual após copiar (ex.: "Copiado!"). |
| RF-16 | Responsividade mobile: layout compatível com viewport de pelo menos 320 px; sem scroll horizontal; controles utilizáveis; mobile e desktop com mesma prioridade. |
| RF-17 | Nova marca (logo/ícone) gerada a partir de prompt fornecido pelo agente, integrada como SVG inline no cabeçalho e como favicon e ícones do manifest do PWA. |
| RF-18 | Atribuição discreta ao GitHub: link de texto com rótulo "GitHub" para o repositório do usuário, em nova aba, integrado à interface sem barra de rodapé; posição definida pelo design. |
| RF-19 | Instalação como PWA: manifest, service worker cache-first e cache offline; botão "Instalar app" exibido apenas quando o navegador permitir a instalação (oculto quando já instalado ou sem suporte), sem prejuízo do mecanismo próprio do navegador; Chrome Android e desktop; versão instalada funciona offline; atualização automática na próxima abertura/recarga. |
| RF-20 | Redesign visual completo: nova identidade visual (marca, paleta, tipografia, layout e componentes) aplicada a todas as telas e estados, desktop e mobile, temas claro e escuro, mantendo RF-01 a RF-19, acessibilidade e os textos/mensagens aprovados em `docs/02-interfaces.md` §4. |

## 6. Requisitos não funcionais

| ID | Requisito |
| --- | --- |
| RNF-01 | Funcionar 100% offline: sem backend, banco de dados, login ou requisições de rede; recursos locais/embutidos. |
| RNF-02 | Suportar navegadores modernos (Chrome, Edge e Firefox recentes); mobile com mesma prioridade; Safari em modo best-effort. |
| RNF-03 | Interface em pt-BR, tema claro/escuro simples, com contraste legível e foco visível. |
| RNF-04 | Manter os dados apenas no navegador (`localStorage`); sem telemetria ou envio externo. |
| RNF-05 | Renderizar conteúdo do usuário como texto, sem `innerHTML`, evitando injeção de HTML/script. |
| RNF-06 | Carregar em menos de 1 s e manter interação fluida com pelo menos 50 sessões. |
| RNF-07 | Implementação simples e auditável, sem dependências externas em tempo de execução. |
| RNF-08 | Tolerar dados corrompidos no `localStorage`: iniciar vazio e avisar, sem quebrar a página. |
| RNF-09 | Controles de formulário e botões operáveis por teclado, com rótulos e foco visível; reordenação por arrastar é feita com mouse, com botões de seta como alternativa no mobile. |

## 7. Restrições e fora de escopo

- Sem banco de dados, backend, autenticação, sincronização ou compartilhamento.
- Sem internet em tempo de execução.
- Responsividade para mobile e desktop com mesma prioridade; instalação PWA em RF-19.
- Limite prático do `localStorage` (cerca de 5 MB por origem); sem exportação nesta versão.
- Entrega como página HTML autocontida, executável por arquivo local, e como PWA publicado no GitHub Pages (ADR-007).

**Fora de escopo:** aninhamento de sessões, markdown, múltiplos prompts, importação/exportação, undo, reordenação por teclado no desktop, arrastar por toque, aviso manual de nova versão, tela de ajuda de instalação para navegadores sem suporte e personalização de marca pelo usuário.

## 8. Premissas

- **P-01:** Interface em pt-BR.
- **P-02:** O título é editável após a criação da sessão.
- **P-03:** O tema inicial segue a preferência do sistema; a alternância manual prevalece e é persistida.
- **P-04:** As sugestões de título vêm dos títulos existentes, únicos e sem diferenciar maiúsculas/minúsculas.
- **P-05:** Na saída, o conteúdo é aparado nas extremidades (espaços e linhas em branco), preservando o interior; sessões colapsadas participam normalmente.
- **P-06:** Navegadores-alvo: versões recentes de Chrome, Edge e Firefox; Safari em modo best-effort.
- **P-07:** Um único prompt/workspace por navegador.
- **P-08:** Mobile e desktop têm a mesma prioridade de suporte.
- **P-09:** A instalação PWA exige HTTPS (satisfeito pelo GitHub Pages) e service worker.
- **P-10:** A marca/ícone serão gerados por ferramenta de IA, com prompt fornecido pelo agente.
- **P-11:** O redesign cobre todas as telas, estados, temas e tamanhos; layout e identidade visual estão em `docs/design/estilo-base.md`, preservando RF-01 a RF-19 e os textos/mensagens de `docs/02-interfaces.md` §4 (incluindo remoção por pressão contínua, hífen em tag e os rótulos "Alternar para tema escuro/claro", "Mais opções" e "Segure para remover").
- **P-12:** O link "GitHub" (RF-18) aponta para `https://github.com/erickmacena1/promptador-html` em nova aba com `rel="noopener noreferrer"`; sem rodapé dedicado, com posição definida pelo design.
- **P-13:** O PWA usa manifest e service worker nativos (ADR-006), com cache versionado por build e atualização automática na próxima abertura/recarga, sem aviso na interface.
- **P-14:** O service worker atua em HTTPS (GitHub Pages) ou localhost; aberto por `file://`, o app continua funcionando offline como arquivo único, sem instalação PWA.
- **P-15:** A marca nova é reaproveitada no logo/ícone do cabeçalho, no favicon e nos ícones do manifest do PWA.

## 9. Ideias podadas ou adiadas

As ideias fora do escopo, adiadas ou descartadas ficam em `docs/ideias.md`, arquivo de consulta; consultar apenas quando o usuário pedir. Não repetir esses itens nesta especificação nem no `PROGRESS.md`. As restrições inegociáveis permanecem na §7.

## 10. Riscos

- **R-01 — Perda de dados:** limpar os dados do navegador apaga o prompt. Mitigação: autosave e documentação.
- **R-02 — Clipboard bloqueado:** `file://` ou permissão negada podem impedir a cópia. Mitigação: fallback e mensagem de erro.
- **R-03 — Drag-and-drop:** bugs de reordenação e persistência. Mitigação: testes automatizados de ordenação e roteiro manual.
- **R-04 — Tag inválida:** título que gera slug vazio. Mitigação: rejeitar com aviso (RF-08).
- **R-05 — Escopo crescer:** extras puxarem o MVP para Médio. Mitigação: manter as ideias podadas em `docs/ideias.md` e revisar a cada marco.
- **R-06 — Cache/serviço desatualizado ou corrompido:** service worker ou cache antigo servindo versão obsoleta. Mitigação: cache versionado por build, limpeza de caches antigos no `activate`, tolerância a falha de cache e roteiro de atualização.
- **R-07 — Regressão visual no redesign:** nova identidade visual quebrar fluxos, acessibilidade ou responsividade. Mitigação: contrato em `docs/02-interfaces.md`, verificação visual nas telas/estados/tamanhos e roteiro de regressão.

## 11. Limitações conhecidas

- A instalação PWA e o service worker exigem HTTPS (GitHub Pages) ou localhost; via `file://` o app continua funcionando offline como arquivo local, sem instalação.
- A atualização do PWA é automática na próxima abertura/recarga; não há aviso imediato de nova versão.
- Reordenação por toque e por teclado no desktop não existem nesta versão; no mobile há setas ↑/↓.
- Sem importação/exportação, undo, múltiplos prompts ou aninhamento; múltiplas abas não são sincronizadas.
- Os dados ficam apenas no `localStorage` (~5 MB) e podem ser perdidos ao limpar o navegador.
- Safari é suportado em modo best-effort.
- A instalação e a atualização reais do PWA em Chrome Android/desktop não foram verificadas em dispositivo nesta versão; o roteiro manual (`docs/testes/regressao.md`) cobre esses passos.
