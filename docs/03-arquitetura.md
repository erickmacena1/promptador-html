# 03 — Arquitetura: promptador-html

- **Versão:** 1.4
- **Data:** 2026-12-29
- **Status:** aprovada
- **Referências:** `docs/01-especificacao.md` v1.6; `docs/02-interfaces.md` v2.0; `docs/design/estilo-base.md` v2.0; ADR-006 e ADR-007

## 1. Visão geral

Aplicação web estática de página única, executada localmente no navegador, sem backend, banco de dados ou integrações externas. Todo o estado vive em memória e é persistido no `localStorage`. O domínio (slug, geração da saída, validação) fica em funções puras, isoladas da UI, para permitir testes automatizados. O app é publicado no GitHub Pages como PWA nativa (manifest, service worker e cache local), sem dependências de runtime.

```text
                 ┌─────────────────────────────────────────────┐
                 │                UI (DOM)                     │
                 │ cabeçalho · menu · adição · cartões · toast │
                 │ instalar app · link GitHub estático · marca │
                 └──────────────┬──────────────▲───────────────┘
                    ações/eventos │              │ render/atualização
                                  ▼              │
                 ┌───────────────────────────────┴─────────────┐
                 │          Store em memória                   │
                 │  sessions[] · theme · estado de UI          │
                 └───────┬─────────────┬───────────────────────┘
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
                         ├──► Adapter de tema
                         └──► Adapter de instalação (PWA)

        Build (scripts/build.mjs)             Runtime PWA (Pages/HTTPS)
        ┌────────────────────────┐            ┌──────────────────────────┐
        │ dist/index.html (PWA)  │  publica   │ manifest.webmanifest     │
        │ dist/promptador.html   │ ─────────► │ sw.js (cache versionado) │
        │ manifest.webmanifest   │            │ Cache API (cache-first)  │
        │ sw.js · ícones         │            └──────────────────────────┘
        └────────────────────────┘
```

## 2. Componentes

| Componente | Responsabilidade | Requisitos |
| --- | --- | --- |
| UI / renderização | Cabeçalho (marca, GitHub, instalar, tema, copiar), menu "Mais opções" mobile, barra de adição, cartões, estado vazio, avisos; atualizações pontuais sem re-render global durante a digitação | RF-01…RF-20, RNF-03, RNF-09 |
| Store | Estado único em memória (`sessions`, `theme`); operações de adicionar, remover, reordenar, editar e colapsar | RF-01…RF-14 |
| Domínio | Funções puras: `slugify`, `buildOutput`, `uniqueTitles`, validação, cálculo de destino e reordenação | RF-08…RF-11, RNF-05 |
| Persistência | Serializar/desserializar JSON versionado no `localStorage`, autosave com debounce, tolerância a corrupção e quota | RF-12, RF-14, RNF-08 |
| Clipboard | Copiar a saída com Clipboard API e fallback por `textarea`/`execCommand`; reportar sucesso/erro | RF-07, RF-15, RNF-01 |
| Tema | Resolver tema inicial, aplicar variáveis CSS e persistir a escolha; rótulo dinâmico "Alternar para tema escuro/claro" | RF-12, RF-13, RF-14 |
| Reordenação | Arrastar cartões pelo handle (mouse) ou setas (mobile), com indicador de destino e persistência da ordem | RF-05, RF-12 |
| Remoção | Pressão contínua de 600 ms no ponteiro (com cancelamento) e confirmação nativa por teclado/tecnologia assistiva | RF-04, RF-12, RNF-09 |
| Feedback | Avisos de cópia, título inválido, dados corrompidos e falha de persistência | RF-15, RNF-08 |
| Atribuição GitHub | Link de texto estático "GitHub" no cabeçalho (desktop) ou no menu (mobile), sem rodapé, com `rel="noopener noreferrer"` | RF-18 |
| Instalação PWA | Captura do evento de instalação do navegador; botão "Instalar app" condicional (oculto quando instalado ou sem suporte); prompt nativo | RF-19, CS-07 |
| PWA / service worker | Manifest, registro do service worker em contexto seguro, pré-cache do app shell, estratégia cache-first, cache versionado e limpeza de caches antigos no `activate` | RF-19, RNF-01, CS-07 |
| Marca e ícones | SVG inline da marca no cabeçalho; favicon e ícones do manifest copiados dos arquivos aprovados de `docs/design/icones/` | RF-17 |
| Build | Gera os artefatos de distribuição (ADR-007), injeta cache versionado e CSP com hashes | RF-19, RNF-01, RNF-07 |

