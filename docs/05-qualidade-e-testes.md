# 05 — Qualidade, testes e segurança: promptador-html

- **Versão:** 1.4
- **Data:** 2026-12-29
- **Status:** em revisão
- **Referências:** `docs/01-especificacao.md` v1.6, `docs/02-interfaces.md` v2.0, `docs/03-arquitetura.md` v1.4, `docs/04-tecnologias.md` v1.3

## 1. Princípios

- Ajustar os gates ao porte **Pequeno**: rápidos, automatizáveis e sem cerimônia desnecessária.
- **CI é a fonte de verdade.** Hooks locais são conveniência; podem ser contornados, o CI não.
- Nenhum gate pode ser desativado, enfraquecido ou ignorado para "fazer passar". Se um gate falhar, corrige-se a causa ou se para e pede decisão.
- Testes automatizados cobrem o domínio, a persistência, o build, a segurança estática e os artefatos do PWA; a UI e o PWA instalado são validados por verificação visual com Chrome DevTools e pelo roteiro humano consolidado em `docs/testes/regressao.md`.
- Segurança por padrão: sem rede externa, sem terceiros, sem `innerHTML` com dados do usuário e com CSP restritiva no artefato publicado; exceções estáticas são estreitas, explícitas e justificadas.

## 2. Quality gates globais

| Gate | Ferramenta / comando | Onde roda | Obrigatório |
| --- | --- | --- | --- |
| Lint de JavaScript | ESLint — `npm run lint` | local, pre-commit, CI | Sim |
| Formatação | Prettier — `npm run format:check` | local, pre-commit, CI | Sim |
| Testes automatizados | `node:test` — `npm test` | local, pre-commit, CI | Sim |
| Build dos artefatos (HTMLs + PWA) | `npm run build` | local, CI | Sim |
| Verificação integrada | `npm run ci` (lint + format + testes + build) | local, pre-commit, CI | Sim |
| Dependências vulneráveis | `npm audit --audit-level=high` | CI | Sim |
| Segredos | gitleaks (GitHub Action) | CI | Sim |
| Atualização de dependências | Dependabot (npm e GitHub Actions) | GitHub | Recomendado |
| Publicação | GitHub Actions → GitHub Pages, após os gates | `main` | Sim |
| Verificação visual | Chrome DevTools MCP (captura, console, rede/offline, viewport, Lighthouse) | execução de etapas com interface | Sim (fora do CI) |
| Checagem de tipos estática | — | — | **Não nesta versão** (ver §3) |
| Testes de UI/E2E automatizados | — | — | **Não nesta versão** (ver §3) |
| Cobertura mínima obrigatória | — | — | **Não**; relatório opcional (ver §3) |

**Gate rápido (cada commit):** `npm run lint && npm run format:check && npm test`.

**Gate completo (antes de declarar a etapa pronta):** `npm run ci` localmente; no CI, o job **Qualidade** (`ci.yml`) executa `npm run ci` + `npm audit --audit-level=high` + gitleaks e é o check obrigatório do PR (fluxo de PR ativo).

Comandos no `package.json`:

```json
{
  "scripts": {
    "lint": "eslint .",
    "format": "prettier --write .",
    "format:check": "prettier --check .",
    "test": "node --test",
    "test:coverage": "node --test --experimental-test-coverage",
    "build": "node scripts/build.mjs",
    "ci": "npm run lint && npm run format:check && npm test && npm run build",
    "hooks:install": "node scripts/install-hooks.mjs"
  }
}
```

- `npm run ci` é o gate local completo de código (sem auditoria de rede e sem gitleaks, que exigem rede/ferramenta externa e rodam no CI).
- `dist/` é gerado; não é commitado. O CI publica o artefato completo (HTMLs, manifest, `sw.js` e ícones).
- `.prettierignore` cobre `dist/`, `node_modules/`, `package-lock.json` e `.agents/`; o ESLint ignora `dist/` e `node_modules/`.

## 3. O que fica conscientemente fora dos gates

