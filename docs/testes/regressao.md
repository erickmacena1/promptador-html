# Roteiro de regressão humana — promptador-html

- **Versão:** 1.2
- **Data:** 2026-12-29
- **Status:** vigente
- **Referências:** `docs/01-especificacao.md` v1.6, `docs/02-interfaces.md` v2.0, `docs/03-arquitetura.md` v1.4, `docs/05-qualidade-e-testes.md` v1.4

## 1. Objetivo e escopo

Validar manualmente os fluxos críticos do app no estado final: sessões, sugestões, saída e cópia, tema, persistência, resiliência, reordenação, responsividade mobile, segurança, acessibilidade e publicação.

- Cobre os fluxos J-01 a J-06 de `docs/02-interfaces.md` §2 e o contrato visual e de interação do ciclo 02 (RF-04, RF-08, RF-17, RF-18, RF-19 e RF-20).
- O PWA (J-06, RF-19, CS-07) é coberto pelo Bloco J em `http://localhost:8080/`/Pages HTTPS; a instalação real em dispositivo e o prompt nativo ficam registrados quando houver Chrome Android/desktop disponível (bloco J8), e os passos não executáveis permanecem como limitações conhecidas em `docs/01-especificacao.md` §11 e no README.
- Este roteiro não registra resultados de execuções anteriores; a cada execução, registre o resultado no relatório da entrega/ciclo e na tabela de validações do `PROGRESS.md`.

## 2. Ambiente e dados de teste