Integrações externas: **nenhuma**. Recursos (CSS, JS, ícones, manifest e service worker) são locais; sem fontes, CDNs ou chamadas de rede.

## 3. Modelo de dados

Chave de persistência: `promptador-html:state:v1` (sem migração; formato e validação preservados).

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
- **`id`:** identificador estável por sessão (UUID via `crypto.randomUUID()`; fallback com timestamp + aleatório).
- **`title`:** sempre um título válido (slug não vazio); títulos inválidos durante a edição não são gravados no store nem persistidos.
- **`content`:** texto literal; pode conter qualquer caractere.
- **`collapsed`:** estado de colapso da sessão.
- **`theme`:** `"light"`, `"dark"` ou `null` (nunca escolhido → seguir o sistema).
- A tag **não é persistida**; é sempre derivada do título.
- O service worker e o cache do app shell não armazenam dados do usuário; o `localStorage` da origem do Pages é compartilhado entre navegador e app instalado.

### Validação na leitura

- JSON inválido, `version` desconhecida ou estrutura superior inválida → iniciar vazio e mostrar aviso (RNF-08).
- Sessões individualmente inválidas (campos ausentes ou tipos errados) são descartadas; se alguma for descartada, mostrar o mesmo aviso.
- Valores fora do esperado são normalizados (`collapsed` para booleano, `theme` inválido para `null`).

## 4. Regras de domínio

### `slugify(title)`

1. Normalizar em NFD e remover marcas de acentuação.
2. Converter para minúsculas.
3. Manter apenas letras ASCII `a-z`, dígitos `0-9`, espaços, `_` e hífen `-`; remover todo o resto (inclusive `º`, `&` e demais pontuações).
4. Aparar as extremidades; converter espaços e hífen `-` em `_`; colapsar `_` repetidos e remover `_` do início e do fim.
5. Se o resultado começar com dígito, prefixar `s_`.
6. Retornar string vazia se não sobrar nada (título inválido).

| Título          | Tag           |
| --------------- | ------------- |
| `Vaga 1`        | `vaga_1`      |
| `A seguir`      | `a_seguir`    |
| `Ação & Reação` | `acao_reacao` |
| `1º Passo`      | `s_1_passo`   |
| `Pós-venda`     | `pos_venda`   |
| `A-B`           | `a_b`         |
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

- `computeDropIndex(cards, draggedId, clientY)` calcula o índice de destino antes/depois do cartão alvo, conforme a posição vertical do ponteiro.
- Função pura `reorderById(sessions, id, targetIndex)` retorna novo array; nunca muta o estado original.
- O `drop` usa o índice calculado por `computeDropIndex` e chama `reorderById`.

## 5. Fluxos de dados

