# 01 — Especificação: promptador-html

- **Versão:** 1.1 (aprovada)
- **Data:** 2026-12-06
- **Status:** aprovada (Fase 1; ajuste de slug aprovado na Fase 5)
- **Porte:** Pequeno

## 1. Problema

Escrever prompts estruturados manualmente no VS Code é repetitivo: a estrutura de títulos, conteúdos e tags HTML precisa ser montada, reorganizada e formatada à mão a cada iteração.

## 2. Objetivo

Oferecer uma página HTML local e offline que permita montar prompts em blocos (sessões) de forma visual, reordenável e persistente, gerando o texto final delimitado por tags HTML com um clique.

## 3. Usuários e personas

- **Pessoa que escreve prompts (usuário principal):** trabalha em desktop, usa o VS Code e quer montar/editar prompts estruturados sem formatar tags manualmente.
- Uso pessoal e local: um único usuário, sem login, sem compartilhamento e sem sincronização.

## 4. Critérios de sucesso (mensuráveis)

- **CS-01:** montar um prompt com 5 sessões, reordenar, copiar e colar a saída em menos de 2 minutos, sem editar HTML à mão.
- **CS-02:** 100% dos títulos válidos geram a tag conforme a regra de RF-08, verificado por testes automatizados.
- **CS-03:** após recarregar ou abrir offline, 100% das sessões, da ordem, do estado de colapso e do tema são restaurados.
- **CS-04:** a saída copiada contém apenas sessões com conteúdo, na ordem visual, com exatamente uma linha em branco entre blocos.
- **CS-05:** a página abre e funciona como arquivo local, sem servidor e com zero requisições de rede.

## 5. Requisitos funcionais

| ID    | Requisito                                                                                                                                                                                                                                                                                                                                                                    |
| ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| RF-01 | Adicionar sessão exigindo título não vazio; o campo de título oferece sugestões dos títulos já usados no prompt atual.                                                                                                                                                                                                                                                       |
| RF-02 | Editar o título de uma sessão existente; a tag correspondente é recalculada.                                                                                                                                                                                                                                                                                                 |
| RF-03 | Editar o conteúdo da sessão em texto livre multilinha.                                                                                                                                                                                                                                                                                                                       |
| RF-04 | Remover sessão.                                                                                                                                                                                                                                                                                                                                                              |
| RF-05 | Reordenar sessões arrastando pela UI; a nova ordem é persistida.                                                                                                                                                                                                                                                                                                             |
| RF-06 | Colapsar e expandir cada sessão; o estado é persistido.                                                                                                                                                                                                                                                                                                                      |
| RF-07 | Gerar e copiar a saída completa: uma tag por sessão, em bloco multilinha, com uma linha em branco entre sessões, na ordem visual.                                                                                                                                                                                                                                            |
| RF-08 | Converter título em tag: minúsculas; sem acentos; pontuação removida; espaços viram `_`; `_` repetidos são colapsados; `_` nas extremidades são removidos; prefixo `s_` se o resultado começar com dígito. Ex.: "Vaga 1" → `vaga_1`; "Ação & Reação" → `acao_reacao`; "1º Passo" → `s_1_passo`; "_vaga_" → `vaga`. Se o slug resultar vazio, o título é rejeitado com aviso. |
| RF-09 | Permitir títulos repetidos; tags iguais podem aparecer na saída.                                                                                                                                                                                                                                                                                                             |
| RF-10 | Omitir da saída sessões com conteúdo vazio ou só com espaços.                                                                                                                                                                                                                                                                                                                |
| RF-11 | Copiar o conteúdo literalmente, sem escaping de `<`, `>` e `&`.                                                                                                                                                                                                                                                                                                              |
| RF-12 | Persistir automaticamente sessões (título, conteúdo e ordem), estado de colapso e tema; sem botão salvar.                                                                                                                                                                                                                                                                    |
| RF-13 | Alternar entre tema claro e escuro; a preferência é persistida.                                                                                                                                                                                                                                                                                                              |
| RF-14 | Restaurar o estado salvo ao abrir a página.                                                                                                                                                                                                                                                                                                                                  |
| RF-15 | Exibir confirmação visual após copiar (ex.: "Copiado!").                                                                                                                                                                                                                                                                                                                     |

## 6. Requisitos não funcionais

