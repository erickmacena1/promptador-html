# Roteiro de teste humano — Marco 03

- **Marco:** M3 — ciclo 02 (redesign visual, marca, atribuição, interação e PWA).
- **Etapa:** C-E3 (depende de C-E2 integrada).
- **Referências:** `docs/01-especificacao.md` v1.6, `docs/02-interfaces.md` v2.0, `docs/03-arquitetura.md` v1.4, `docs/05-qualidade-e-testes.md` v1.4, `docs/testes/regressao.md`.
- **Dados:** usar somente dados sintéticos (nunca conteúdo real ou sensível).
- **Build a testar:** branch `etapa-07`, commit de código `d433a7f`; `npm run build` gera `dist/` com cache `promptador-html-92eba2d4fb24041a` (documentação no commit seguinte, sem mudança de build).

## Dados de teste

| ID  | Título          | Conteúdo                        | Observação                     |
| --- | --------------- | ------------------------------- | ------------------------------ |
| T1  | `Vaga 1`        | `Descrição da vaga 1...`        | tag `vaga_1`                   |
| T2  | `A seguir`      | `Conteúdo da próxima sessão...` | tag `a_seguir`; será colapsado |
| T3  | `Ação & Reação` | `Linha 1` + quebra + `Linha 2`  | tag `acao_reacao`              |
| T4  | `1º Passo`      | `<script>alert('x')</script>`   | tag `s_1_passo`; segurança     |
| T5  | `Pós-venda`     | `  texto com espaços  `         | tag `pos_venda` (hífen → `_`)  |
| T6  | `Sessão vazia`  | vazio                           | não entra na saída             |
| T7  | `Só espaços`    | `   ` + quebra + `  `           | não entra na saída             |
| T8  | `Vaga 1`        | `Duplicado`                     | título duplicado permitido     |
| T9  | `A-B`           | `Hífen`                         | tag `a_b`                      |
| I1  | `___`           | qualquer                        | inválido                       |
| I2  | `!!!`           | qualquer                        | inválido                       |
| I3  | vazio           | qualquer                        | inválido                       |
| X1  | `Imagem`        | `<img src=x onerror=alert(1)>`  | segurança                      |

## Passos