| Fluxo | Sequência |
| --- | --- |
| Inicialização | Carregar e validar estado → resolver e aplicar tema → renderizar → ligar eventos → registrar service worker (somente em contexto seguro) |
| Adicionar | Validar título → criar sessão com `id` → anexar ao fim → autosave → renderizar cartão → focar conteúdo |
| Editar título/slug | Atualizar prévia da tag (hífen vira `_`) → se válido, atualizar store e autosave; ao sair inválido, restaurar último título válido |
| Editar conteúdo | Atualizar store → autosave com debounce; sem re-render global |
| Colapsar/expandir | Alternar `collapsed` → autosave → atualizar classe do cartão |
| Reordenar | `dragstart` guarda o `id` → `dragover` calcula índice → `drop` chama `reorderById` → persistir ordem → reordenar DOM; no mobile, setas chamam `reorderById` |
| Remover | Ponteiro: `pointerdown` inicia anel de 600 ms; completar → filtrar sessão → autosave → renderizar; cancelar → restaurar. Teclado/tecnologia assistiva: confirmação nativa → filtrar → autosave → renderizar |
| Copiar | `buildOutput` → Clipboard API ou fallback → feedback "Copiado!" ou erro |
| Tema | Alternar `theme` → aplicar atributo/variáveis → autosave → atualizar rótulo "Alternar para tema escuro/claro" |
| Menu mobile | Abrir/fechar "Mais opções" com foco gerenciado; tema, "Instalar app" e "GitHub" |
| Instalar app | Capturar evento de instalação → exibir botão → clique chama o prompt nativo → ocultar após instalação/modo standalone ou ausência de suporte |
| PWA | Build gera `sw.js` com cache versionado e lista de pré-cache → registro em contexto seguro → instalação pré-cacheia o app shell → `fetch` cache-first → `activate` remove caches antigos |

Autosave com debounce curto (300 ms) para não gravar a cada tecla. O estado em memória permanece a fonte da verdade; falha de persistência não bloqueia a edição, apenas avisa.

## 6. Persistência e tolerância a falhas

- Gravação em JSON versionado no `localStorage`; sem criptografia (dados locais, sem rede).
- Falha de quota/`SecurityError`: capturar, manter o estado em memória e mostrar aviso não bloqueante; a próxima alteração tenta gravar novamente.
- Dados corrompidos: iniciar vazio com aviso; não sobrescrever até a primeira alteração válida.
- Múltiplas abas: não suportado no MVP; prevalece a última gravação. Fora de escopo.
- Nenhuma migração de dados; o formato v1 permanece compatível.

## 7. Clipboard e tema

- **Clipboard:** tentar `navigator.clipboard.writeText` quando disponível; se falhar ou não existir, criar `textarea` temporário, selecionar e usar `document.execCommand('copy')`. Sempre remover o `textarea`. Mostrar sucesso ou erro.
- **Tema:** resolver `"light"`/`"dark"` persistido ou, se `null`, `prefers-color-scheme`; aplicar em `<html>` via atributo `data-theme` durante a inicialização, antes de renderizar os cartões. O toggle grava a escolha e prevalece sobre o sistema; no mobile, o controle fica no menu "Mais opções".

## 8. Reordenação e remoção

- **Reordenação:** API nativa de HTML5 Drag and Drop, acionada por um handle dedicado em `pointer: fine` (mouse). `dataTransfer` carrega o `id`; o `drop` calcula antes/depois do cartão alvo e chama a função pura de reordenação. Em `pointer: coarse`, botões de seta ↑/↓ substituem o handle. Arrastar por toque e reordenação por teclado no desktop ficam para o futuro.
- **Remoção:** no ponteiro, `pointerdown` inicia a contagem de 600 ms com anel de progresso; `pointerup`/movimento > 8 px/`scroll`/`pointercancel` antes do fim cancelam; completar remove sem diálogo e sem undo. Ativação por teclado ou tecnologia assistiva mantém a confirmação nativa. Nenhuma dessas rotinas grava dados sem passar pelo store e pelo autosave.

## 9. PWA, offline e atualização