| ID     | Requisito                                                                                                                                    |
| ------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| RNF-01 | Funcionar 100% offline: sem backend, banco de dados, login ou requisições de rede; recursos locais/embutidos.                                |
| RNF-02 | Suportar navegadores modernos de desktop (Chrome, Edge e Firefox recentes). Mobile fora do escopo.                                           |
| RNF-03 | Interface em pt-BR, tema claro/escuro simples, com contraste legível e foco visível.                                                         |
| RNF-04 | Manter os dados apenas no navegador (`localStorage`); sem telemetria ou envio externo.                                                       |
| RNF-05 | Renderizar conteúdo do usuário como texto, sem `innerHTML`, evitando injeção de HTML/script.                                                 |
| RNF-06 | Carregar em menos de 1 s e manter interação fluida com pelo menos 50 sessões.                                                                |
| RNF-07 | Implementação simples e auditável, sem dependências externas em tempo de execução.                                                           |
| RNF-08 | Tolerar dados corrompidos no `localStorage`: iniciar vazio e avisar, sem quebrar a página.                                                   |
| RNF-09 | Controles de formulário e botões operáveis por teclado, com rótulos e foco visível; reordenação por arrastar é feita com mouse nesta versão. |

## 7. Restrições

- Sem banco de dados, backend, autenticação, sincronização ou compartilhamento.
- Sem internet em tempo de execução.
- Uso em desktop; responsividade mobile fora do escopo.
- Limite prático do `localStorage` (cerca de 5 MB por origem); sem exportação nesta versão.
- Entrega prevista como página HTML autocontida, executável por arquivo local (confirmar na Fase 4).

## 8. Premissas

- **P-01:** Interface em pt-BR.
- **P-02:** O título é editável após a criação da sessão.
- **P-03:** O tema inicial segue a preferência do sistema; a alternância manual prevalece e é persistida.
- **P-04:** As sugestões de título vêm dos títulos existentes, únicos e sem diferenciar maiúsculas/minúsculas.
- **P-05:** Na saída, o conteúdo é aparado nas extremidades (espaços e linhas em branco), preservando o interior; sessões colapsadas participam normalmente.
- **P-06:** Navegadores-alvo: versões recentes de Chrome, Edge e Firefox; Safari em modo best-effort.
- **P-07:** Um único prompt/workspace por navegador; múltiplos documentos ficam para o futuro.

## 9. Dúvidas em aberto

- **Q-01:** A remoção de sessão deve pedir confirmação ou ser imediata? (Fase 2)
- **Q-02:** Com nenhuma sessão com conteúdo, o botão copiar fica desabilitado ou avisa após o clique? (Fase 2)
- **Q-03:** Layout, posição dos controles e eventual prévia da tag gerada. (Fase 2)
- **Q-04:** Estratégia de fallback de clipboard para `file://` e permissões negadas. (Fase 3/4)
- **Q-05:** Necessidade real de suporte a Safari; se sim, validar clipboard e drag-and-drop. (confirmar)
- **Q-06:** Comportamento em erro de quota do `localStorage`. (Fase 5)

## 10. Fora de escopo (MVP)

- Banco de dados, backend, autenticação, sincronização e compartilhamento.
- Responsividade mobile e arrastar por toque.
- Markdown com destaque de sintaxe.
- Encadeamento/aninhamento de sessões.
- PWA/instalação.
- Múltiplos prompts salvos.
- Importação/exportação, histórico/undo e atalhos de teclado.
- Lista fixa ou gerenciável de seções comuns (nesta versão, apenas sugestões dos títulos já usados).

## 11. Nice to have (talvez nesta versão)

- Nenhum item pendente: as sugestões de títulos foram incorporadas ao MVP.

## 12. Futuro (versões posteriores)

- Responsividade mobile e reordenação por toque.
- Sessões aninhadas.
- Markdown com destaque de sintaxe.
- PWA instalável e pacote baixável.
- Lista de sessões comuns gerenciável.
- Múltiplos prompts salvos, importação/exportação e undo.

## 13. Riscos

- **R-01 — Perda de dados:** limpar os dados do navegador apaga o prompt. Mitigação: autosave e documentação; exportação fica para o futuro.
- **R-02 — Clipboard bloqueado:** `file://` ou permissão negada podem impedir a cópia. Mitigação: fallback e mensagem de erro.
- **R-03 — Drag-and-drop:** bugs de reordenação e persistência. Mitigação: testes automatizados de ordenação e roteiro manual.
- **R-04 — Tag inválida:** título que gera slug vazio. Mitigação: rejeitar com aviso (RF-08).
- **R-05 — Escopo crescer:** extras puxarem o MVP para Médio. Mitigação: manter a lista de fora de escopo e revisar a cada marco.