| Item | Por que fica fora | Risco assumido / mitigação |
| --- | --- | --- |
| Checagem de tipos com TypeScript/`tsc` | O projeto é JavaScript vanilla pequeno; o ADR-004 optou por JSDoc e testes. Adicionar `tsc` criaria uma etapa e uma dependência de desenvolvimento sem necessidade comprovada. | Erros de tipo podem escapar; mitigados por testes de domínio, JSDoc e revisão independente quando solicitada. Reavaliar se o código crescer. |
| Testes de UI/E2E (Playwright etc.) | Exigem navegador, dependência pesada e manutenção; o fluxo é pequeno e coberto por roteiro humano. | Regressões visuais/interação podem escapar; mitigadas por roteiro detalhado. |
| Cobertura mínima numérica | Uma métrica isolada não garante qualidade; o custo de configurar e manter `c8`/threshold não se justifica. | Funções críticas têm casos tabelados obrigatórios (§5); `npm run test:coverage` fica disponível para inspeção. |
| Benchmark de performance | O critério é qualitativo (< 1 s e 50 sessões); verificação manual no roteiro de regressão. | Regressão extrema seria percebida no roteiro. |
| Threat model formal | A superfície é uma página estática sem backend, sem rede e sem autenticação; um checklist dirigido é proporcional. | Ameaças principais cobertas em §6. |
| Prompt dedicado de auditoria de segurança | Reservado a projetos grandes pela política do projeto; este é Pequeno. | Checklist de segurança no roteiro + revisão independente quando solicitada. |
| Instalação PWA real em dispositivo | Depende do navegador/conta/dispositivo e do prompt nativo de instalação; não é reproduzível em Node. | Manifest, service worker, cache offline e botão são verificados com Chrome DevTools/Lighthouse; instalação e uso offline real ficam no roteiro humano. |

## 4. Estratégia de testes (política do projeto)

1. **Testes de desenvolvimento (agente):** a cada etapa, o agente escreve/atualiza testes automatizados, executa os gates e corrige antes de entregar. TDD é usado quando fizer sentido (domínio, persistência e PWA). Em etapas com interface, faz verificação visual com Chrome DevTools e compara com `docs/design/telas/`, usando modelo com capacidade de ver imagens.
2. **Testes humanos (padrão):** o roteiro manual consolidado fica em `docs/testes/regressao.md`; em marco ou entrega com interface, o agente confere e atualiza o roteiro, lista as mudanças e aguarda o "aprovado" do usuário. A aprovação é registrada na tabela de validações do `PROGRESS.md`.
3. **Verificação final pelo modelo (opcional e NÃO recomendada):** só se o usuário pedir explicitamente. Nesse caso, avisar uma vez que o modelo valida o próprio trabalho e perde falhas de uso real; registrar no `PROGRESS.md` "verificação final feita pelo modelo (não recomendada)". **Não será adotada por iniciativa do agente.**
4. **Prompts de revisão independente:** quando solicitados pelo usuário, rodam em contexto limpo e listam achados por prioridade. **Não corrigem nada sem aprovação do usuário.** O prompt fica em `docs/prompts/revisao.md`. Não há prompt dedicado de auditoria de segurança nesta versão (porte Pequeno).

## 5. Testes automatizados

### 5.1 Estrutura

```text
tests/
├── domain.test.js        # slugify, buildOutput, uniqueTitles, reorderById, computeDropIndex, tema
├── persistence.test.js   # load/save, validação, corrupção, quota
├── build.test.js         # artefatos dist, CSP, inlining, determinismo
├── security.test.js      # varredura estática de sinks/redes no código
├── pwa.test.js           # manifest, service worker, cache e ícones PWA
└── helpers/
    └── fake-storage.js   # storage em memória, inclusive com falhas
```

- Testes em CommonJS (`require`) para os módulos UMD-lite; `scripts/build.mjs` é importado dinamicamente como ESM.
- `node --test` descobre `tests/**/*.test.js`.
- Nenhum teste depende de rede externa, navegador ou `localStorage` real.

### 5.2 `slugify` — casos obrigatórios

| Entrada                   | Saída esperada      |
| ------------------------- | ------------------- |
| `Vaga 1`                  | `vaga_1`            |
| `A seguir`                | `a_seguir`          |
| `Ação & Reação`           | `acao_reacao`       |
| `1º Passo`                | `s_1_passo`         |
| `Pós-venda`               | `pos_venda`         |
| `A-B`                     | `a_b`               |
| `  Múltiplos   espaços  ` | `multiplos_espacos` |
| `A__B`                    | `a_b`               |
| `123`                     | `s_123`             |
| `s_1`                     | `s_1`               |
| `Añejo`                   | `anejo`             |
| `A - B`                   | `a_b`               |
| `A/B`                     | `ab`                |
| `A.B`                     | `ab`                |
| `A:B`                     | `ab`                |
| `Café`                    | `cafe`              |
| `Açúcar`                  | `acucar`            |
| `!!!`                     | `` (vazio)          |
| `""` / `"   "`            | `` (vazio)          |
| `"_vaga_"`                | `vaga`              |
| `"___"`                   | `` (vazio)          |

