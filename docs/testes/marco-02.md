# Roteiro de teste humano — Marco 2: MVP completo

- **Versão:** 1.0 (aprovada)
- **Data:** 2026-12-06
- **Etapa correspondente:** Etapa 4 (fim)
- **Referências:** `docs/01-especificacao.md` v1.1, `docs/02-interfaces.md` v1.0, `docs/05-qualidade-e-testes.md` v1.0, `docs/06-plano-de-etapas.md` v1.0

## 1. Objetivo

Validar o MVP completo: todos os RF, persistência, tema, reordenação, resiliência, segurança e publicação. O marco só fecha com "aprovado" registrado em `PROGRESS.md`.

## 2. Ambiente

- Sistema: Windows
- Navegadores: Chrome ou Edge recente (obrigatório); Firefox recente (obrigatório); Safari (best-effort)
- Origens:
  - `dist/index.html` via `file://` (caminho: file://///wsl.localhost/Ubuntu-26.04/home/erick/projetos/promptador-html/dist/index.html)
  - URL do GitHub Pages: https://erickmacena1.github.io/promptador-html/ (se o deploy estiver ativo)
- DevTools aberto em Console, Network e Application → Local Storage
- Commit/build testado: 923b09451cd993429f625631357309a86490a90a (build de
  6bf393f; `dist` SHA-256 `e3519e0f3d1698700dc8a1b1688411288354d7c3ba0c399c61e73e4538d1d1ad`)
- CI do commit: [run #47707042461 — CI e Pages](https://github.com/erickmacena1/promptador-html/actions/runs/47707042461) —
  concluído com sucesso; deploy do Pages concluído para o commit testado.

## 3. Dados de teste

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

## 4. Bloco A — Primeiro uso e sessões

| #   | Ação                                                                                                                                                               | Resultado esperado                                                                                                       | OK? | Observações                                                                       |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | --- | --------------------------------------------------------------------------------- |
| A1  | Abrir `dist/index.html` via `file://`; limpar a chave `promptador-html:state:v1` no DevTools e recarregar                                                          | Estado vazio; botão copiar desabilitado; console sem erros; nenhuma requisição externa                                   | S   |                                                                                   |
| A2  | Adicionar T1–T5                                                                                                                                                    | Cinco cartões na ordem; etiquetas `vaga_1`, `a_seguir`, `acao_reacao`, `s_1_passo`, `posvenda`; foco vai para o conteúdo | S   |                                                                                   |
| A3  | Focar o campo "Título da nova sessão" na barra superior (ou digitar `V`) e abrir a lista suspensa; alternativa: DevTools → Elements → `datalist#title-suggestions` | "Vaga 1", "A seguir", "Ação & Reação", "1º Passo" e "Pós-venda" aparecem nas sugestões                                   | ?   | Refazer: a lista aparece no próprio campo de título, após T1–T5 serem adicionados |
| A4  | Adicionar T6 e T7                                                                                                                                                  | Cartões aparecem, mas não entram na saída                                                                                | S   |                                                                                   |
| A5  | Adicionar T8 (duplicado)                                                                                                                                           | Permitido; dois cartões com etiqueta `vaga_1`                                                                            | S   |                                                                                   |
| A6  | Tentar adicionar I1, I2 e I3                                                                                                                                       | Bloqueado com mensagem de título inválido; nenhum cartão criado                                                          | S   |                                                                                   |
| A7  | Editar o título de T2 para `A seguir 2` e depois voltar para `A seguir`                                                                                            | Etiquetas `a_seguir_2` e `a_seguir`, respectivamente                                                                     | S   |                                                                                   |
| A8  | Editar o título de T3 para `___` e sair                                                                                                                            | Aviso de título inválido; ao sair, o último título válido é restaurado; etiqueta `acao_reacao`                           | S   |                                                                                   |
| A9  | Recolher T2 e T3                                                                                                                                                   | Conteúdo oculto; cartões permanecem na lista                                                                             | S   |                                                                                   |

## 5. Bloco B — Saída e cópia

| #   | Ação                                            | Resultado esperado                                                                                                               | OK? | Observações |
| --- | ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | --- | ----------- |
| B1  | Remover T8; clicar em "Copiar resultado"        | Feedback "Copiado!" ou erro claro; colar em editor de texto simples                                                              | S   |             |
| B2  | Conferir a saída com T1–T5 (T2/T3 colapsados)   | Blocos na ordem T1, T2, T3, T4, T5; exatamente uma linha em branco entre blocos; sem newline final; sessões colapsadas incluídas | S   |             |
| B3  | Conferir o conteúdo literal                     | `<script>` aparece como texto; `&` e `<>` não são escapados; T5 sem espaços nas bordas                                           | S   |             |
| B4  | Confirmar que T6/T7 não aparecem                | Saída tem apenas os cinco blocos                                                                                                 | S   |             |
| B5  | Reordenar T1 para o fim, arrastando pelo handle | Indicador de destino; ordem T2, T3, T4, T5, T1                                                                                   | S   |             |
| B6  | Copiar novamente                                | Blocos na nova ordem: `a_seguir`, `acao_reacao`, `s_1_passo`, `posvenda`, `vaga_1`                                               | S   |             |
| B7  | Recarregar a página                             | Sessões, ordem, colapso e conteúdo restaurados; T2/T3 continuam colapsados; T6/T7 continuam presentes na tela (se não removidos) | S   |             |
| B8  | Remover T6/T7 e conferir a saída                | Continuam ausentes da saída                                                                                                      | S   |             |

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

## 6. Bloco C — Tema

| #   | Ação                                                                                       | Resultado esperado                                                 | OK? | Observações |
| --- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------ | --- | ----------- |
| C1  | Alternar para o tema escuro                                                                | Cores mudam; contraste legível; preferência aplicada imediatamente | S   |             |
| C2  | Recarregar                                                                                 | Tema escuro persiste                                               | S   |             |
| C3  | Alternar para o tema claro e recarregar                                                    | Tema claro persiste                                                | S   |             |
| C4  | No DevTools, definir `theme` como `null` e emular `prefers-color-scheme: dark`; recarregar | Tema inicial segue o sistema (escuro)                              | S   |             |
| C5  | Emular `prefers-color-scheme: light`; recarregar                                           | Tema inicial segue o sistema (claro)                               | S   |             |

## 7. Bloco D — Resiliência

| #   | Ação                                                                                 | Resultado esperado                                                                          | OK? | Observações |
| --- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- | --- | ----------- |
| D1  | No DevTools, substituir o valor da chave por `{bad` e recarregar                     | Estado vazio + aviso de dados corrompidos; sem crash; console sem exceção não tratada       | S   |             |
| D2  | Adicionar uma sessão após D1 e recarregar                                            | A nova sessão é salva; o estado corrompido foi substituído após a primeira alteração válida | S   |             |
| D3  | Substituir por JSON com uma sessão válida e uma inválida (título `!!!`) e recarregar | Sessão válida mantida; inválida descartada; aviso exibido                                   | S   |             |
| D4  | Remover todas as sessões e recarregar                                                | Estado vazio persiste; botão copiar desabilitado                                            | S   |             |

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

## 8. Bloco E — 50 sessões e performance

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

| #   | Ação                                         | Resultado esperado                                                   | OK? | Observações |
| --- | -------------------------------------------- | -------------------------------------------------------------------- | --- | ----------- |
| E1  | Recarregar com 50 sessões                    | Carregamento perceptivelmente < 1 s; lista renderiza; sem travamento | S   |             |
| E2  | Editar o conteúdo de uma sessão e recarregar | Edição persiste; restauração rápida                                  | S   |             |
| E3  | Copiar a saída                               | Saída com 50 blocos; sem erro; clipboard responde                    | S   |             |

## 9. Bloco F — Segurança

| #   | Ação                                            | Resultado esperado                                                       | OK? | Observações |
| --- | ----------------------------------------------- | ------------------------------------------------------------------------ | --- | ----------- |
| F1  | Conferir T4 (`<script>`)                        | Nenhum alerta; conteúdo exibido como texto                               | S   |             |
| F2  | Adicionar X1 com `<img src=x onerror=alert(1)>` | Nenhum alerta; conteúdo exibido como texto                               | S   |             |
| F3  | Network                                         | Nenhuma requisição externa; somente o documento e recursos locais/inline | S   |             |
| F4  | Console                                         | Nenhuma violação de CSP; nenhum erro não tratado                         | S   |             |
| F5  | Application → Local Storage                     | Apenas a chave `promptador-html:state:v1`; JSON esperado; nenhum segredo | S   |             |
| F6  | Inspecionar o `dist` (view-source)              | CSP com hashes presente; sem `unsafe-inline`; sem URLs externas          | S   |             |
| F7  | Clipboard bloqueado (se possível simular)       | Mensagem de erro clara; app continua utilizável                          | S   |             |
| F8  | CI do commit                                    | Lint, format, testes, build, audit e gitleaks verdes                     | S   |             |

## 10. Bloco G — Pages e navegadores

Executado após o deploy da `main` com esta versão; antes desta publicação, o Pages servia a E2.
Run registrado no Ambiente (F8): `47707042461` (CI e Pages, commit `923b09451cd993429f625631357309a86490a90a`).

| #   | Ação                                                              | Resultado esperado                                                                                                              | OK? | Observações |
| --- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | --- | ----------- |
| G1  | Abrir a URL do Pages (se ativa)                                   | App carrega em HTTPS; mesma versão do commit testado; se não estiver ativa, registrar como pendência sem bloquear o marco local | S   |             |
| G2  | Adicionar uma sessão, copiar e recarregar no Pages                | Funciona; dados persistem nessa origem                                                                                          | S   |             |
| G3  | Comparar `file://` e Pages                                        | Os dados são independentes (origens diferentes); comportamento esperado                                                         | S   |             |
| G4  | Repetir A2, B1, B5, B7 e C1 no Firefox, em um perfil/origem limpo | Comportamento equivalente ao Chromium                                                                                           | S   |             |
| G5  | Repetir o fluxo principal no Safari (se disponível)               | Best-effort; registrar diferenças                                                                                               | S   |             |

## 11. Bloco H — Acessibilidade e visual

| #   | Ação                              | Resultado esperado                                                           | OK? | Observações |
| --- | --------------------------------- | ---------------------------------------------------------------------------- | --- | ----------- |
| H1  | Navegar por Tab/Shift+Tab         | Foco visível; ordem lógica; botões com Enter/Espaço; campos rotulados        | S   |             |
| H2  | Conferir contraste nos dois temas | Texto e controles legíveis; foco distinguível                                | S   |             |
| H3  | Zoom de 200%                      | Conteúdo legível; sem sobreposição ou rolagem horizontal                     | S   |             |
| H4  | 1280×800 e 1920×1080              | Layout estável; cartões e barra de adição utilizáveis                        | S   |             |
| H5  | Estados visuais                   | Vazio, colapsado, arrastando, copiado, erro, aviso de corrupção              | S   |             |
| H6  | DnD                               | Funciona com mouse pelo handle; sem alternativa por teclado (fora do escopo) | S   |             |

## 12. Resultado

- [x] Aprovado
- [ ] Aprovado com ajustes (listar)
- [ ] Reprovado (listar)

**Validado por:** Erick
**Data:** 06/12/2026
**Navegadores/origens efetivamente testados:** Firefox (`file://` e Pages); Safari (best-effort)
**Observações:** MVP completo validado em `file://` e no GitHub Pages (run `47707042461`, commit
`923b09451cd993429f625631357309a86490a90a`), incluindo teste no celular; sem ajustes para o M2.
