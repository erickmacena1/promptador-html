# 04 — Tecnologias: promptador-html

- **Versão:** 1.1 (aprovada na Fase 4, com adendo de publicação)
- **Data:** 2026-12-06
- **Status:** aprovada
- **Referências:** `docs/01-especificacao.md`, `docs/02-interfaces.md`, `docs/03-arquitetura.md`

## 1. Stack recomendada

| Área                    | Escolha                                                                                        |
| ----------------------- | ---------------------------------------------------------------------------------------------- |
| Linguagem               | HTML5, CSS3 e JavaScript ES2022 (vanilla)                                                      |
| UI                      | DOM nativo + variáveis CSS; sem framework                                                      |
| Persistência            | `localStorage` com JSON versionado                                                             |
| Build e distribuição    | Node.js 22 + `scripts/build.mjs` sem dependências → `dist/index.html` e `dist/promptador.html` |
| Testes                  | `node:test` + `node:assert` (testes unitários do domínio)                                      |
| Lint e formatação       | ESLint (flat config) + Prettier                                                                |
| Gerenciador de pacotes  | npm                                                                                            |
| CI/CD                   | GitHub Actions: gates em PRs/push e deploy do `dist/` no GitHub Pages a partir de `main`       |
| Ícones e fontes         | SVG inline e fontes do sistema                                                                 |
| Dependências em runtime | **nenhuma**                                                                                    |

Ambiente verificado: Node `v22.23.5`, npm `10.9.9`, git `2.53.0`.

## 2. Estrutura de arquivos proposta

```text
.
├── index.html              # página de desenvolvimento (scripts clássicos)
├── styles.css
├── src/
│   ├── domain.js           # funções puras, exportável para o Node
│   ├── persistence.js      # leitura/gravação com storage injetável
│   └── app.js              # UI, eventos e adaptadores
├── tests/
│   ├── domain.test.js
│   ├── persistence.test.js
│   └── build.test.js
├── scripts/
│   ├── build.mjs           # inlina CSS/JS em dist/index.html e dist/promptador.html
│   └── install-hooks.mjs   # configura core.hooksPath para .githooks
├── .githooks/
│   └── pre-commit          # lint + format check + testes
├── dist/                   # artefato gerado (não é fonte de verdade)
├── .github/
│   ├── workflows/          # CI e deploy do Pages
│   └── dependabot.yml
├── package.json
├── eslint.config.js
├── .prettierrc.json
├── .prettierignore
├── .gitignore
├── AGENTS.md
└── PROGRESS.md
```

- `index.html` usa `<script defer src="src/domain.js">`, `src/persistence.js` e `src/app.js` (scripts clássicos). Assim, a página de desenvolvimento abre via `file://` sem servidor.
- `src/domain.js` e `src/persistence.js` usam exportação UMD-lite: `module.exports` no Node e um namespace em `window` no navegador.
- `dist/index.html` é a entrada do GitHub Pages; `dist/promptador.html` é a cópia para baixar/compartilhar. Ambos têm o mesmo conteúdo, com CSS e JS inlinados.

## 3. Alternativas e trade-offs

Legenda: custo = esforço de implementação/manutenção; curva = aprendizado; lock-in = dependência de fornecedor/ecossistema; agentes = facilidade para agentes de IA.

### 3.1 Base da aplicação

| Opção                      | Custo | Curva | Lock-in | Agentes | Avaliação                                                                       |
| -------------------------- | ----- | ----- | ------- | ------- | ------------------------------------------------------------------------------- |
| **Vanilla JS (escolhida)** | Baixo | Baixa | Nenhum  | Alta    | Suficiente para uma tela e estado simples; zero deps; abre por `file://`        |
| React + Vite               | Médio | Média | Médio   | Alta    | Componentização e ecossistema, mas build e dependências desnecessários          |
| Vue + Vite                 | Médio | Baixa | Médio   | Alta    | Similar ao React; ainda pesado para o escopo                                    |
| Svelte + Vite              | Médio | Média | Médio   | Média   | Ótimo runtime, porém exige compilador e build                                   |
| Alpine.js                  | Baixo | Baixa | Baixo   | Média   | Declarativo e leve, mas é dependência em runtime e não resolve DnD/persistência |