Regras cobertas: NFD/acentos, minúsculas, hífen `-` → `_`, remoção de não-ASCII/demais pontuações, espaços → `_`, colapso de `_`, remoção de `_` nas extremidades, `s_` para dígito inicial e rejeição de slug vazio.

### 5.3 `buildOutput` — casos obrigatórios

| Cenário | Resultado esperado |
| --- | --- |
| Nenhuma sessão | `""` |
| Uma sessão com conteúdo | bloco `<tag>`, conteúdo e `</tag>` |
| Duas ou mais sessões | blocos na ordem, separados por exatamente uma linha em branco |
| Sessão com conteúdo vazio/só espaços | omitida |
| Sessão com título de slug vazio | omitida (defensivo) |
| Conteúdo com espaços/quebras nas extremidades | aparado nas extremidades, quebras internas preservadas |
| Conteúdo com `<script>alert(1)</script>` | copiado literalmente, sem escaping |
| Títulos repetidos | tags repetidas, ambas presentes |
| Sessão colapsada | incluída normalmente |
| Conteúdo com linhas em branco internas | preservadas |
| Saída final | sem newline no fim |

### 5.4 `uniqueTitles`, reordenação e tema

- `uniqueTitles`: ordem de primeira aparição; remove duplicatas sem diferenciar maiúsculas/minúsculas; mantém a grafia da primeira ocorrência; ignora títulos vazios.
- `reorderById`: mover para o início, meio e fim; índice igual ao atual; id inexistente; índice fora do intervalo (clamp); array vazio; **não muta** o array original.
- `computeDropIndex`: calcula antes/depois do alvo para cima e para baixo; retorna `-1` para destino inválido ou igual à origem.
- `resolveTheme`: escolha explícita tem prioridade; fallback para `prefers-color-scheme`.
- `isValidTitle`: aceita apenas títulos com slug não vazio.

### 5.5 Persistência

- `loadState(storage)`:
  - chave ausente → estado padrão (`version: 1`, `theme: null`, `sessions: []`), sem aviso;
  - JSON válido → estado carregado;
  - `getItem` lançando `SecurityError` → estado padrão + aviso;
  - JSON inválido, `version` desconhecida ou topo inválido → estado padrão + aviso;
  - sessão com campo ausente/tipo errado → descartada; válidas preservadas + aviso;
  - `theme` inválido → `null`; `collapsed` não booleano → `false` (normalização sem aviso);
  - título com slug vazio → sessão descartada.
- `saveState(storage, state)`:
  - grava a chave `promptador-html:state:v1` com JSON versionado e sem a tag derivada;
  - `QuotaExceededError` e `SecurityError` → retorno de falha sem lançar exceção; o app avisa e mantém o estado em memória;
  - a próxima alteração tenta gravar novamente.
- Testes usam `tests/helpers/fake-storage.js`; nenhum acesso ao `localStorage` real.

### 5.6 Build, CSP e artefatos PWA

`build.test.js` gera os artefatos em diretório temporário e verifica:

- `dist/index.html` e `dist/promptador.html` existem; compartilham o mesmo CSS e os mesmos três módulos JS inlinados (ordem `domain` → `persistence` → `app`) e diferem apenas nas referências PWA do `<head>` (ADR-007);
- `index.html` da distribuição referencia `manifest.webmanifest`, favicon/ícones locais e registra o service worker; `promptador.html` não tem referências PWA externas;
- não há `<script src=`, `<link rel="stylesheet" href=` nem URLs externas no artefato, exceto o link "GitHub" aprovado em `index.html` (`rel="noopener noreferrer"`, `target="_blank"`);
- a meta CSP está presente e **não** contém `unsafe-inline` nem `unsafe-eval`;
- os hashes SHA-256 de `script-src` e `style-src` conferem com o conteúdo inline; a CSP inclui `manifest-src 'self'`, `worker-src 'self'`, `img-src 'self' data:` e `connect-src 'none'`;
- não há sequência `</script>` ou `</style>` indevida dentro dos blocos inline;
- existem `dist/manifest.webmanifest`, `dist/sw.js` e os ícones em `dist/icons/`; o manifest é JSON válido com `name`, `short_name`, `lang`, `start_url`, `scope`, `display: standalone`, cores e ícones 192/512 `any`, `maskable` e `monochrome`;
- `dist/sw.js` tem a versão de cache injetada, não contém URLs externas e referencia os recursos locais do app shell;
- o build é determinístico (mesma entrada → mesma saída, inclusive versão de cache e arquivos laterais); mudar um conteúdo do app muda a versão do cache.

