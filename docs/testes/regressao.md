# Roteiro de regressão humana — promptador-html

- **Versão:** 1.0
- **Data:** 2026-12-29
- **Status:** vigente
- **Referências:** `docs/01-especificacao.md` v1.4, `docs/02-interfaces.md` v1.2, `docs/03-arquitetura.md` v1.3, `docs/05-qualidade-e-testes.md` v1.3

## 1. Objetivo e escopo

Validar manualmente os fluxos críticos do app no estado final: sessões, sugestões, saída e cópia, tema, persistência, resiliência, reordenação, responsividade mobile, segurança, acessibilidade e publicação.

- Cobre os fluxos J-01 a J-05 da especificação.
- **Fora deste roteiro:** RF-17 (logo/ícone), RF-18 (atribuição GitHub) e RF-19/CS-07 (PWA/J-06), pendentes de implementação; ver `docs/01-especificacao.md` §11 e `PROGRESS.md`.
- Este roteiro não registra resultados de execuções anteriores; a cada execução, registre o resultado no relatório da entrega/ciclo e na tabela de validações do `PROGRESS.md`.

## 2. Ambiente e dados de teste

- **Sistema/navegadores:** Chrome ou Edge recente (obrigatório); Firefox recente (obrigatório); Safari (best-effort); mobile Android ou emulação móvel com toque.
- **Origens:** `dist/index.html` via `file://` e URL do GitHub Pages (<https://erickmacena1.github.io/promptador-html/>).
- **DevTools:** Console, Network, Application → Local Storage e Elements.
- **Build:** registrar commit e build testados no relatório da execução.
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
| A1 | Abrir `dist/index.html` via `file://`; limpar a chave `promptador-html:state:v1` no DevTools e recarregar | Estado vazio; botão "Copiar resultado" desabilitado; dica "Nada para copiar"; console sem erros; nenhuma requisição externa |
| A2 | Adicionar T1–T5 | Cinco cartões na ordem; etiquetas `vaga_1`, `a_seguir`, `acao_reacao`, `s_1_passo`, `posvenda`; foco vai para o conteúdo |
| A3 | Focar o campo "Título da nova sessão" e abrir as sugestões | "Vaga 1", "A seguir", "Ação & Reação", "1º Passo" e "Pós-venda" aparecem no `datalist` |
| A4 | Adicionar T6 e T7 | Cartões aparecem, mas não entram na saída |
| A5 | Adicionar T8 (duplicado) | Permitido; dois cartões com etiqueta `vaga_1` |
| A6 | Tentar adicionar I1, I2 e I3 | Bloqueado com "Informe um título com pelo menos uma letra ou número."; nenhum cartão criado |
| A7 | Editar o título de T2 para `A seguir 2` e depois voltar para `A seguir` | Etiquetas `a_seguir_2` e `a_seguir`, respectivamente |
| A8 | Editar o título de T3 para `___` e sair do campo | Etiqueta "título inválido" durante a edição; ao sair, restaura `Ação & Reação` e a etiqueta `acao_reacao` |
| A9 | Recolher T2 e T3 | Conteúdo oculto; `aria-expanded="false"`; cartões permanecem na lista |
| A10 | Remover T8 e cancelar a confirmação; repetir confirmando | Cancelar mantém; confirmar remove a sessão e atualiza a lista |

## 4. Bloco B — Saída e cópia

| # | Ação | Resultado esperado |
| --- | --- | --- |
| B1 | Clicar em "Copiar resultado" | Feedback "Copiado!" por cerca de 2 s (ou erro claro se o clipboard estiver bloqueado); colar em editor de texto simples |
| B2 | Conferir a saída com T1–T5 (T2/T3 colapsados) | Blocos na ordem T1, T2, T3, T4, T5; exatamente uma linha em branco entre blocos; sem newline final; colapsadas incluídas |
| B3 | Conferir o conteúdo literal | `<script>` aparece como texto; `&`, `<` e `>` não são escapados; T5 sem espaços nas bordas |
| B4 | Confirmar que T6/T7 não aparecem | Saída tem apenas os cinco blocos |
| B5 | No desktop, reordenar T1 para o fim arrastando pelo handle | Indicador de destino; ordem T2, T3, T4, T5, T1 |
| B6 | Clicar em "Copiar resultado" novamente | Blocos na nova ordem: `a_seguir`, `acao_reacao`, `s_1_passo`, `posvenda`, `vaga_1` |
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

<posvenda>
texto com espaços
</posvenda>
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

<posvenda>
texto com espaços
</posvenda>

<vaga_1>
Descrição da vaga 1...
</vaga_1>
```

## 5. Bloco C — Tema

| # | Ação | Resultado esperado |
| --- | --- | --- |
| C1 | Alternar para o tema escuro | Cores mudam; contraste legível; preferência aplicada imediatamente; `aria-label` do botão atualizado |
| C2 | Recarregar | Tema escuro persiste |
| C3 | Alternar para o tema claro e recarregar | Tema claro persiste |
| C4 | No DevTools, definir `theme` como `null` e emular `prefers-color-scheme: dark`; recarregar | Tema inicial segue o sistema (escuro) |
| C5 | Emular `prefers-color-scheme: light`; recarregar | Tema inicial segue o sistema (claro) |

## 6. Bloco D — Resiliência

| # | Ação | Resultado esperado |
| --- | --- | --- |
| D1 | No DevTools, substituir o valor da chave por `{bad` e recarregar | Estado vazio + aviso "Não foi possível restaurar os dados salvos. Começando um novo prompt."; sem crash; console sem exceção não tratada |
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
| F3 | Network | Nenhuma requisição externa; somente o documento e recursos locais/inline |
| F4 | Console | Nenhuma violação de CSP; nenhum erro não tratado |
| F5 | Application → Local Storage | Apenas a chave `promptador-html:state:v1`; JSON esperado; nenhum segredo |
| F6 | Inspecionar o `dist` (view-source) | CSP com hashes presente; sem `unsafe-inline`; sem URLs externas |
| F7 | Clipboard bloqueado (se possível simular) | Mensagem de erro clara; app continua utilizável |
| F8 | CI do commit | Lint, format, testes, build, audit e gitleaks verdes |

## 9. Bloco G — Responsividade mobile e desktop

| # | Ação | Resultado esperado |
| --- | --- | --- |
| G1 | Abrir o app em viewport 320×700 com emulação móvel e toque, estado vazio | Sem scroll horizontal (`scrollWidth` = 320); estado vazio e barra de adição visíveis; botão copiar desabilitado |
| G2 | Adicionar T1 e T3 no mobile | Cartões com largura ajustada; etiquetas em segunda linha, legíveis; sem overflow |
| G3 | Observar os controles do cartão no mobile (`pointer: coarse`) | Handle oculto; setas ↑/↓ visíveis; botões operáveis por toque e teclado |
| G4 | Usar a seta ↓ em T1 para movê-la após T3 e recarregar | Ordem alterada na tela e na saída; ordem persiste após reload |
| G5 | No desktop (`1280×800`, `pointer: fine`) | Handle visível; setas ocultas; arraste por mouse funciona; sem scroll horizontal |
| G6 | Testar 1920×1080 e zoom de 200% | Layout estável; conteúdo legível; sem sobreposição ou rolagem horizontal |

## 10. Bloco H — Pages e navegadores

| # | Ação | Resultado esperado |
| --- | --- | --- |
| H1 | Abrir a URL do Pages | App carrega em HTTPS; mesma versão do commit testado |
| H2 | Adicionar uma sessão, copiar e recarregar no Pages | Funciona; dados persistem nessa origem |
| H3 | Comparar `file://` e Pages | Os dados são independentes (origens diferentes); comportamento esperado |
| H4 | Repetir A2, B1, B5, B7, C1 e G2–G4 no Firefox, em perfil/origem limpo | Comportamento equivalente ao Chromium (no bloco G, usar emulação ou dispositivo móvel disponível) |
| H5 | Repetir o fluxo principal no Safari, se disponível | Best-effort; registrar diferenças |

## 11. Bloco I — Acessibilidade e visual

| # | Ação | Resultado esperado |
| --- | --- | --- |
| I1 | Navegar por Tab/Shift+Tab | Foco visível; ordem lógica; botões com Enter/Espaço; campos rotulados; sem armadilha de foco |
| I2 | Conferir contraste nos dois temas | Texto e controles legíveis; foco distinguível |
| I3 | Conferir os estados visuais | Vazio, preenchido, colapsado, arrastando, copiado, erro, aviso de corrupção e aviso de armazenamento |
| I4 | Conferir a etiqueta de tag e mensagens de erro | Textos exatos conforme `docs/02-interfaces.md` §4; nada cortado ou sobreposto |

## 12. Checklist de segurança

- [ ] Nenhuma requisição de rede no DevTools (Network vazio, exceto o documento).
- [ ] CSP presente no `dist/`, sem violações no console.
- [ ] `<script>` e `<img onerror>` de teste não executam.
- [ ] `localStorage` contém apenas a chave e o JSON esperados; nenhum segredo.
- [ ] Corrupção do `localStorage` gera estado vazio + aviso.
- [ ] Cópia funciona e o fallback/erro é exibido quando bloqueado.
- [ ] `npm audit` e gitleaks verdes no CI.
- [ ] Pages em HTTPS, sem conteúdo misto.
- [ ] Nenhuma dependência nova sem aprovação.

## 13. Checklist visual e de acessibilidade

- [ ] Estado vazio claro e botão copiar desabilitado com dica.
- [ ] Etiqueta da tag legível e consistente nos dois temas.
- [ ] Feedback de cópia visível e temporário.
- [ ] Mensagens de título inválido, dados corrompidos e falha de armazenamento claras.
- [ ] Foco visível e ordem de tabulação coerente.
- [ ] Contraste adequado nos temas claro e escuro.
- [ ] Layout estável em 320 px, 1280×800, 1920×1080 e zoom de 200%, sem rolagem horizontal.
- [ ] Setas visíveis e utilizáveis no mobile; handle visível e arrastável no desktop.
