# 04 — Tecnologias: promptador-html

- **Versão:** 1.3
- **Data:** 2026-12-29
- **Status:** aprovada
- **Referências:** `docs/01-especificacao.md` v1.6, `docs/02-interfaces.md` v2.0, `docs/03-arquitetura.md` v1.4, ADR-006 e ADR-007

## 1. Stack recomendada

| Área | Escolha |
| --- | --- |
| Linguagem | HTML5, CSS3 e JavaScript ES2022 (vanilla) |
| UI | DOM nativo + variáveis CSS; sem framework; identidade "folha de prova" de `docs/design/estilo-base.md` |
| Persistência | `localStorage` com JSON versionado (v1, sem migração) |
| PWA | Manifest + service worker cache-first + Cache API nativos, sem dependências (ADR-006, ADR-007) |
| Build e distribuição | Node.js 22 + `scripts/build.mjs` sem dependências → `dist/index.html`, `dist/promptador.html`, `dist/manifest.webmanifest`, `dist/sw.js` e `dist/icons/` |
| Testes | `node:test` + `node:assert` (domínio, persistência, build, segurança e PWA) |
| Lint e formatação | ESLint (flat config) + Prettier |
| Gerenciador de pacotes | npm |
| CI/CD | GitHub Actions: gates em PRs/push e deploy do `dist/` no GitHub Pages a partir de `main` |
| Ícones e fontes | SVGs inline + PNGs locais aprovados em `docs/design/icones/`; fontes do sistema |
| Dependências em runtime | **nenhuma** |

Versões exatas de Node e das dependências de desenvolvimento ficam em `package.json` e `package-lock.json`.

## 2. Estrutura de arquivos

```text
.
├── index.html              # página de desenvolvimento (scripts clássicos)
├── styles.css              # estilos do shell na identidade "folha de prova"
├── manifest.webmanifest    # manifesto do PWA (fonte)
├── assets/icons/           # ícones aprovados copiados de docs/design/icones/
├── src/
│   ├── domain.js           # funções puras, exportável para o Node
│   ├── persistence.js      # leitura/gravação com storage injetável
│   ├── app.js              # UI, eventos, tema, instalação e registro do service worker
│   └── sw.js               # service worker (fonte; build injeta a versão do cache)
├── tests/
│   ├── domain.test.js
│   ├── persistence.test.js
│   ├── build.test.js
│   ├── security.test.js
│   ├── pwa.test.js
│   └── helpers/fake-storage.js
├── scripts/
│   ├── build.mjs           # gera HTMLs + manifest, sw.js e ícones em dist/
│   └── install-hooks.mjs   # configura core.hooksPath para .githooks
├── .githooks/
│   └── pre-commit          # executa npm run ci
├── dist/                   # artefato gerado (não é fonte de verdade)
├── .github/
│   ├── workflows/ci.yml    # CI e deploy do Pages
│   └── dependabot.yml
├── docs/
│   ├── 01-especificacao.md
│   ├── 02-interfaces.md
│   ├── 03-arquitetura.md
│   ├── 04-tecnologias.md
│   ├── 05-qualidade-e-testes.md
│   ├── 06-plano-de-etapas.md
│   ├── adr/                # ADRs 001–007 e README.md
│   ├── design/             # estilo-base, telas/, icones/ e referencia/
│   ├── prompts/            # README.md e revisao.md
│   ├── testes/             # regressao.md
│   ├── historico.md
│   └── ideias.md
├── package.json
├── eslint.config.js
├── .prettierrc.json
├── .prettierignore
├── .gitignore
├── AGENTS.md
├── PROGRESS.md
└── README.md
```