**Decisão:** vanilla JS. Ver `adr/001-vanilla-html-css-js.md`.

### 3.2 Empacotamento e distribuição

| Opção                                             | Custo       | Curva | Lock-in | Agentes | Avaliação                                                      |
| ------------------------------------------------- | ----------- | ----- | ------- | ------- | -------------------------------------------------------------- |
| **Fontes separadas + build zero-dep (escolhida)** | Baixo       | Baixa | Nenhum  | Alta    | Testável e com HTML único para distribuir; build de ~30 linhas |
| Pasta sem build                                   | Muito baixo | Baixa | Nenhum  | Alta    | Mais simples, mas distribui vários arquivos                    |
| HTML único inline desde o início                  | Baixo       | Baixa | Nenhum  | Média   | Difícil testar funções isoladas                                |
| Vite/esbuild                                      | Médio       | Média | Baixo   | Alta    | Robusto, mas configuração e dependências acima do necessário   |

**Decisão:** fontes separadas + build sem dependências. Ver `adr/002-build-html-unico.md`.

### 3.3 Persistência

| Opção                                 | Custo | Curva | Lock-in | Agentes | Avaliação                                                        |
| ------------------------------------- | ----- | ----- | ------- | ------- | ---------------------------------------------------------------- |
| **`localStorage` + JSON (escolhida)** | Baixo | Baixa | Nenhum  | Alta    | Simples, síncrono e suficiente para um prompt de tamanho pessoal |
| IndexedDB                             | Médio | Média | Nenhum  | Média   | Suporta mais dados, mas adiciona assincronismo e código          |
| File System Access API                | Médio | Média | Baixo   | Baixa   | Permissões e suporte irregular; desnecessário                    |
| Backend/banco                         | Alto  | Alta  | Alto    | Média   | Contraria o requisito de offline e o não escopo                  |

**Decisão:** `localStorage`. Ver `adr/003-persistencia-localstorage.md`.

### 3.4 Ferramentas de desenvolvimento

| Opção                                               | Custo | Curva | Lock-in | Agentes | Avaliação                                                          |
| --------------------------------------------------- | ----- | ----- | ------- | ------- | ------------------------------------------------------------------ |
| **npm + ESLint + Prettier + node:test (escolhida)** | Baixo | Baixa | Baixo   | Alta    | Padrão, sem runtime, cobre JS/HTML/CSS/MD e testes sem dependência |
| Biome                                               | Baixo | Baixa | Baixo   | Média   | Uma ferramenta só, mas suporte a HTML/CSS menos maduro             |
| Vitest/Jest                                         | Médio | Média | Baixo   | Alta    | DX melhor para DOM, porém dependência extra para funções puras     |
| TypeScript                                          | Médio | Média | Baixo   | Alta    | Tipagem forte, mas exige etapa de compilação/checagem              |
| pnpm/bun                                            | Baixo | Baixa | Baixo   | Média   | Mais rápidos, mas npm já disponível e suficiente                   |

**Decisão:** npm, ESLint + Prettier e `node:test`; JavaScript com JSDoc, sem TypeScript nesta versão. Ver `adr/004-ferramentas-dev.md`.

### 3.5 Estilo, ícones e fontes

- **CSS puro com variáveis** para os temas claro/escuro; sem Tailwind (build + dependência) e sem CSS-in-JS.
- **SVG inline** para os ícones; sem biblioteca de ícones.
- **Fontes do sistema**; sem webfonts ou CDNs, mantendo o funcionamento offline.
- Componentes visuais simples (cartões, botões nativos), o que também favorece acessibilidade.

### 3.6 APIs do navegador

