# Roteiro de teste humano — Marco 2: MVP completo

- **Versão:** 1.0 (aprovada)
- **Data:** 2026-12-06
- **Etapa correspondente:** Etapa 4 (fim)
- **Referências:** `docs/01-especificacao.md` v1.1, `docs/02-interfaces.md` v1.0, `docs/05-qualidade-e-testes.md` v1.0, `docs/06-plano-de-etapas.md` v1.0

## 1. Objetivo

Validar o MVP completo: todos os RF, persistência, tema, reordenação, resiliência, segurança e publicação. O marco só fecha com "aprovado" registrado em `PROGRESS.md`.

## 2. Ambiente

- Sistema: _preencher_
- Navegadores: Chrome ou Edge recente (obrigatório); Firefox recente (obrigatório); Safari (best-effort)
- Origens:
  - `dist/index.html` via `file://` (caminho: _preencher_)
  - URL do GitHub Pages: _preencher_ (se o deploy estiver ativo)
- DevTools aberto em Console, Network e Application → Local Storage
- Commit/build testado: _preencher_
- CI do commit: _preencher_ (link/run ID)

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

| #   | Ação                                                                                                      | Resultado esperado                                                                                                       | OK? | Observações |
| --- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | --- | ----------- |
| A1  | Abrir `dist/index.html` via `file://`; limpar a chave `promptador-html:state:v1` no DevTools e recarregar | Estado vazio; botão copiar desabilitado; console sem erros; nenhuma requisição externa                                   |     |             |
| A2  | Adicionar T1–T5                                                                                           | Cinco cartões na ordem; etiquetas `vaga_1`, `a_seguir`, `acao_reacao`, `s_1_passo`, `posvenda`; foco vai para o conteúdo |     |             |
| A3  | Conferir as sugestões de título                                                                           | "Vaga 1", "A seguir", "Ação & Reação", "1º Passo" e "Pós-venda" aparecem no `datalist`                                   |     |             |
| A4  | Adicionar T6 e T7                                                                                         | Cartões aparecem, mas não entram na saída                                                                                |     |             |
| A5  | Adicionar T8 (duplicado)                                                                                  | Permitido; dois cartões com etiqueta `vaga_1`                                                                            |     |             |
| A6  | Tentar adicionar I1, I2 e I3                                                                              | Bloqueado com mensagem de título inválido; nenhum cartão criado                                                          |     |             |
| A7  | Editar o título de T2 para `A seguir 2` e depois voltar para `A seguir`                                   | Etiquetas `a_seguir_2` e `a_seguir`, respectivamente                                                                     |     |             |
| A8  | Editar o título de T3 para `___` e sair                                                                   | Aviso de título inválido; ao sair, o último título válido é restaurado; etiqueta `acao_reacao`                           |     |             |
| A9  | Recolher T2 e T3                                                                                          | Conteúdo oculto; cartões permanecem na lista                                                                             |     |             |

## 5. Bloco B — Saída e cópia

| #   | Ação                                            | Resultado esperado                                                                                                               | OK? | Observações |
| --- | ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | --- | ----------- |
| B1  | Remover T8; clicar em "Copiar resultado"        | Feedback "Copiado!" ou erro claro; colar em editor de texto simples                                                              |     |             |
| B2  | Conferir a saída com T1–T5 (T2/T3 colapsados)   | Blocos na ordem T1, T2, T3, T4, T5; exatamente uma linha em branco entre blocos; sem newline final; sessões colapsadas incluídas |     |             |
| B3  | Conferir o conteúdo literal                     | `<script>` aparece como texto; `&` e `<>` não são escapados; T5 sem espaços nas bordas                                           |     |             |
| B4  | Confirmar que T6/T7 não aparecem                | Saída tem apenas os cinco blocos                                                                                                 |     |             |
| B5  | Reordenar T1 para o fim, arrastando pelo handle | Indicador de destino; ordem T2, T3, T4, T5, T1                                                                                   |     |             |
| B6  | Copiar novamente                                | Blocos na nova ordem: `a_seguir`, `acao_reacao`, `s_1_passo`, `posvenda`, `vaga_1`                                               |     |             |
| B7  | Recarregar a página                             | Sessões, ordem, colapso e conteúdo restaurados; T2/T3 continuam colapsados; T6/T7 continuam presentes na tela (se não removidos) |     |             |
| B8  | Remover T6/T7 e conferir a saída                | Continuam ausentes da saída                                                                                                      |     |             |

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
| C1  | Alternar para o tema escuro                                                                | Cores mudam; contraste legível; preferência aplicada imediatamente |     |             |
| C2  | Recarregar                                                                                 | Tema escuro persiste                                               |     |             |
| C3  | Alternar para o tema claro e recarregar                                                    | Tema claro persiste                                                |     |             |
| C4  | No DevTools, definir `theme` como `null` e emular `prefers-color-scheme: dark`; recarregar | Tema inicial segue o sistema (escuro)                              |     |             |
| C5  | Emular `prefers-color-scheme: light`; recarregar                                           | Tema inicial segue o sistema (claro)                               |     |             |