- **Sistema/navegadores:** Chrome ou Edge recente (obrigatório); Firefox recente (obrigatório); Safari (best-effort); mobile Android ou emulação móvel com toque.
- **Origens:** `dist/promptador.html` via `file://` (cópia autocontida), `dist/index.html` via servidor local em `http://localhost:8080/` (contexto seguro do PWA, por exemplo `python3 -m http.server 8080` na pasta `dist/`) e URL do GitHub Pages (<https://erickmacena1.github.io/promptador-html/>).
- **DevTools:** Console, Network, Application → Local Storage, Manifest, Service Workers, Cache Storage, Elements e emulação de viewport/`pointer: coarse`/`fine`/Offline.
- **Build:** registrar commit, build e versão de cache (`promptador-html-<hash>`) testados no relatório da execução; `npm run build` gera `dist/index.html`, `dist/promptador.html`, `dist/manifest.webmanifest`, `dist/sw.js` e `dist/icons/`.
- **Dados de teste:** usar apenas dados sintéticos, nunca conteúdo real ou sensível.

| ID  | Título          | Conteúdo                        | Observação       |
| --- | --------------- | ------------------------------- | ---------------- |
| T1  | `Vaga 1`        | `Descrição da vaga 1...`        | caso base        |
| T2  | `A seguir`      | `Conteúdo da próxima sessão...` | será colapsado   |
| T3  | `Ação & Reação` | `Linha 1` + quebra + `Linha 2`  | acentos e `&`    |
| T4  | `1º Passo`      | `<script>alert('x')</script>`   | segurança        |
| T5  | `Pós-venda`     | `  texto com espaços  `         | aparo nas bordas |
| T6  | `Sessão vazia`  | vazio                           | deve ser omitida |
| T7  | `Só espaços`    | `   ` + quebra + `  `           | deve ser omitida |
| T8  | `Vaga 1`        | `Duplicado`                     | título duplicado |
| I1  | `___`           | qualquer                        | inválido         |
| I2  | `!!!`           | qualquer                        | inválido         |
| I3  | vazio           | qualquer                        | inválido         |
| X1  | `Imagem`        | `<img src=x onerror=alert(1)>`  | segurança        |

## 3. Bloco A — Primeiro uso, sessões e sugestões

| # | Ação | Resultado esperado |
| --- | --- | --- |
| A1 | Abrir `dist/promptador.html` via `file://`; limpar a chave `promptador-html:state:v1` no DevTools e recarregar | Estado vazio; cabeçalho desktop com marca "Sinal de prova" inline em SVG (28 px) e "Promptador"; link "GitHub" à direita e nenhum rodapé; botão "Copiar resultado" desabilitado com dica "Nada para copiar" à esquerda; sem referências PWA, sem botão "Instalar app" e sem erro não tratado do service worker; console sem erros; nenhuma requisição externa |
| A2 | Adicionar T1–T5 | Cinco cartões na ordem, com a identidade visual "folha de prova"; etiquetas `vaga_1`, `a_seguir`, `acao_reacao`, `s_1_passo`, `pos_venda`; foco vai para o conteúdo |
| A3 | Focar o campo "Título da nova sessão" e abrir as sugestões | "Vaga 1", "A seguir", "Ação & Reação", "1º Passo" e "Pós-venda" aparecem no `datalist` |
| A4 | Adicionar T6 e T7 | Cartões aparecem, mas não entram na saída |
| A5 | Adicionar T8 (duplicado) | Permitido; dois cartões com etiqueta `vaga_1` |
| A6 | Tentar adicionar I1, I2 e I3 | Bloqueado com "Informe um título com pelo menos uma letra ou número." em Ferrugem, ícone de alerta abaixo do campo, borda Ferrugem e `aria-invalid`/`aria-describedby`; nenhum cartão criado |
| A7 | Editar o título de T2 para `A seguir 2` e depois voltar para `A seguir` | Etiquetas `a_seguir_2` e `a_seguir`, respectivamente |
| A8 | Editar o título de T3 para `___` e sair do campo | Etiqueta "título inválido" durante a edição; ao sair, restaura `Ação & Reação` e a etiqueta `acao_reacao` |
| A9 | Recolher T2 e T3 | Conteúdo oculto; `aria-expanded="false"`; chevron aponta para a direita; cartões permanecem na lista |
| A10 | Pressionar a lixeira de T8 com o ponteiro (mouse e toque) e soltar antes de 600 ms; repetir movendo mais de 8 px, rolando a página e recebendo `pointercancel`; por fim, segurar por 600 ms | Cancelamentos restauram o repouso sem remover; durante a pressão o ícone fica Ferrugem e o anel de 2 px em Ferrugem sobre trilha Régua preenche; completar 600 ms remove imediatamente, sem diálogo e sem desfazer; no toque, menu de contexto e seleção de texto ficam suprimidos apenas nesse botão |
| A11 | Adicionar T8 novamente e focar a lixeira; acionar com Enter e cancelar a confirmação; repetir com Espaço e confirmar | A lixeira expõe rótulo "Remover sessão" e descrição/título "Segure para remover"; Enter/Espaço abrem a confirmação nativa com `Remover a sessão "Vaga 1"? Esta ação não pode ser desfeita.`; cancelar mantém; confirmar remove; sem desfazer |
| A12 | Editar o título de T5 para `A-B` e depois voltar para `Pós-venda` | Etiquetas `a_b` e `pos_venda`, respectivamente |

## 4. Bloco B — Saída e cópia

| # | Ação | Resultado esperado |
| --- | --- | --- |
| B1 | Clicar em "Copiar resultado" | Toast inferior central com ícone de check em Tinta-verde e texto "Copiado!" por cerca de 2 s (ou erro claro com ícone de alerta em Ferrugem se o clipboard estiver bloqueado); colar em editor de texto simples |
| B2 | Conferir a saída com T1–T5 (T2/T3 colapsados) | Blocos na ordem T1, T2, T3, T4, T5; exatamente uma linha em branco entre blocos; sem newline final; colapsadas incluídas |
| B3 | Conferir o conteúdo literal | `<script>` aparece como texto; `&`, `<` e `>` não são escapados; T5 sem espaços nas bordas |
| B4 | Confirmar que T6/T7 não aparecem | Saída tem apenas os cinco blocos |
| B5 | No desktop, reordenar T1 para o fim arrastando pelo handle de 6 pontos | Cartão elevado e indicador de destino em Tinta-verde; ordem T2, T3, T4, T5, T1 |
| B6 | Clicar em "Copiar resultado" novamente | Blocos na nova ordem: `a_seguir`, `acao_reacao`, `s_1_passo`, `pos_venda`, `vaga_1` |
| B7 | Recarregar a página | Sessões, ordem, colapso e conteúdo restaurados; T2/T3 continuam colapsados; T6/T7 continuam presentes na tela se não removidos |
| B8 | Remover T6/T7 e conferir a saída | Continuam ausentes da saída |

Saída esperada de B2 (T1–T5 na ordem inicial):

```text
<vaga_1>
Descrição da vaga 1...
</vaga_1>

<a_seguir>
Conteúdo da próxima sessão...
</a_seguir>

<acao_reacao>
Linha 1
Linha 2
</acao_reacao>

<s_1_passo>
<script>alert('x')</script>
</s_1_passo>

<pos_venda>
texto com espaços
</pos_venda>
```

Saída esperada de B6 (após mover T1 para o fim):

```text
<a_seguir>
Conteúdo da próxima sessão...
</a_seguir>

<acao_reacao>
Linha 1
Linha 2
</acao_reacao>

<s_1_passo>
<script>alert('x')</script>
</s_1_passo>

<pos_venda>
texto com espaços
</pos_venda>

<vaga_1>
Descrição da vaga 1...
</vaga_1>
```

## 5. Bloco C — Tema

| # | Ação | Resultado esperado |
| --- | --- | --- |
| C1 | Alternar para o tema escuro pelo botão de tema (desktop) ou item do menu "Mais opções" (mobile) | Cores da identidade "folha de prova" mudam (Papel/Folha/Tinta/Grafite/Régua/Tinta-verde/Ferrugem); marca muda para a variante escura; rótulo passa a "Alternar para tema claro" e o item do menu reflete o rótulo |
| C2 | Recarregar | Tema escuro persiste |
| C3 | Alternar para o tema claro e recarregar | Tema claro persiste |
| C4 | No DevTools, definir `theme` como `null` e emular `prefers-color-scheme: dark`; recarregar | Tema inicial segue o sistema (escuro) |
| C5 | Emular `prefers-color-scheme: light`; recarregar | Tema inicial segue o sistema (claro) |

## 6. Bloco D — Resiliência

| # | Ação | Resultado esperado |
| --- | --- | --- |
| D1 | No DevTools, substituir o valor da chave por `{bad` e recarregar | Estado vazio + aviso inferior "Não foi possível restaurar os dados salvos. Começando um novo prompt." com ícone de alerta em Ferrugem; sem crash; console sem exceção não tratada |
| D2 | Adicionar uma sessão após D1 e recarregar | A nova sessão é salva; o estado corrompido foi substituído após a primeira alteração válida |
| D3 | Substituir pelo JSON abaixo e recarregar | Sessão válida mantida; inválida descartada; aviso exibido |
| D4 | Remover todas as sessões e recarregar | Estado vazio persiste; botão copiar desabilitado |
| D5 | Quando possível, simular falha de armazenamento (ex.: bloquear `localStorage` ou estourar quota) e alterar o conteúdo | Aviso discreto de falha ao salvar; a edição continua em memória; nenhuma exceção não tratada |

JSON de D3:

```json
{
  "version": 1,
  "theme": null,
  "sessions": [
    { "id": "valida-1", "title": "Vaga 1", "content": "ok", "collapsed": false },
    { "id": "invalida-1", "title": "!!!", "content": "x", "collapsed": false }
  ]
}
```

## 7. Bloco E — 50 sessões e performance

Executar por último neste navegador, pois substitui o estado atual. No console do DevTools:

```js
const sessions = Array.from({ length: 50 }, (_, i) => ({
  id: crypto.randomUUID?.() ?? `id-${i}-${Date.now()}`,
  title: `Sessão ${i + 1}`,
  content: `Conteúdo da sessão ${i + 1}`,
  collapsed: false,
}));
localStorage.setItem(
  'promptador-html:state:v1',
  JSON.stringify({ version: 1, theme: null, sessions }),
);
location.reload();
```

| # | Ação | Resultado esperado |
| --- | --- | --- |
| E1 | Recarregar com 50 sessões | Carregamento perceptivelmente < 1 s; lista renderiza; sem travamento |
| E2 | Editar o conteúdo de uma sessão e recarregar | Edição persiste; restauração rápida |
| E3 | Copiar a saída | Saída com 50 blocos; sem erro; clipboard responde |

## 8. Bloco F — Segurança

| # | Ação | Resultado esperado |
| --- | --- | --- |
| F1 | Conferir T4 (`<script>`) | Nenhum alerta; conteúdo exibido como texto |
| F2 | Adicionar X1 com `<img src=x onerror=alert(1)>` | Nenhum alerta; conteúdo exibido como texto |
| F3 | Network | Nenhuma requisição externa; somente o documento, manifest, service worker, ícones e cache local da mesma origem (em `file://`, apenas o documento); nenhum dado do usuário no cache |
| F4 | Console | Nenhuma violação de CSP; nenhum erro não tratado; em `file://` o registro do service worker é ignorado sem erro |
| F5 | Application → Local Storage | Apenas a chave `promptador-html:state:v1`; JSON esperado; nenhum segredo |
| F6 | Inspecionar o `dist` (view-source) | CSP com hashes presente, incluindo `manifest-src 'self'`, `worker-src 'self'`, `img-src 'self' data:` e `connect-src 'none'`, sem `unsafe-inline`/`unsafe-eval`; `dist/` contém manifest, `sw.js` e `icons/`; `dist/index.html` referencia manifest/favicons e `dist/promptador.html` não tem referências PWA; nenhuma URL externa além da URL aprovada do link "GitHub", que aparece uma única vez no HTML e não há rodapé |
| F7 | Clipboard bloqueado (se possível simular) | Mensagem de erro clara; app continua utilizável |
| F8 | CI do commit | Lint, format, testes, build, audit e gitleaks verdes |
| F9 | Inspecionar o link "GitHub" no desktop e no menu mobile | Rótulo exato "GitHub", sem ícone; `href="https://github.com/erickmacena1/promptador-html"`, `target="_blank"` e `rel="noopener noreferrer"`; abre em nova aba; mesmo link sem duplicar a URL no HTML |

## 9. Bloco G — Responsividade mobile e desktop

| # | Ação | Resultado esperado |
| --- | --- | --- |
| G1 | Abrir o app em viewport 320×640 com emulação móvel e toque, estado vazio | Sem scroll horizontal (`scrollWidth` = 320); cabeçalho de 56 px com marca de 24 px (nome oculto visualmente e acessível), botão compacto "Copiar resultado" e gatilho "Mais opções" de 44×44; estado vazio e barra de adição empilhada visíveis; botão copiar desabilitado e dica "Nada para copiar" alinhada à direita abaixo do cabeçalho |
| G2 | Adicionar T1 e T3 no mobile | Cartões na largura disponível; cabeçalho em duas linhas: chevron/título/lixeira e etiqueta à esquerda + setas à direita; sem overflow |
| G3 | Observar os controles do cartão no mobile (`pointer: coarse`) | Handle oculto; setas ↑/↓ de 44×44 visíveis e operáveis por toque e teclado; lixeira de 44×44; campos e botões com alvo de 44 px |
| G4 | Usar a seta ↓ em T1 para movê-la após T3 e recarregar | Ordem alterada na tela e na saída; ordem persiste após reload |
| G5 | No desktop (`1280×800`, `pointer: fine`) | Cabeçalho de 64 px com marca de 28 px, nome 18 px, "GitHub", tema e "Copiar resultado"; sem rodapé; handle de 6 pontos visível e arrastável; setas ocultas; sem scroll horizontal |
| G6 | Testar 1920×1080 e zoom de 200% (viewport 640×400) | Conteúdo centralizado em coluna de até 48 rem em 1920; em 640×400 cabeçalho compacto de 56 px com menu; cartões em duas linhas; handle visível por `pointer: fine`; sem setas; layout estável, legível e sem rolagem horizontal |
| G7 | Abrir o menu "Mais opções" no mobile | Painel ancorado abaixo do cabeçalho, alinhado à direita e deslocado 16 px, com largura de 264 px em 320 px; tarja com marca de 20 px e "Promptador"; item de tema, "Instalar app" (quando o navegador permitir; oculto caso contrário, sem espaço vazio extra), régua e link "GitHub"; foco inicial no primeiro item; ↑/↓ e Home/End percorrem os itens; Enter/Espaço acionam; Esc fecha e devolve o foco ao gatilho; tocar ou clicar fora fecha; abrir não altera a altura do cabeçalho |

## 10. Bloco H — Pages e navegadores

| # | Ação | Resultado esperado |
| --- | --- | --- |
| H1 | Abrir a URL do Pages | App carrega em HTTPS; mesma versão do commit testado; manifest carregado e service worker registrado/ativo na mesma origem |
| H2 | Adicionar uma sessão, copiar e recarregar no Pages | Funciona; dados persistem nessa origem e são compartilhados com o app instalado |
| H3 | Comparar `file://` (`dist/promptador.html`) e Pages (`dist/index.html`) | Os dados são independentes (origens diferentes); `file://` funciona sem PWA; comportamento esperado |
| H4 | Repetir A2, A10 (ponteiro), A11 (teclado), B1, B5, B7, C1, G2–G4 e G7 no Firefox, em perfil/origem limpo | Comportamento equivalente ao Chromium (no bloco G, usar emulação ou dispositivo móvel disponível) |
| H5 | Repetir o fluxo principal no Safari, se disponível | Best-effort; registrar diferenças |
| H6 | Em Chrome Android (quando possível: HTTPS do Pages ou `adb reverse` para `localhost`), abrir o app, instalar pelo botão ou mecanismo do navegador e testar offline | Instalação disponível quando o navegador permite; botão/linha "Instalar app" aciona o prompt nativo e some após instalar; versão instalada abre offline com os dados da origem; registrar o que não puder ser executado |

## 11. Bloco I — Acessibilidade e visual

| # | Ação | Resultado esperado |
| --- | --- | --- |
| I1 | Navegar por Tab/Shift+Tab e pelo teclado | Foco visível; ordem lógica; botões com Enter/Espaço; campos rotulados; menu mobile operável por teclado; lixeira por teclado abre a confirmação nativa; sem armadilha de foco |
| I2 | Conferir contraste nos dois temas | Texto, controles, foco, tags e mensagens de erro legíveis (AA); foco distinguível em Tinta-verde |
| I3 | Conferir os estados visuais | Vazio, preenchido, colapsado, arrastando, copiado, erro de título, menu aberto, pressão contínua da lixeira (anel), aviso de corrupção e aviso de armazenamento |
| I4 | Conferir a etiqueta de tag e as mensagens | Textos exatos conforme `docs/02-interfaces.md` §4, incluindo "Informe um título com pelo menos uma letra ou número.", "Nada para copiar", "Segure para remover", "Mais opções", "Instalar app", "Alternar para tema escuro/claro" e "Copiado!"; nada cortado ou sobreposto |
| I5 | Alternar o tema e observar a marca | Variante clara/escura da marca inline muda no cabeçalho e na tarja do menu sem imagem ou requisição externa |
| I6 | Emular `prefers-reduced-motion: reduce` | Transição do chevron e animação de abertura do menu removidas; foco e feedback de pressão contínua continuam visíveis |

## 12. Bloco J — PWA, instalação, offline e atualização

| # | Ação | Resultado esperado |
| --- | --- | --- |
| J1 | Rodar `npm run build` e conferir `dist/` | `index.html`, `promptador.html`, `manifest.webmanifest`, `sw.js` e `icons/` com os ícones aprovados; `index.html` referencia manifest/favicons locais e `promptador.html` não tem referências PWA; HTMLs diferem só nas referências PWA do `<head>`; CSP com hashes e diretivas do PWA; build determinístico |
| J2 | Servir `dist/` em `http://localhost:8080/`, abrir `index.html` no Chrome/Edge desktop e limpar cache/dados do site | App carrega em contexto seguro; DevTools → Application → Manifest mostra `name`, `short_name`, `lang` pt-BR, `start_url`/`scope`, `display: standalone`, cores Papel/Tinta e ícones 192/512 `any`, `maskable` e `monochrome`; Console sem violações de CSP; Network somente com recursos locais da mesma origem |
| J3 | Conferir Application → Service Workers e Cache Storage | `sw.js` registrado, ativo e controlando a página; cache `promptador-html-<hash>` criado com `index.html`, manifest e ícones do app shell; nenhum dado do usuário no cache; `localStorage` contém apenas a chave do app |
| J4 | Recarregar com DevTools → Network → Offline e operar o app | App carrega do cache, continua operável (adicionar, editar, tema, copiar, persistir) e sem erros no console; voltar a rede ligada; navegação por `/` offline também resolve pelo cache |
| J5 | Conferir e acionar "Instalar app" no desktop e no mobile | Botão no cabeçalho desktop (entre "GitHub" e tema) e linha no menu mobile (entre tema e a régua) aparecem somente quando o navegador permite instalar; acionar abre o prompt nativo e fecha o menu mobile; após instalar ou em `display-mode: standalone` ficam ocultos, sem reservar espaço nem exibir mensagens; sem suporte/evento permanecem ocultos; comparar com as capturas `01-*` e `05-*` |
| J6 | Simular atualização: gerar novo build com hash de cache diferente, servir em `localhost` e recarregar/reabrir | O novo `sw.js` instala e ativa, o cache antigo é removido no `activate`, a próxima abertura/recarga usa a versão nova e não há aviso na interface |
| J7 | Abrir `dist/index.html` e `dist/promptador.html` por `file://` | Sem erro não tratado no registro do service worker; `promptador.html` funciona autocontido, sem manifest/service worker e sem requisições externas |
| J8 | Em Chrome Android/desktop real (quando disponível), repetir instalação, abertura offline e atualização | Instalação pelo botão ou mecanismo do navegador; versão instalada funciona offline e compartilha o `localStorage` da origem; registrar o que não puder ser verificado |

## 13. Checklist de segurança

- [ ] Nenhuma requisição externa no DevTools; somente o documento, recursos locais/inline, manifest, service worker, ícones e cache local da mesma origem (em `file://`, apenas o documento).
- [ ] CSP presente no `dist/`, sem violações no console; `manifest-src 'self'`, `worker-src 'self'`, `img-src 'self' data:`, `connect-src 'none'` e sem `unsafe-inline`/`unsafe-eval`.
- [ ] `<script>` e `<img onerror>` de teste não executam.
- [ ] `localStorage` contém apenas a chave e o JSON esperados; nenhum segredo.
- [ ] Corrupção do `localStorage` gera estado vazio + aviso.
- [ ] Cópia funciona e o fallback/erro é exibido quando bloqueado.
- [ ] Nenhuma URL externa além do link "GitHub" aprovado (uso único no HTML).
- [ ] Service worker registrado apenas em contexto seguro; em `file://` sem erro não tratado; cache só de recursos locais da mesma origem e sem dados do usuário.
- [ ] Manifest e ícones locais presentes em `dist/` (192/512 `any`, `maskable` e `monochrome`); `dist/promptador.html` sem referências PWA.
- [ ] `npm audit` e gitleaks verdes no CI.
- [ ] Pages em HTTPS, sem conteúdo misto.
- [ ] Nenhuma dependência nova sem aprovação.

## 14. Checklist visual e de acessibilidade

- [ ] Cabeçalho desktop/mobile, menu "Mais opções" e tarja de identidade conforme as capturas.
- [ ] Marca inline nos dois temas e link "GitHub" no cabeçalho/menu, sem rodapé.
- [ ] Botão/linha "Instalar app" aparece somente quando instalável, oculto quando instalado/sem suporte, sem reservar espaço.
- [ ] Estado vazio claro/escuro e botão copiar desabilitado com dica.
- [ ] Cartões, etiqueta da tag, toast e erro conforme a identidade "folha de prova" nos dois temas.
- [ ] Remoção por pressão contínua de 600 ms com anel em Ferrugem e cancelamentos; teclado/AT com confirmação nativa.
- [ ] Hífen vira `_` na tag ("Pós-venda" → `pos_venda`, "A-B" → `a_b`).
- [ ] Menu "Mais opções" operável por teclado (↑/↓/Home/End/Enter/Espaço/Esc) e fecha ao tocar/clicar fora.
- [ ] Setas visíveis e utilizáveis no mobile; handle visível e arrastável no desktop.
- [ ] Foco visível e ordem de tabulação coerente; contraste adequado nos dois temas.
- [ ] Layout estável em 320 px, 1280×800, 1920×1080 e zoom de 200%, sem rolagem horizontal.
- [ ] `prefers-reduced-motion` respeitado.