`pwa.test.js` cobre especificamente:

- manifest: campos obrigatórios, ícones existentes nos tamanhos declarados (PNG com dimensões corretas), `start_url`/`scope` relativos e sem URL externa;
- service worker: estratégia cache-first, pré-cache do app shell, limpeza de caches antigos no `activate`, constantes de versão/cache e ausência de URLs externas ou de `fetch` fora do escopo local;
- build: `sw.js` gerado com versão determinística e cópia fiel dos ícones aprovados;
- estáticos de interface: presença do botão "Instalar app" oculto por padrão, do link "GitHub" com `rel="noopener noreferrer"` e da marca SVG inline; o comportamento dinâmico de exibição/instalação e o registro do service worker são verificados visualmente e no roteiro.

### 5.7 Varredura estática de segurança

`security.test.js` lê `index.html`, `styles.css`, `src/*.js`, `manifest.webmanifest` e `src/sw.js` e falha se encontrar:

- `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`;
- `eval(`, `new Function`;
- `fetch(`, `XMLHttpRequest`, `WebSocket`, `sendBeacon`;
- `http://` ou `https://`;
- atributos de evento inline (`onclick=`, `onload=` etc.) no HTML;
- atributos `style=` inline no HTML;
- `@import` ou `url(http...)` no CSS.

**Exceções aprovadas neste ciclo (estreitas e justificadas):**

- **RF-18 — URL externa:** somente a string exata `https://github.com/erickmacena1/promptador-html` é permitida, apenas em `index.html` (e no HTML de desenvolvimento), dentro de um `<a>` com rótulo "GitHub", `target="_blank"` e `rel="noopener noreferrer"`; qualquer outra URL `http(s)://` em qualquer fonte (incluindo `manifest.webmanifest`, `src/sw.js` e CSS) continua proibida. O teste deve garantir que a exceção não seja usada para ampliar a regra (por exemplo, só esse valor e um único uso).
- **RF-19 — `fetch` do service worker:** `fetch(` é permitido somente em `src/sw.js`, para pré-cache e resposta cache-first de recursos locais da mesma origem; qualquer `fetch` em `index.html`, `styles.css`, `manifest.webmanifest` ou nos demais `src/*.js` continua proibido. O teste estático deve verificar que o `sw.js` não contém URLs absolutas/externas nem recursos de outras origens.
- **`manifest-src`, `worker-src` e `img-src 'self'` na CSP** são adicionados por necessidade do PWA, sem `unsafe-inline`/`unsafe-eval`.

É uma proteção contra regressões acidentais, não uma prova de segurança; a revisão e o roteiro humano complementam. As exceções devem permanecer explícitas no teste e justificadas no ciclo.

### 5.8 Mudanças em testes existentes neste ciclo (aprovadas com a Fase 5)

- `tests/domain.test.js`: a expectativa de `Pós-venda` muda de `posvenda` para `pos_venda` e entram casos de hífen (`A-B` → `a_b`, `A - B` → `a_b`) — requisito RF-08 alterado e aprovado.
- `tests/build.test.js`: sai a exigência de HTMLs byte a byte idênticos (ADR-007) e a proibição total de `http(s)://`/`<link href=`; entram a verificação dos artefatos PWA, a CSP ampliada, o link "GitHub" aprovado, a nova marcação/estrutura de interface (marca, menu, botão "Instalar app", rótulo "Alternar para tema escuro/claro") e a determinação da versão de cache (RF-17 a RF-20; ADR-007).
- `tests/security.test.js`: passam a escanear `manifest.webmanifest` e `src/sw.js` e ganham as duas exceções estreitas acima (RF-18 e `fetch` local do service worker) — requisitos RF-18/RF-19 novos.
- `tests/persistence.test.js` não muda (formato v1 preservado).
- Nenhum teste é removido, desativado ou enfraquecido fora dessas mudanças justificadas; os demais casos existentes permanecem.

