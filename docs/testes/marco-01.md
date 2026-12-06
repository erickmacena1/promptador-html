# Roteiro de teste humano — Marco 1: núcleo navegável

- **Versão:** 1.0 (aprovada)
- **Data:** 2026-12-06
- **Etapa correspondente:** Etapa 2 (fim)
- **Referências:** `docs/01-especificacao.md` v1.1, `docs/02-interfaces.md` v1.0, `docs/05-qualidade-e-testes.md` v1.0, `docs/06-plano-de-etapas.md` v1.0

## 1. Objetivo

Validar o núcleo utilizável do promptador: adicionar, editar, remover, colapsar, sugerir títulos e copiar a saída. **Não** fazem parte deste marco: persistência, tema escuro, reordenação por arrastar e Pages.

## 2. Limitações esperadas

- Recarregar a página perde os dados (persistência entra na Etapa 3).
- Não há alternância de tema (Etapa 3).
- Não há reordenação por arrastar (Etapa 4).
- O botão de copiar pode falhar em `file://` dependendo do navegador; o app deve tentar o fallback e mostrar erro claro se ambos falharem.

## 3. Ambiente

- Sistema: Windows
- Navegador: Chrome ou Edge recente (obrigatório); Firefox recente (recomendado)
- Origem: `dist/index.html` aberto via `file://` (caminho: file://///wsl.localhost/Ubuntu-26.04/home/erick/projetos/promptador-html/dist/index.html)
- DevTools aberto em Console e Network
- Build gerado a partir do commit: f690246eddf517279d8806267516ef0f42206c75 (dist SHA-256 60e4a96a261d71bb76bd8d9ba2abf85285bd89183862b1ffa75712342504823a)

## 4. Dados de teste

| ID  | Título               | Conteúdo                        |
| --- | -------------------- | ------------------------------- |
| T1  | `Vaga 1`             | `Descrição da vaga 1...`        |
| T2  | `A seguir`           | `Conteúdo da próxima sessão...` |
| T3  | `Ação & Reação`      | `Linha 1` + quebra + `Linha 2`  |
| T4  | `1º Passo`           | `<script>alert('x')</script>`   |
| T5  | `Pós-venda`          | `  texto com espaços  `         |
| T6  | `Vaga 1` (duplicado) | `Duplicado`                     |
| I1  | `___`                | qualquer                        |
| I2  | `!!!`                | qualquer                        |
| I3  | vazio                | qualquer                        |

## 5. Passos

| #   | Ação                                                    | Resultado esperado                                                                                                                                     | OK? | Observações |
| --- | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | --- | ----------- |
| 1   | Abrir o `dist/index.html`                               | Página carrega; estado vazio visível; botão "Copiar resultado" desabilitado; console sem erros; Network sem requisições externas                       | S   |             |
| 2   | Adicionar T1 com conteúdo                               | Cartão criado; etiqueta `vaga_1`; foco vai para o conteúdo; "Vaga 1" aparece nas sugestões                                                             | S   |             |
| 3   | Adicionar T2                                            | Segundo cartão; etiqueta `a_seguir`; ordem T1, T2                                                                                                      | S   |             |
| 4   | Adicionar T3                                            | Etiqueta `acao_reacao`; conteúdo com duas linhas preservado                                                                                            | S   |             |
| 5   | Adicionar T4                                            | Etiqueta `s_1_passo`; conteúdo aparece como texto; nenhum alerta é executado                                                                           | S   |             |
| 6   | Adicionar T5                                            | Etiqueta `posvenda`; conteúdo pode exibir espaços nas bordas no editor                                                                                 | S   |             |
| 7   | Tentar adicionar I1, I2 e I3                            | Nenhum cartão é criado; mensagem de título inválido; aplicação continua estável                                                                        | S   |             |
| 8   | Adicionar T6 (título duplicado)                         | Permitido; dois cartões com etiqueta `vaga_1`                                                                                                          | S   |             |
| 9   | Editar o título de T2 para `A seguir 2`                 | Etiqueta muda para `a_seguir_2`; a alteração é aceita                                                                                                  | S   |             |
| 10  | Editar o título de T3 para `___` e sair do campo        | Mensagem de título inválido; ao sair, o último título válido é restaurado; etiqueta volta a `acao_reacao`                                              | S   |             |
| 11  | Recolher T1 e expandir novamente                        | Conteúdo some/aparece; estado visual do cartão muda; dados permanecem na memória                                                                       | S   |             |
| 12  | Remover T6 pela confirmação nativa                      | Cancelar mantém; confirmar remove; T1 e T2 continuam                                                                                                   | S   |             |
| 13  | Clicar em "Copiar resultado"                            | Feedback "Copiado!" (ou erro claro se o clipboard estiver bloqueado); colar em um editor de texto simples                                              | S   |             |
| 14  | Conferir a saída colada                                 | Blocos na ordem visual; T1–T5 presentes; exatamente uma linha em branco entre blocos; sem newline final; `<script>` literal; T5 sem espaços nas bordas | S   |             |
| 15  | Adicionar uma sessão com conteúdo só de espaços/quebras | A sessão aparece na tela, mas não entra na saída copiada                                                                                               | S   |             |
| 16  | Recolher T1 e copiar de novo                            | T1 continua na saída                                                                                                                                   | S   |             |
| 17  | Remover todas as sessões                                | Estado vazio volta; "Copiar resultado" desabilitado                                                                                                    | S   |             |
| 18  | Recarregar a página                                     | Estado vazio (limitação esperada do M1); não é falha deste marco                                                                                       | S   |             |
| 19  | Segurança: conferir T4 e o console                      | Nenhum alerta; nenhuma requisição de rede; nenhum erro de CSP no console                                                                               | S   |             |
| 20  | Teclado: percorrer controles com Tab/Shift+Tab          | Foco visível; botões acionáveis com Enter/Espaço; campos acessíveis; sem armadilha de foco                                                             | S   |             |
| 21  | Visual: conferir em 1280×800 e 1920×1080                | Layout estável; cartões legíveis; etiqueta e botões visíveis; contraste adequado; sem rolagem horizontal                                               | S   |             |

## 6. Saída esperada (T1–T5, antes de remover T6)

```text
<vaga_1>
Descrição da vaga 1...
</vaga_1>

<a_seguir_2>
Conteúdo da próxima sessão...
</a_seguir_2>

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

- O título de T2 é alterado para `A seguir 2` no passo 9; a saída acima usa a ordem final após essa edição.
- T5 é aparado nas extremidades na saída.
- T6 é removido antes da conferência final; se ainda estiver presente, deve aparecer um segundo bloco `<vaga_1>`.

## 7. Checklist de segurança

- [x] Nenhuma requisição de rede (Network sem chamadas externas).
- [x] `<script>alert('x')</script>` não executa.
- [x] Nenhum `innerHTML` visível no comportamento (conteúdo sempre como texto).
- [x] Console sem erros de CSP.
- [x] Nenhum dado sai do navegador.
- [x] Clipboard só copia após ação explícita.

## 8. Checklist visual/acessibilidade

- [x] Estado vazio claro.
- [x] Etiqueta da tag legível e consistente.
- [x] Botão copiar desabilitado sem conteúdo.
- [x] Feedback de cópia visível e temporário.
- [x] Mensagem de título inválido clara.
- [x] Foco visível e ordem de tabulação coerente.
- [x] Contraste adequado no tema claro.
- [x] Layout estável nas duas resoluções.

## 9. Resultado

- [x] Aprovado
- [ ] Aprovado com ajustes (listar)
- [ ] Reprovado (listar)

**Validado por:** Erick
**Data:** 06/12/2026
**Observações:**