- `index.html` usa `<script defer src="src/domain.js">`, `src/persistence.js` e `src/app.js` (scripts clássicos), funcionando via `file://`.
- `src/domain.js` e `src/persistence.js` usam exportação UMD-lite: `module.exports` no Node e namespace em `window` no navegador.
- `src/sw.js` é um script clássico de service worker; o build substitui o marcador de versão do cache por um hash determinístico e gera `dist/sw.js`.
- `dist/index.html` é a entrada PWA do GitHub Pages (referencia manifest, favicon e ícones locais e registra o service worker); `dist/promptador.html` é a cópia autocontida para baixar/abrir por `file://`, sem referências PWA no `<head>` (manifest, favicons/ícones e registro). O CSS e o JS são comuns aos dois (ADR-007); o registro do service worker no JS só ocorre em contexto seguro HTTP/HTTPS e é ignorado em `file://`.
- `dist/` também contém `manifest.webmanifest`, `sw.js` e `icons/`; o workflow do Pages publica todo o diretório.

## 3. Alternativas e trade-offs

Legenda: custo = esforço de implementação/manutenção; curva = aprendizado; lock-in = dependência de fornecedor/ecossistema; agentes = facilidade para agentes de IA.

### 3.1 Base da aplicação

| Opção | Custo | Curva | Lock-in | Agentes | Avaliação |
| --- | --- | --- | --- | --- | --- |
| **Vanilla JS (escolhida)** | Baixo | Baixa | Nenhum | Alta | Suficiente para uma tela e estado simples; zero deps; abre por `file://` |
| React + Vite | Médio | Média | Médio | Alta | Componentização e ecossistema, mas build e dependências desnecessários |
| Vue + Vite | Médio | Baixa | Médio | Alta | Similar ao React; ainda pesado para o escopo |
| Svelte + Vite | Médio | Média | Médio | Média | Ótimo runtime, porém exige compilador e build |
| Alpine.js | Baixo | Baixa | Baixo | Média | Declarativo e leve, mas é dependência em runtime e não resolve DnD/persistência |

**Decisão:** vanilla JS. Ver `adr/001-vanilla-html-css-js.md`.

### 3.2 Empacotamento e distribuição

| Opção | Custo | Curva | Lock-in | Agentes | Avaliação |
| --- | --- | --- | --- | --- | --- |
| **Fontes separadas + build zero-dep (escolhida)** | Baixo | Baixa | Nenhum | Alta | Testável; HTML único para baixar e arquivos PWA para o Pages (ADR-007) |
| Pasta sem build | Muito baixo | Baixa | Nenhum | Alta | Mais simples, mas distribui vários arquivos sem CSP/hashes |
| HTML único inline desde o início | Baixo | Baixa | Nenhum | Média | Difícil testar funções isoladas |
| Vite/esbuild | Médio | Média | Baixo | Alta | Robusto, mas configuração e dependências acima do necessário |

**Decisão:** fontes separadas + build sem dependências, com artefatos PWA (ADR-007, que substitui o ADR-002).

### 3.3 Persistência

| Opção | Custo | Curva | Lock-in | Agentes | Avaliação |
| --- | --- | --- | --- | --- | --- |
| **`localStorage` + JSON (escolhida)** | Baixo | Baixa | Nenhum | Alta | Simples, síncrono e suficiente para um prompt de tamanho pessoal |
| IndexedDB | Médio | Média | Nenhum | Média | Suporta mais dados, mas adiciona assincronismo e código |
| File System Access API | Médio | Média | Baixo | Baixa | Permissões e suporte irregular; desnecessário |
| Backend/banco | Alto | Alta | Alto | Média | Contraria o requisito de offline e o não escopo |

**Decisão:** `localStorage`. Ver `adr/003-persistencia-localstorage.md`.

### 3.4 Ferramentas de desenvolvimento

| Opção | Custo | Curva | Lock-in | Agentes | Avaliação |
| --- | --- | --- | --- | --- | --- |
| **npm + ESLint + Prettier + node:test (escolhida)** | Baixo | Baixa | Baixo | Alta | Padrão, sem runtime, cobre JS/HTML/CSS/MD e testes sem dependência |
| Biome | Baixo | Baixa | Baixo | Média | Uma ferramenta só, mas suporte a HTML/CSS menos maduro |
| Vitest/Jest | Médio | Média | Baixo | Alta | DX melhor para DOM, porém dependência extra para funções puras |
| TypeScript | Médio | Média | Baixo | Alta | Tipagem forte, mas exige etapa de compilação/checagem |
| pnpm/bun | Baixo | Baixa | Baixo | Média | Mais rápidos, mas npm já disponível e suficiente |