## 6. Segurança

### 6.1 Superfície e ameaças principais

| Ameaça | Vetor | Mitigação |
| --- | --- | --- |
| XSS | Conteúdo/título malicioso renderizado como HTML | `textContent`/`value` sempre; proibição de `innerHTML`; teste estático; CSP com hash |
| Exfiltração de dados | Requisição de rede acidental ou dependência maliciosa | Sem rede, sem CDNs/webfonts, CSP `connect-src 'none'`, zero deps de runtime, teste estático |
| Vazamento local | `localStorage` legível por scripts da mesma origem | Sem scripts de terceiros; dados não saem do navegador; usuário ciente de que o armazenamento é local e não criptografado |
| Supply chain | Dependência de desenvolvimento comprometida | `package-lock.json`, `npm ci`, `npm audit`, Dependabot, revisão de novas deps |
| Segredo no repositório | Commit acidental | Sem segredos no projeto; `.gitignore`; gitleaks no CI |
| Clipboard | Permissão negada ou API ausente | Fallback `textarea`/`execCommand`; feedback de erro; cópia só por gesto do usuário |
| Perda/corrupção de dados | JSON inválido, quota, limpeza do navegador | Validação, estado vazio com aviso, falha de quota não bloqueante; documentar que não há exportação |
| Service worker/cache malicioso ou obsoleto | Cache envenenado ou versão antiga servindo recursos errados | Service worker e cache restritos à mesma origem; pré-cache só de recursos locais; cache versionado por build e limpeza no `activate`; nenhum dado do usuário no cache; teste estático e de build |
| Link externo | Atribuição "GitHub" em nova aba | URL única aprovada, estática, com `rel="noopener noreferrer"`; exceção estreita no teste de segurança |
| Instalação PWA | Prompt nativo disponível apenas em contexto seguro e quando o navegador permite | Botão oculto quando instalado ou sem suporte; sem coleta de dados; manifesto e ícones locais |

Não há backend, autenticação, banco, upload, cookies, telemetria ou integrações externas. O risco residual concentra-se em XSS, engenharia social e perda local de dados.

### 6.2 CSP do artefato

O build injeta no `<head>` de `dist/index.html` e `dist/promptador.html`:

```text
default-src 'none';
script-src 'sha256-<hash-do-JS>';
style-src 'sha256-<hash-do-CSS>';
img-src 'self' data:;
font-src 'none';
connect-src 'none';
manifest-src 'self';
worker-src 'self';
media-src 'none';
object-src 'none';
frame-src 'none';
base-uri 'none';
form-action 'none'
```

- Hashes SHA-256 calculados pelo build para o conteúdo exato do único `<script>` e do único `<style>`; sem `'unsafe-inline'` nem `'unsafe-eval'`.
- `manifest-src 'self'` e `worker-src 'self'` liberam somente o manifest e o service worker locais; `img-src 'self' data:` cobre favicon/ícones locais e dados embutidos; `connect-src 'none'` continua bloqueando requisições de rede da página.
- Sem atributos de evento inline (`onclick`) e sem `style=""` inline, para não exigir exceções.
- `frame-ancestors` não é suportado em meta CSP; não é usado. O Pages não permite cabeçalhos customizados; o risco de framing é aceito e documentado.
- O `index.html` de desenvolvimento usa scripts externos e não recebe essa CSP; o artefato de distribuição é o `dist/`.

### 6.3 Renderização e conteúdo do usuário

- Títulos e conteúdos são exibidos via `textContent` e `value`; nunca interpretados como HTML.
- A saída copiada é texto literal (RF-11); não é injetada na página.
- O teste manual inclui `<script>alert(1)</script>` e `<img src=x onerror=alert(1)>` no título/conteúdo: devem aparecer como texto e não executar.
- Nenhum link, `href`, `src` ou `iframe` é criado a partir de dados do usuário; o único link externo é o "GitHub" estático aprovado (RF-18).
- O service worker não recebe conteúdo do usuário e não interpola dados em respostas; o cache contém somente os arquivos estáticos do app.