| API                                          | Uso                    | Observação                                                           |
| -------------------------------------------- | ---------------------- | -------------------------------------------------------------------- |
| `localStorage`                               | Persistência do estado | Limite ~5 MB; pode ser limpo pelo usuário                            |
| Clipboard API + fallback                     | Copiar a saída         | `file://` e permissões variam; fallback com `textarea`/`execCommand` |
| HTML5 Drag and Drop                          | Reordenar cartões      | Mouse; toque fora do escopo                                          |
| `matchMedia('(prefers-color-scheme: dark)')` | Tema inicial           | Preferência persistida prevalece                                     |
| `crypto.randomUUID()`                        | IDs de sessão          | Fallback para timestamp + aleatório                                  |

### 3.7 Publicação

| Opção                                    | Custo       | Curva | Lock-in | Agentes | Avaliação                                                                       |
| ---------------------------------------- | ----------- | ----- | ------- | ------- | ------------------------------------------------------------------------------- |
| **GitHub Pages via Actions (escolhida)** | Baixo       | Baixa | Baixo   | Alta    | Publica o `dist/` após os gates; HTTPS melhora o clipboard; exige Pages ativado |
| Pages servindo a raiz do repositório     | Muito baixo | Baixa | Baixo   | Alta    | Sem workflow, mas publica fontes e não o artefato único                         |
| Netlify/Vercel                           | Baixo       | Baixa | Médio   | Alta    | Ótimos, porém mais um serviço externo sem necessidade                           |
| Somente local/futuro                     | Nenhum      | Baixa | Nenhum  | Alta    | Adia a publicação; não atende ao desejo atual                                   |

**Decisão:** GitHub Pages via GitHub Actions. Ver `adr/005-github-pages.md`.

## 4. Adequação a agentes de IA

- Código pequeno, sem framework e com funções puras testáveis: fácil de entender e alterar por agentes diferentes.
- Ferramentas padrão (npm, ESLint, Prettier, `node:test`): bem conhecidas e com comandos previsíveis.
- Build script próprio e curto, sem mágica de bundler; workflow de Pages usa ações oficiais.
- Riscos para agentes: manipulação manual de DOM, compatibilidade com `file://` (usar scripts clássicos, não ES modules), disciplina para nunca usar `innerHTML` com dados do usuário e não publicar segredos. Esses pontos entram no `AGENTS.md`.

## 5. Requisitos de ambiente

- Node.js **22 LTS** ou superior e npm **10** ou superior (desenvolvimento, testes e build).
- Git e repositório no GitHub para CI/Pages; Pages exige repositório público ou plano que o habilite.
- Navegador moderno de desktop (Chrome, Edge ou Firefox recentes).
- O app final (`dist/index.html` ou `dist/promptador.html`) **não** exige Node, npm ou internet: basta o navegador.

## 6. Impacto nos quality gates

- `npm run lint` — ESLint.
- `npm run format:check` — Prettier.
- `npm test` — `node --test`.
- `npm run build` — gera `dist/`.
- `npm run ci` — lint + format check + testes + build.
- `npm audit --audit-level=high` — dependências vulneráveis.
- Gitleaks — varredura de segredos no CI.
- Deploy do GitHub Pages somente após os gates, em `main`.
- Testes de UI: roteiro manual nos marcos; sem Playwright/E2E no MVP.

Detalhes em `docs/05-qualidade-e-testes.md`.

## 7. ADRs

- [ADR-001 — Aplicação em HTML, CSS e JavaScript puro](adr/001-vanilla-html-css-js.md)
- [ADR-002 — Fontes separadas e build para HTML único](adr/002-build-html-unico.md)
- [ADR-003 — Persistência em localStorage com JSON versionado](adr/003-persistencia-localstorage.md)
- [ADR-004 — Ferramentas de desenvolvimento](adr/004-ferramentas-dev.md)
- [ADR-005 — Publicação no GitHub Pages](adr/005-github-pages.md)

## 8. Pendências

- Ativar o GitHub Pages no repositório e validar o primeiro deploy (Fase 7).
- Definir ferramenta/versão da varredura de segredos e implementação do pre-commit (Fase 5/7).
- Detalhar a CSP no HTML único (Fase 5/7).
- Reavaliar TypeScript se a complexidade crescer (futuro).