**Decisão:** npm, ESLint + Prettier e `node:test`; JavaScript com JSDoc, sem TypeScript nesta versão. Ver `adr/004-ferramentas-dev.md`.

### 3.5 Estilo, ícones e fontes

- **CSS puro com variáveis** para os temas claro/escuro e os tokens de `docs/design/estilo-base.md`; sem Tailwind e sem CSS-in-JS.
- **SVG inline** para os ícones de interface e para a marca no cabeçalho; sem biblioteca de ícones.
- **Fontes do sistema**; sem webfonts ou CDNs, mantendo o funcionamento offline.
- **Marca e ícones PWA** aprovados em `docs/design/icones/` (SVG + PNG 16/32/192/512), copiados para os artefatos do build.

### 3.6 APIs do navegador

| API | Uso | Observação |
| --- | --- | --- |
| `localStorage` | Persistência do estado | Limite ~5 MB; pode ser limpo pelo usuário |
| Clipboard API + fallback | Copiar a saída | `file://` e permissões variam; fallback com `textarea`/`execCommand` |
| HTML5 Drag and Drop | Reordenar cartões no desktop | Mouse (`pointer: fine`); toque fora do escopo |
| Pointer Events | Remoção por pressão contínua (600 ms) | Também trata `pointercancel`; teclado mantém confirmação nativa |
| `matchMedia('(prefers-color-scheme)')` | Tema inicial | Preferência persistida prevalece |
| `crypto.randomUUID()` | IDs de sessão | Fallback para timestamp + aleatório |
| Web App Manifest | Instalação PWA | `manifest.webmanifest` referenciado por `dist/index.html` |
| Service Worker + Cache API | Offline cache-first | Registro só em contexto seguro; cache versionado |
| `beforeinstallprompt` / `appinstalled` / `display-mode` | Botão "Instalar app" condicional | Oculto quando instalado ou sem suporte |
| `matchMedia('(pointer: coarse/fine)')` | Setas vs handle | Regras também no CSS |

### 3.7 Publicação

| Opção | Custo | Curva | Lock-in | Agentes | Avaliação |
| --- | --- | --- | --- | --- | --- |
| **GitHub Pages via Actions (escolhida)** | Baixo | Baixa | Baixo | Alta | Publica o `dist/` completo após os gates; HTTPS habilita o PWA e melhora o clipboard |
| Pages servindo a raiz do repositório | Muito baixo | Baixa | Nenhum | Alta | Sem workflow, mas publica fontes e não o artefato validado |
| Netlify/Vercel | Baixo | Baixa | Médio | Alta | Ótimos, porém mais um serviço externo sem necessidade |
| Somente local/futuro | Nenhum | Baixa | Nenhum | Alta | Adia a publicação; não atende ao desejo atual |

**Decisão:** GitHub Pages via GitHub Actions, publicando todo o `dist/` (ADR-007, que substitui o ADR-005).

### 3.8 Instalação PWA

| Opção | Custo | Curva | Lock-in | Agentes | Avaliação |
| --- | --- | --- | --- | --- | --- |
| **PWA nativa (escolhida)** | Baixo | Baixa | Nenhum | Alta | Manifest + service worker cache-first + Cache API; zero dependências |
| Workbox/biblioteca de PWA | Médio | Média | Baixo | Média | Abstrai o service worker, mas adiciona dependência sem necessidade |
| Sem instalação | Nenhum | Baixa | Nenhum | Alta | Mantém só local/Pages; não atende a RF-19 |

**Decisão:** PWA nativa com manifest e service worker cache-first, sem dependências. Ver `adr/006-instalacao-pwa.md` e `adr/007-distribuicao-pwa.md`.