1. Conferir o commit e o build indicados no relatório da etapa C-E3 e rodar `npm run ci` e `npm run build`. Para o uso local, abrir `dist/promptador.html` por `file://`; para o PWA, servir `dist/` por HTTP (`python3 -m http.server 8080` na pasta `dist/`) e abrir `http://localhost:8080/` no Chrome/Edge desktop. No Chrome Android, usar a URL HTTPS publicada no GitHub Pages (após a publicação da versão) ou dispositivo/emulador com acesso seguro a `localhost` (por exemplo, `adb reverse tcp:8080 tcp:8080`).
2. Limpar `promptador-html:state:v1` no DevTools e abrir o app em `file://` com viewport 1280×800 no tema claro: conferir estado vazio, marca/logo "Sinal de prova" no cabeçalho (SVG inline), título "Promptador", link "GitHub" no cabeçalho, ausência de rodapé e de "Instalar app" (não instalável em `file://`), botão "Copiar resultado" desabilitado com a dica "Nada para copiar".
3. Alternar o tema para escuro pelo botão do cabeçalho e conferir a marca na variante escura, o rótulo acessível "Alternar para tema claro" e os tokens de cor (`docs/design/estilo-base.md`); recarregar e confirmar a persistência do tema; voltar ao tema claro.
4. Adicionar as sessões T1–T5 e T9 usando a barra de adição (Enter e botão "Adicionar"): conferir foco no conteúdo, tags `vaga_1`, `a_seguir`, `acao_reacao`, `s_1_passo`, `pos_venda` (Pós-venda) e `a_b` (A-B), sugestões no `datalist`, cartões expandidos/colapsados e a barra empilhada/lado a lado conforme `30rem`.
5. Testar os estados de erro: tentar adicionar I1, I2 e I3 (mensagem "Informe um título com pelo menos uma letra ou número." abaixo do campo, borda Ferrugem); editar um título para `???` e sair do campo (etiqueta "título inválido" durante a edição e restauração do último título válido ao sair); conferir visualmente os estados da captura `03-titulos-erro-*`.
6. Colapsar/expandir sessões (chevron, `aria-expanded`), reordenar no desktop arrastando pelo handle (cartão elevado e linha de destino) e copiar o resultado: conferir ordem, blocos, linha em branco entre blocos, conteúdo literal (T4 com `<script>` como texto), omissão de T6/T7 e ausência de newline final; colar em editor simples e confirmar o feedback "Copiado!".
7. Testar a remoção por ponteiro: pressionar a lixeira por menos de 600 ms, soltar antes de completar, mover mais de 8 px durante a pressão e rolar a página — em todos os casos nada deve ser removido e o anel deve reiniciar; depois manter pressionado até completar 600 ms e confirmar que a sessão é removida imediatamente, sem diálogo e sem desfazer.
8. Com o foco na lixeira, acionar por Enter/Espaço: conferir a confirmação nativa `Remover a sessão "{título}"? Esta ação não pode ser desfeita.`, cancelar (mantém) e confirmar (remove).
9. Redimensionar para viewport 320×640 com emulação de toque (`pointer: coarse`): conferir cabeçalho compacto (marca sem wordmark), "Copiar resultado", gatilho "⋯", barra empilhada, cartões em duas linhas, setas ↑/↓ visíveis, handle ausente, alvos de 44 px e ausência de scroll horizontal; ordenar com as setas e recarregar para confirmar a persistência.
10. Abrir o menu "Mais opções" no mobile: conferir tarja com marca + "Promptador", foco inicial no primeiro item, navegação ↑/↓/Home/End, Enter/Espaço, fechamento por Esc devolvendo o foco ao gatilho, clique fora fechando e itens "Alternar para tema escuro/claro", "Instalar app" (quando aplicável) e link "GitHub"; conferir visualmente as capturas `04-*` e `05-*`.
11. Conferir os 12 arquivos de referência em `docs/design/telas/` (6 pares claro/escuro) contra o app nos estados equivalentes: cabeçalho, barra de adição, cartões, estado vazio, erros, menu e temas; a marca final substitui o placeholder sem alterar layout.
12. Testar o link "GitHub": rótulo exato "GitHub", sublinhado, sem ícone; abre `https://github.com/erickmacena1/promptador-html` em nova aba com `rel="noopener noreferrer"`; não existe rodapé em nenhum tamanho.
13. Testar o PWA em `http://localhost:8080/` no Chrome/Edge desktop: conferir manifest carregado no DevTools (Application → Manifest) com nome, ícones 192/512, `display: standalone`; service worker registrado e ativo; cache criado com a versão do build; nenhuma requisição externa.
14. Ainda em `localhost`, recarregar com a rede desligada (DevTools → Network → Offline) e confirmar que o app carrega do cache e continua operável (adicionar, copiar, persistir); voltar a rede ligada.
15. Conferir o botão "Instalar app": visível no cabeçalho desktop ou no menu mobile somente quando o navegador permite instalar; clicar abre o prompt nativo; após instalar (ou em modo `standalone`) o botão some; em navegador sem suporte/sem evento o botão fica oculto sem reservar espaço nem mostrar mensagens novas.
16. Na versão instalada (desktop e, quando aplicável, Chrome Android via HTTPS do Pages ou `adb reverse`), abrir com a rede desligada e confirmar o funcionamento offline, a mesma persistência do `localStorage` da origem e a ausência de erros no console.
17. Simular atualização: com um build novo servido em `localhost`, recarregar/reabrir e confirmar que o novo service worker ativa, o cache antigo é removido e a próxima abertura/recarga usa a versão nova, sem aviso na interface.
18. Conferir CSP/console no artefato de `dist/` (view-source e DevTools): CSP com hashes e com `manifest-src 'self'`, `worker-src 'self'`, `img-src 'self' data:`, sem `unsafe-inline`/`unsafe-eval`; nenhuma violação de CSP; em `file://` não há erro não tratado pelo registro do service worker.
19. Conferir `dist/promptador.html` autocontido aberto por `file://`: funciona sem manifest/service worker, sem requisições externas e com as mesmas funcionalidades de UI; `dist/index.html` é a entrada PWA do Pages.
20. Preencher os checklists de segurança, visual e regressão e registrar o resultado na tabela abaixo. Em caso de reprovação, registrar os achados e os passos que falharam.

## Resultado esperado