### 6.4 Dados locais

- Chave única `promptador-html:state:v1`; JSON legível no DevTools.
- Sem criptografia; o usuário deve saber que o conteúdo fica no navegador e pode ser perdido ao limpar dados.
- `file://` e Pages são origens diferentes: os dados não migram automaticamente.
- Sem exportação/importação nesta versão; documentado no README.
- A versão instalada do PWA compartilha a origem do Pages e, portanto, o mesmo `localStorage`; o service worker não lê nem grava o estado do usuário.

### 6.5 Clipboard

- Cópia apenas por ação explícita do usuário.
- Tentativa com `navigator.clipboard.writeText`; fallback com `textarea` temporário e `document.execCommand('copy')`.
- Sucesso → "Copiado!" por ~2 s; falha → mensagem de erro não bloqueante.
- Testar em `file://` e no Pages (HTTPS), nos navegadores-alvo.

### 6.6 Cadeia de suprimentos e segredos

- Zero dependências de runtime; devDependencies restritas a ESLint e Prettier.
- `package-lock.json` commitado; CI usa `npm ci`.
- `npm audit --audit-level=high` no CI; Dependabot semanal para npm e Actions.
- gitleaks no CI com histórico completo (`fetch-depth: 0`); GitHub secret scanning/push protection recomendados no repositório público.
- `.env` não é necessário; `.gitignore` cobre `.env*`, `node_modules/` e `dist/`.

### 6.7 Checklist de segurança

- [ ] Nenhuma requisição de rede externa no DevTools; somente o documento, recursos locais/inline, manifest, service worker, ícones e o cache local do PWA na mesma origem.
- [ ] CSP presente no `dist/`, sem violações no console; sem `unsafe-inline`/`unsafe-eval`.
- [ ] `<script>` e `<img onerror>` de teste não executam.
- [ ] `localStorage` contém apenas a chave e o JSON esperados; nenhum segredo.
- [ ] Corrupção do `localStorage` gera estado vazio + aviso.
- [ ] Cópia funciona e o fallback/erro é exibido quando bloqueado.
- [ ] Link "GitHub" tem a URL aprovada, abre em nova aba com `rel="noopener noreferrer"` e não existe rodapé.
- [ ] Service worker só é registrado em contexto seguro; em `file://` não há erro não tratado.
- [ ] Botão "Instalar app" aparece só quando instalável e some quando instalado/sem suporte.
- [ ] Versão instalada funciona offline e atualiza na próxima abertura/recarga após nova publicação.
- [ ] `npm audit` e gitleaks verdes no CI.
- [ ] Pages em HTTPS, sem conteúdo misto.
- [ ] Nenhuma dependência nova sem aprovação.

## 7. CI, pre-commit e publicação

### 7.1 CI (GitHub Actions)

Fluxo:

```text
push/PR → quality (lint, format, test, build, audit, gitleaks)
                     │
                     └─ artifact dist/ ──► deploy (somente main) → GitHub Pages
```

- `quality`: Node 22, `npm ci`, `npm run ci`, `npm audit --audit-level=high`, gitleaks. Upload de `dist/` como artifact (inclui `index.html`, `promptador.html`, `manifest.webmanifest`, `sw.js` e `icons/`). O check obrigatório do PR é o job **Qualidade**.
- `deploy`: `needs: quality`, somente em push para `main`; permissões `pages: write` e `id-token: write`; ambiente `github-pages`; concorrência `pages` sem cancelar em andamento; ações oficiais de Pages; publica todo o `dist/`.
- Nenhum segredo extra: `GITHUB_TOKEN`.
- O Pages está configurado em **Settings → Pages → Source: GitHub Actions**.
- Fluxo de PR ativo: proteção da `main` e da `ciclo-NN` com o check obrigatório **Qualidade** e `.github/CODEOWNERS`; configuração pendente no GitHub, registrada no `PROGRESS.md` (Fase 7).

### 7.2 Pre-commit

- Hook nativo em `.githooks/pre-commit`, instalado por `npm run hooks:install` (configura `core.hooksPath`).
- Executa `npm run ci` (lint, formatação, testes e build; os testes incluem build e segurança).
- Não roda `npm audit`/gitleaks (rede/ferramenta externa); o CI cobre.
- Pode ser contornado com `--no-verify`; agentes não devem fazer isso. O CI é a barreira final.
- O README instrui a instalar os hooks após clonar.