- **Manifest:** `manifest.webmanifest` com `name`, `short_name`, `lang`, `start_url`, `scope`, `display: standalone`, cores (Papel/Tinta) e ícones 192/512 `any`, `maskable` e `monochrome`, referenciando os arquivos em `dist/icons/`.
- **Service worker:** `sw.js` gerado a partir de `src/sw.js` com versão de cache injetada pelo build (hash determinístico dos artefatos). Na instalação, pré-cacheia o app shell local (`index.html`, manifest e ícones); em `fetch`, responde do cache (cache-first) e usa a rede só como fallback para recursos locais; em `activate`, remove caches com versão antiga e assume o controle dos clientes.
- **Registro:** apenas em contexto seguro (`http:`/`https:` com suporte a `serviceWorker`); em `file://` ou sem suporte, ignorar sem erro e manter o app funcionando como arquivo local.
- **HTMLs de distribuição:** `dist/index.html` e `dist/promptador.html` compartilham o mesmo CSS e JS; apenas o primeiro tem as referências PWA no `<head>` (manifest, favicons/ícones e registro do service worker). O JS compartilhado só registra o service worker em contexto seguro HTTP/HTTPS, de modo que `promptador.html` aberto por `file://` não registra nada (ADR-007).
- **Atualização:** uma nova publicação gera novo hash de cache; o navegador baixa o novo `sw.js`, ativa e a próxima abertura/recarga usa a versão nova, sem aviso na interface.
- **Instalação:** manifest + service worker habilitam a instalação no Chrome Android/desktop; o botão "Instalar app" usa o evento de instalação quando disponível, fica oculto quando o app já está instalado (`display-mode: standalone`) ou sem suporte; o mecanismo do navegador continua disponível.
- **Falha de cache:** erros de `cache`/`fetch` são tratados sem quebrar o app; se o cache estiver indisponível, a requisição segue para a rede local (ou o app continua com o arquivo local em `file://`).

## 10. Dados sensíveis

- O conteúdo dos prompts pode ser sensível; ele permanece apenas no navegador do usuário.
- Sem telemetria, analytics, fontes externas, CDNs ou qualquer requisição de rede externa; o service worker só busca recursos locais da mesma origem e nunca envia dados do usuário.
- Renderização sempre por `textContent`/`value`; nunca `innerHTML` com dados do usuário (RNF-05).
- Sem segredos no código ou no repositório; `.env` não é necessário.
- O `localStorage` é legível por scripts da mesma origem; o artefato de distribuição recebe CSP restritiva com hashes SHA-256 gerada pelo build, com `manifest-src 'self'`, `worker-src 'self'` e `img-src 'self' data:` (ver `docs/05-qualidade-e-testes.md` §6.2).
- O link "GitHub" é estático, aponta para a URL aprovada (RF-18) e é a única URL externa permitida no código-fonte; o registro de segurança tem exceção estreita para ela.

## 11. Testabilidade

Funções puras testáveis isoladamente:

- `slugify` (acentos, hífen → `_`, pontuação, dígito inicial, vazio).
- `isValidTitle` (slug não vazio).
- `buildOutput` (ordem, vazio, espaços, conteúdo literal, separador).
- `uniqueTitles` (duplicatas com caixas diferentes).
- `computeDropIndex` e `reorderById` (início, meio, fim, índices inválidos).
- `resolveTheme` (preferência explícita e fallback do sistema).
- Validação/serialização do estado (JSON válido, corrompido, campos inválidos).

A camada de persistência aceita um storage injetável (objeto com `getItem`/`setItem`) para testes sem navegador. O build é testado em Node (artefatos, CSP, determinismo, manifest, service worker e ícones). A UI, a instalação/offline do PWA e a remoção por pressão contínua são validadas por verificação visual com Chrome DevTools e pelo roteiro humano consolidado em `docs/testes/regressao.md`.

## 12. Decisões de arquitetura

- **A-01:** Estado único em memória; ordem = posição no array.
- **A-02:** Tag derivada do título, nunca persistida.
- **A-03:** Persistência JSON versionada no `localStorage`.
- **A-04:** Sem backend e sem integrações externas.
- **A-05:** Títulos inválidos em edição não são persistidos; restaura-se o último válido.
- **A-06:** Domínio em funções puras, com storage injetável para testes.
- **A-07:** Sem re-render global durante a digitação; atualizações pontuais de DOM.
- **A-08:** PWA com manifest e service worker nativos (cache-first local), sem dependências (ADR-006).
- **A-09:** Artefatos de distribuição conforme ADR-007: `dist/index.html` com PWA, `dist/promptador.html` autocontido e arquivos laterais (manifest, `sw.js` e ícones).
- **A-10:** Remoção no ponteiro por pressão contínua (600 ms) com cancelamento; confirmação nativa preservada para teclado/tecnologia assistiva.
- **A-11:** Hífen `-` converte-se em `_` no slug; demais pontuações continuam removidas.
