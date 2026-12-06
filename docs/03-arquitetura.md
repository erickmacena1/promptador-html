# 03 — Arquitetura: promptador-html

- **Versão:** 1.1 (aprovada)
- **Data:** 2026-12-06
- **Status:** aprovada (Fase 3; ajuste de slug aprovado na Fase 5)
- **Referências:** `docs/01-especificacao.md` v1.0; `docs/02-interfaces.md` v1.0

## 1. Visão geral

Aplicação web estática de página única, executada localmente no navegador, sem backend, banco de dados ou integrações externas. Todo o estado vive em memória e é persistido no `localStorage`. O domínio (slug, geração da saída, validação) fica em funções puras, isoladas da UI, para permitir testes automatizados.

```text
                 ┌─────────────────────────────────────┐
                 │              UI (DOM)               │
                 │ cabeçalho · adição · cartões · toast │
                 └──────────────┬──────────────▲───────┘
                    ações/eventos │              │ render/atualização
                                  ▼              │
                 ┌───────────────────────────────┴─────┐
                 │          Store em memória           │
                 │  sessions[] · theme · estado de UI  │
                 └───────┬─────────────┬───────────────┘
                         │             │
         autosave (debounce)           │ funções puras
                         ▼             ▼
                 ┌──────────────┐  ┌──────────────────────┐
                 │ Persistência │  │ Domínio              │
                 │ localStorage │  │ slug · saída ·       │
                 │ JSON v1      │  │ validação · ordenação│
                 └──────────────┘  └──────────────────────┘
                         │
                         ├──► Adapter de clipboard
                         └──► Adapter de tema
```

## 2. Componentes

| Componente        | Responsabilidade                                                                                                              | Requisitos           |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| UI / renderização | Cabeçalho, barra de adição, cartões, estados vazios, feedback; atualizações pontuais sem re-render global durante a digitação | RF-01…RF-15, RNF-09  |
| Store             | Estado único em memória (`sessions`, `theme`); operações de adicionar, remover, reordenar, editar e colapsar                  | RF-01…RF-14          |
| Domínio           | Funções puras: `slugify`, `buildOutput`, `uniqueTitles`, validação, reordenação                                               | RF-08…RF-11, RNF-05  |
| Persistência      | Serializar/desserializar JSON versionado no `localStorage`, autosave com debounce, tolerância a corrupção e quota             | RF-12, RF-14, RNF-08 |
| Clipboard         | Copiar a saída com Clipboard API e fallback por `textarea`/`execCommand`; reportar sucesso/erro                               | RF-07, RF-15, RNF-01 |
| Tema              | Resolver tema inicial, aplicar variáveis CSS e persistir a escolha                                                            | RF-12, RF-13, RF-14  |
| Drag-and-drop     | Reordenar cartões pelo handle, com indicador de destino e persistência da ordem                                               | RF-05, RF-12         |
| Feedback          | Mensagens de cópia, título inválido, dados corrompidos e falha de persistência                                                | RF-15, RNF-08        |

Integrações externas: **nenhuma**. Recursos (CSS, JS, ícones) são locais; sem fontes, CDNs ou chamadas de rede.

## 3. Modelo de dados

Chave de persistência proposta: `promptador-html:state:v1`.

```json
{
  "version": 1,
  "theme": "light",
  "sessions": [
    {
      "id": "b0f1c2d3-...",
      "title": "Vaga 1",
      "content": "Descrição da vaga 1...",
      "collapsed": false
    }
  ]
}
```

- **Ordem:** a ordem do array `sessions` é a ordem visual e a ordem da saída.
- **`id`:** identificador estável por sessão (UUID via `crypto.randomUUID()`; fallback com timestamp + aleatório). Usado em drag-and-drop e atualizações de DOM.
- **`title`:** sempre um título válido (slug não vazio). Títulos inválidos durante a edição não são gravados no store nem persistidos.
- **`content`:** texto literal; pode conter qualquer caractere.
- **`collapsed`:** estado de colapso da sessão.
- **`theme`:** `"light"`, `"dark"` ou `null` (nunca escolhido → seguir o sistema).
- A tag **não é persistida**; é sempre derivada do título.

### Validação na leitura

- JSON inválido, `version` desconhecida ou estrutura superior inválida → iniciar vazio e mostrar aviso (RNF-08).
- Sessões individualmente inválidas (campos ausentes ou tipos errados) são descartadas; se alguma for descartada, mostrar o mesmo aviso.
- Valores fora do esperado são normalizados (`collapsed` para booleano, `theme` inválido para `null`).

## 4. Regras de domínio

### `slugify(title)`

1. Normalizar em NFD e remover marcas de acentuação.
2. Converter para minúsculas.
3. Manter apenas letras ASCII `a-z`, dígitos `0-9`, espaços e `_`; remover todo o resto (inclusive `º`, `&` e pontuação).
4. Aparar as extremidades, trocar espaços por `_`, colapsar `_` repetidos e remover `_` do início e do fim.
5. Se o resultado começar com dígito, prefixar `s_`.
6. Retornar string vazia se não sobrar nada (título inválido).

| Título          | Tag           |
| --------------- | ------------- |
| `Vaga 1`        | `vaga_1`      |
| `A seguir`      | `a_seguir`    |
| `Ação & Reação` | `acao_reacao` |
| `1º Passo`      | `s_1_passo`   |
| `Pós-venda`     | `posvenda`    |
| `_vaga_`        | `vaga`        |
| `___`           | — (inválido)  |

### `buildOutput(sessions)`

- Considerar apenas sessões com `slugify(title)` não vazio e `content.trim()` não vazio.
- Aparar o conteúdo nas extremidades, preservando quebras internas.
- Gerar um bloco por sessão:

```text
<tag>
conteúdo
</tag>
```

- Juntar os blocos com exatamente uma linha em branco (`\n\n`), sem newline final.
- Não escapar `<`, `>` nem `&`.

Exemplo com "Vaga 1" e "A seguir":

```text
<vaga_1>
Descrição da vaga 1...
</vaga_1>

<a_seguir>
Conteúdo da próxima sessão...
</a_seguir>
```

### `uniqueTitles(sessions)`

- Retorna títulos únicos, sem diferenciar maiúsculas/minúsculas, na ordem de primeira aparição, para alimentar o `datalist` de sugestões.

### Reordenação

- Função pura `reorderById(sessions, id, targetIndex)` retorna novo array; nunca muta o estado original.
- Índice de destino calculado pelo ponto de inserção do drag-and-drop.

## 5. Fluxos de dados

| Fluxo             | Sequência                                                                                                         |
| ----------------- | ----------------------------------------------------------------------------------------------------------------- |
| Inicialização     | Ler tema persistido (ou `prefers-color-scheme`) → carregar e validar estado → renderizar → ligar eventos          |
| Adicionar         | Validar título → criar sessão com `id` → anexar ao fim → autosave → renderizar cartão → focar conteúdo            |
| Editar título     | Atualizar prévia da tag → se válido, atualizar store e autosave; ao sair inválido, restaurar último título válido |
| Editar conteúdo   | Atualizar store → autosave com debounce; sem re-render global                                                     |
| Colapsar/expandir | Alternar `collapsed` → autosave → atualizar classe do cartão                                                      |
| Reordenar         | `dragstart` guarda o `id` → `dragover` calcula índice → `drop` chama `reorderById` → autosave → reordenar DOM     |
| Remover           | Confirmação → filtrar sessão → autosave → renderizar                                                              |
| Copiar            | `buildOutput` → Clipboard API ou fallback → feedback "Copiado!" ou erro                                           |
| Tema              | Alternar `theme` → aplicar atributo/variáveis → autosave                                                          |

Autosave com debounce curto (sugestão: 300 ms) para não gravar a cada tecla. O estado em memória permanece a fonte da verdade; falha de persistência não bloqueia a edição, apenas avisa.

## 6. Persistência e tolerância a falhas

- Gravação em JSON versionado no `localStorage`; sem criptografia (dados locais, sem rede).
- Falha de quota/`SecurityError`: capturar, manter o estado em memória e mostrar aviso não bloqueante; a próxima alteração tenta gravar novamente.
- Dados corrompidos: iniciar vazio com aviso; não sobrescrever até a primeira alteração válida.
- Múltiplas abas: não suportado no MVP; prevalece a última gravação. Fora de escopo.

## 7. Clipboard e tema

- **Clipboard:** tentar `navigator.clipboard.writeText` quando disponível; se falhar ou não existir, criar `textarea` temporário, selecionar e usar `document.execCommand('copy')`. Sempre remover o `textarea`. Mostrar sucesso ou erro.
- **Tema:** resolver `"light"`/`"dark"` persistido ou, se `null`, `prefers-color-scheme`; aplicar em `<html>` via atributo `data-theme`. Aplicar antes da primeira pintura para evitar flash. O toggle grava a escolha e prevalece sobre o sistema.

## 8. Drag-and-drop

- Usar a API nativa de HTML5 Drag and Drop, acionada por um handle dedicado (mouse).
- `dataTransfer` carrega o `id` da sessão; o `drop` calcula antes/depois do cartão alvo e chama a função pura de reordenação.
- Indicador visual de inserção e persistência imediata da ordem.
- Toque/mobile e alternativa por teclado ficam fora do MVP.

## 9. Dados sensíveis

- O conteúdo dos prompts pode ser sensível; ele permanece apenas no navegador do usuário.
- Sem telemetria, analytics, fontes externas, CDNs ou qualquer requisição de rede.
- Renderização sempre por `textContent`/`value`; nunca `innerHTML` com dados do usuário (RNF-05).
- Sem segredos no código ou no repositório; `.env` não é necessário.
- O `localStorage` é legível por scripts da mesma origem; com a página aberta como arquivo local e sem scripts de terceiros, a exposição é limitada. A Fase 5 pode avaliar uma CSP restritiva.

## 10. Testabilidade

Funções puras testáveis isoladamente:

- `slugify` (acentos, pontuação, dígito inicial, vazio).
- `buildOutput` (ordem, vazio, espaços, conteúdo literal, separador).
- `uniqueTitles` (duplicatas com caixas diferentes).
- `reorderById` (início, meio, fim, índices inválidos).
- Validação/serialização do estado (JSON válido, corrompido, campos inválidos).

A camada de persistência deve aceitar um storage injetável (objeto com `getItem`/`setItem`) para testes sem navegador. A UI é validada por testes de integração/smoke e roteiro manual nos marcos.

O empacotamento físico (arquivo único versus `index.html` + módulos) será decidido na Fase 4, considerando testabilidade e abertura via `file://`.

## 11. Decisões de arquitetura

- **A-01:** Estado único em memória; ordem = posição no array.
- **A-02:** Tag derivada do título, nunca persistida.
- **A-03:** Persistência JSON versionada no `localStorage`.
- **A-04:** Sem backend e sem integrações externas.
- **A-05:** Títulos inválidos em edição não são persistidos; restaura-se o último válido.
- **A-06:** Domínio em funções puras, com storage injetável para testes.
- **A-07:** Sem re-render global durante a digitação; atualizações pontuais de DOM.

## 12. Pendências

- **Fase 4:** empacotamento (arquivo único ou módulos), ferramenta de testes, lint/formatação e execução via `file://`.
- **Fase 5:** detalhes de CSP, tratamento de quota e matriz de testes.