### 7.3 Dependabot

- `.github/dependabot.yml`: npm (semanal) e GitHub Actions (semanal).
- PRs do Dependabot passam pelos mesmos gates; atualizações só são aceitas com CI verde e revisão.

## 8. Teste humano e regressão

- O roteiro manual consolidado fica em `docs/testes/regressao.md` e cobre os fluxos críticos, dados de teste, resultados esperados e checklists visual e de segurança no estado final.
- O roteiro é atualizado quando o comportamento muda e não registra resultados de execuções.
- Critérios mínimos de validação:
  - fluxos J-01 a J-06 da especificação executados (incluindo PWA instalado e offline);
  - build `dist/` aberto por `file://` (via `promptador.html`/`index.html` conforme aplicável) e pelo Pages em HTTPS;
  - Chrome/Edge e Firefox recentes (Safari best-effort);
  - viewport de 320 px sem scroll horizontal, com menu "Mais opções", setas no mobile e handle no desktop;
  - nova identidade visual e marca aplicadas conforme `docs/02-interfaces.md` e capturas de `docs/design/telas/`;
  - remoção por pressão contínua no ponteiro e confirmação nativa por teclado/tecnologia assistiva;
  - 50 sessões sem degradação perceptível; carregamento < 1 s;
  - nenhuma requisição de rede externa; service worker/cache local e funcionamento offline na versão instalada;
  - aprovação explícita do usuário registrada na tabela de validações do `PROGRESS.md`.

## 9. Definição de pronto (global)

Uma etapa só é considerada concluída quando:

- [ ] Os requisitos da etapa estão implementados e nenhum comportamento fora do escopo foi alterado.
- [ ] Testes automatizados novos/atualizados cobrem o comportamento; todos passam.
- [ ] `npm run ci` passa (lint, formatação, testes, build).
- [ ] Nenhum gate foi desativado/enfraquecido; nenhuma dependência nova sem aprovação.
- [ ] Nenhum segredo ou dado sensível foi adicionado.
- [ ] `PROGRESS.md` foi substituído (estado atual e ponteiros) e `docs/historico.md` recebeu a entrada da etapa.
- [ ] Em etapa com interface: verificação visual feita com Chrome DevTools e comparação com as capturas de `docs/design/telas/`.
- [ ] Em marco/entrega com interface: roteiro de marco/regressão conferido e "aprovado" registrado.

O relatório final da etapa deve ser curto: resumo, requisitos cobertos, gates, branch/commit e pendências; detalhes ficam no commit e no CI.

## 10. Riscos de qualidade e mitigação

| Risco | Probabilidade | Impacto | Mitigação |
| --- | --- | --- | --- |
| Regressão de UI não capturada por testes unitários | Média | Médio | Roteiro humano detalhado + revisão independente quando solicitada |
| Bug de drag-and-drop | Média | Médio | Testes da função pura + roteiro manual |
| Clipboard bloqueado em `file://` | Média | Baixo | Fallback + teste nas duas origens |
| CSP quebrar após mudança no build | Baixa | Alto | `build.test.js` recalcula e compara hashes |
| Corrupção/quota do `localStorage` | Baixa | Médio | Testes com storage falso + aviso na UI |
| Vulnerabilidade em devDependency | Baixa | Médio | `npm audit` + Dependabot |
| Segredo commitado | Baixa | Alto | gitleaks + `.gitignore` + repositório sem segredos |
| Ausência de checagem de tipos | Média | Baixo | JSDoc, testes e revisão |
| Pages indisponível no plano/repositório | Baixa | Médio | Pages configurado; uso local continua funcionando |
| Cache/service worker desatualizado ou corrompido | Média | Médio | Cache versionado por build, limpeza no `activate`, teste de build/PWA e roteiro de atualização/offline |
| CSP bloquear manifest, worker ou ícones | Baixa | Alto | `build.test.js` verifica diretivas e artefatos; verificação visual/console no Pages |
| Exceção de segurança ampla demais | Baixa | Alto | Exceções limitadas à URL exata do GitHub e ao `fetch` local do `sw.js`, com testes de escopo |
| Regressão visual do redesign | Média | Média | Capturas de referência, verificação visual e roteiro de regressão |