## 7. Bloco D — Resiliência

| #   | Ação                                                                                 | Resultado esperado                                                                          | OK? | Observações |
| --- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- | --- | ----------- |
| D1  | No DevTools, substituir o valor da chave por `{bad` e recarregar                     | Estado vazio + aviso de dados corrompidos; sem crash; console sem exceção não tratada       |     |             |
| D2  | Adicionar uma sessão após D1 e recarregar                                            | A nova sessão é salva; o estado corrompido foi substituído após a primeira alteração válida |     |             |
| D3  | Substituir por JSON com uma sessão válida e uma inválida (título `!!!`) e recarregar | Sessão válida mantida; inválida descartada; aviso exibido                                   |     |             |
| D4  | Remover todas as sessões e recarregar                                                | Estado vazio persiste; botão copiar desabilitado                                            |     |             |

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
| E1  | Recarregar com 50 sessões                    | Carregamento perceptivelmente < 1 s; lista renderiza; sem travamento |     |             |
| E2  | Editar o conteúdo de uma sessão e recarregar | Edição persiste; restauração rápida                                  |     |             |
| E3  | Copiar a saída                               | Saída com 50 blocos; sem erro; clipboard responde                    |     |             |

## 9. Bloco F — Segurança

| #   | Ação                                            | Resultado esperado                                                       | OK? | Observações |
| --- | ----------------------------------------------- | ------------------------------------------------------------------------ | --- | ----------- |
| F1  | Conferir T4 (`<script>`)                        | Nenhum alerta; conteúdo exibido como texto                               |     |             |
| F2  | Adicionar X1 com `<img src=x onerror=alert(1)>` | Nenhum alerta; conteúdo exibido como texto                               |     |             |
| F3  | Network                                         | Nenhuma requisição externa; somente o documento e recursos locais/inline |     |             |
| F4  | Console                                         | Nenhuma violação de CSP; nenhum erro não tratado                         |     |             |
| F5  | Application → Local Storage                     | Apenas a chave `promptador-html:state:v1`; JSON esperado; nenhum segredo |     |             |
| F6  | Inspecionar o `dist` (view-source)              | CSP com hashes presente; sem `unsafe-inline`; sem URLs externas          |     |             |
| F7  | Clipboard bloqueado (se possível simular)       | Mensagem de erro clara; app continua utilizável                          |     |             |
| F8  | CI do commit                                    | Lint, format, testes, build, audit e gitleaks verdes                     |     |             |

## 10. Bloco G — Pages e navegadores

| #   | Ação                                                              | Resultado esperado                                                                                                              | OK? | Observações |
| --- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | --- | ----------- |
| G1  | Abrir a URL do Pages (se ativa)                                   | App carrega em HTTPS; mesma versão do commit testado; se não estiver ativa, registrar como pendência sem bloquear o marco local |     |             |
| G2  | Adicionar uma sessão, copiar e recarregar no Pages                | Funciona; dados persistem nessa origem                                                                                          |     |             |
| G3  | Comparar `file://` e Pages                                        | Os dados são independentes (origens diferentes); comportamento esperado                                                         |     |             |
| G4  | Repetir A2, B1, B5, B7 e C1 no Firefox, em um perfil/origem limpo | Comportamento equivalente ao Chromium                                                                                           |     |             |
| G5  | Repetir o fluxo principal no Safari (se disponível)               | Best-effort; registrar diferenças                                                                                               |     |             |

## 11. Bloco H — Acessibilidade e visual

| #   | Ação                              | Resultado esperado                                                           | OK? | Observações |
| --- | --------------------------------- | ---------------------------------------------------------------------------- | --- | ----------- |
| H1  | Navegar por Tab/Shift+Tab         | Foco visível; ordem lógica; botões com Enter/Espaço; campos rotulados        |     |             |
| H2  | Conferir contraste nos dois temas | Texto e controles legíveis; foco distinguível                                |     |             |
| H3  | Zoom de 200%                      | Conteúdo legível; sem sobreposição ou rolagem horizontal                     |     |             |
| H4  | 1280×800 e 1920×1080              | Layout estável; cartões e barra de adição utilizáveis                        |     |             |
| H5  | Estados visuais                   | Vazio, colapsado, arrastando, copiado, erro, aviso de corrupção              |     |             |
| H6  | DnD                               | Funciona com mouse pelo handle; sem alternativa por teclado (fora do escopo) |     |             |

## 12. Resultado

- [ ] Aprovado
- [ ] Aprovado com ajustes (listar)
- [ ] Reprovado (listar)

**Validado por:** _preencher_
**Data:** _preencher_
**Navegadores/origens efetivamente testados:** _preencher_
**Observações:**