- Passo 1: gates e build verdes; `file://` e `localhost` abrem sem erro; origens e build registrados.
- Passo 2: estado vazio conforme `02-vazio-claro-desktop-1280x800.png`, marca inline, link "GitHub", sem rodapé, sem botão de instalar em `file://`.
- Passo 3: tema escuro aplicado com tokens e marca escura, rótulo "Alternar para tema claro", persistência após reload.
- Passo 4: T1–T5/T9 criados com as tags corretas (`pos_venda`, `a_b`), foco no conteúdo, sugestões e layout responsivo.
- Passo 5: mensagens e estados de erro exatamente conforme `docs/02-interfaces.md` §4 e captura `03-*`.
- Passo 6: reordenação, colapso e cópia corretos (ordem, separador, conteúdo literal, T6/T7 omitidos, feedback).
- Passos 7–8: remoção só conclui após 600 ms no ponteiro; cancelamentos preservam a sessão; teclado/tecnologia assistiva usa confirmação nativa.
- Passos 9–10: mobile 320 px sem scroll horizontal, setas e menu "Mais opções" acessíveis por teclado e toque, alvos de 44 px.
- Passo 11: todas as 6 telas claras/6 escuras bateram com o app (marca final no lugar do placeholder).
- Passo 12: link correto, nova aba, `rel="noopener noreferrer"`, sem rodapé.
- Passos 13–14: manifest e service worker válidos, cache local, app funciona offline após a primeira carga, sem requisições externas.
- Passos 15–16: botão "Instalar app" condicional e prompt nativo; versão instalada funciona offline e compartilha os dados da origem.
- Passo 17: atualização aplicada na próxima abertura/recarga, com cache antigo removido.
- Passos 18–19: CSP sem violações, sem `unsafe-inline`/`unsafe-eval`, `file://` sem erros e `promptador.html` autocontido.
- Passo 20: tabela preenchida e decisão explícita (aprovado/reprovado).

## Checklists

### Segurança

- [x] Nenhuma requisição de rede externa no DevTools; somente documento, recursos locais/inline, manifest, service worker, ícones e cache local da mesma origem.
- [x] CSP presente no `dist/`, sem violações no console e sem `unsafe-inline`/`unsafe-eval`.
- [x] Payloads `<script>alert(1)</script>` e `<img src=x onerror=alert(1)>` exibidos como texto, sem execução.
- [x] `localStorage` contém apenas `promptador-html:state:v1` com o JSON esperado; nenhum segredo.
- [ ] Corrupção do `localStorage` gera estado vazio + aviso e não quebra o app.
- [ ] Link "GitHub" tem a URL exata aprovada, `target="_blank"`, `rel="noopener noreferrer"`; nenhuma outra URL externa no código-fonte ou artefato.
- [x] Service worker registrado apenas em contexto seguro; em `file://` não há erro não tratado; cache só de recursos locais.
- [x] `npm audit` e gitleaks verdes no CI; nenhuma dependência nova de runtime.

### Visual

- [x] Nova identidade "folha de prova" aplicada em todas as telas/estados (cabeçalho, barra de adição, cartões, estado vazio, erros, avisos, menu, temas claro/escuro).
- [x] Marca "Sinal de prova" inline no cabeçalho e favicon/ícones do PWA conforme `docs/design/icones/`.
- [x] Comparação com as 12 capturas de `docs/design/telas/` e estados derivados de `docs/02-interfaces.md` §8.
- [x] Layout estável em 320×640, 1280×800, 1920×1080, zoom 200% e `pointer: coarse`/`fine`, sem rolagem horizontal ou sobreposição.
- [x] Foco visível, contraste AA nos dois temas, alvos de toque adequados, `prefers-reduced-motion` respeitado.
- [x] Textos e mensagens exatos de `docs/02-interfaces.md` §4, incluindo "Alternar para tema escuro/claro", "Mais opções" e "Segure para remover".
- [x] Feedback de cópia, avisos de armazenamento/corrupção e estados de botão (copiar/instalar) visíveis e coerentes.
- [x] Nenhum rodapé; interface limpa com "GitHub" e "Instalar app" discretos.

### Regressão (evolução)

- [ ] Fluxos críticos de `docs/testes/regressao.md` executados nas versões atualizadas (J-01 a J-06, blocos A–J), incluindo persistência, tema, resiliência, 50 sessões, acessibilidade, PWA e navegadores.
- [ ] CS-01 a CS-07 permanecem atendidos; CS-08 (regressão) sem quebras.
- [ ] `dist/promptador.html` por `file://` e `dist/index.html` pelo Pages funcionam com comportamento equivalente ao app de desenvolvimento.
- [ ] Nenhuma funcionalidade fora do escopo do ciclo foi alterada.

## Tabela de resultado por execução

| Execução | Commit/build testado | Resultado | Achados |
| --- | --- | --- | --- |
| 1 | `etapa-07` — commit `d433a7f`; `npm run build` (cache `promptador-html-92eba2d4fb24041a`) | [x] aprovado [ ] reprovado | Aprovado pelo responsável após testes registrados na issue #17; itens não marcados na issue permanecem sem execução registrada nesta rodada. |