### 3.9 Ferramentas de verificação dos agentes

- **Chrome DevTools MCP** (disponível no ambiente): navegação, captura de tela, inspeção de console e rede, emulação de viewport/dispositivo, tema e rede offline (`Offline`), além de Lighthouse. Cobre a verificação visual, de console e de comportamento offline do PWA sem instalar novos pacotes.
- **Pré-requisito de interface:** etapas com interface exigem agente de execução com modelo capaz de ver imagens (para comparar capturas com `docs/design/telas/`).
- **Limitação assumida:** a instalação PWA real em Chrome Android/desktop e o prompt nativo de instalação continuam validados no roteiro humano (`docs/testes/regressao.md`); o agente verifica manifest, service worker, cache offline e botão pela emulação/Lighthouse e pelo DevTools.
- Nenhuma ferramenta adicional ou segredo é necessário para a verificação.

## 4. Adequação a agentes de IA

- Código pequeno, sem framework e com funções puras testáveis: fácil de entender e alterar por agentes diferentes.
- Ferramentas padrão (npm, ESLint, Prettier, `node:test`): bem conhecidas e com comandos previsíveis.
- Build script próprio e curto, sem mágica de bundler; workflow de Pages usa ações oficiais.
- Riscos para agentes: manipulação manual de DOM, compatibilidade com `file://` (scripts clássicos, não ES modules), disciplina para nunca usar `innerHTML` com dados do usuário, manter as exceções de segurança estreitas e não publicar segredos. Esses pontos entram no `AGENTS.md`.
- Etapas com interface exigem modelo com capacidade de ver imagens na sessão de execução.

## 5. Requisitos de ambiente

- Node.js **22 LTS** ou superior e npm **10** ou superior (desenvolvimento, testes e build).
- Git e repositório no GitHub para CI/Pages; Pages exige repositório público ou plano que o habilite.
- Navegador moderno de desktop ou mobile (Chrome, Edge ou Firefox recentes; Safari best-effort).
- Para PWA instalável e service worker: HTTPS (GitHub Pages) ou localhost; em `file://` o app funciona como arquivo local, sem instalação.
- O app final (`dist/`) **não** exige Node, npm ou internet: basta o navegador.

## 6. Impacto nos quality gates

- `npm run lint` — ESLint.
- `npm run format:check` — Prettier.
- `npm test` — `node --test` (inclui build, segurança, PWA e domínio/persistência).
- `npm run build` — gera `dist/` com HTMLs, manifest, service worker e ícones.
- `npm run ci` — lint + format check + testes + build.
- `npm audit --audit-level=high` — dependências vulneráveis.
- Gitleaks — varredura de segredos no CI.
- Deploy do GitHub Pages somente após os gates, em `main`, publicando todo o `dist/`.
- Verificação visual pelo agente com Chrome DevTools MCP (fora dos checks obrigatórios do CI).
- Testes de UI/PWA instalado: roteiro manual consolidado em `docs/testes/regressao.md`; sem Playwright/E2E.

Detalhes em `docs/05-qualidade-e-testes.md`.

## 7. ADRs

- [Índice de ADRs](adr/README.md)
- [ADR-001 — Aplicação em HTML, CSS e JavaScript puro](adr/001-vanilla-html-css-js.md) — Vigente
- [ADR-002 — Fontes separadas e build para HTML único](adr/002-build-html-unico.md) — Substituído por 007
- [ADR-003 — Persistência em localStorage com JSON versionado](adr/003-persistencia-localstorage.md) — Vigente
- [ADR-004 — Ferramentas de desenvolvimento](adr/004-ferramentas-dev.md) — Vigente
- [ADR-005 — Publicação no GitHub Pages](adr/005-github-pages.md) — Substituído por 007
- [ADR-006 — Instalação PWA](adr/006-instalacao-pwa.md) — Vigente
- [ADR-007 — Distribuição PWA e artefatos de build](adr/007-distribuicao-pwa.md) — Vigente
