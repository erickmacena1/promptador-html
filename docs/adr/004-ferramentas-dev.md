# ADR-004 — Ferramentas de desenvolvimento

- **Status:** Vigente
- **Data:** 2026-12-06
- **Decisores:** humano + agente

## Contexto

O projeto precisa de quality gates mínimos e confiáveis: formatação, lint, testes automatizados e build. O app não deve ter dependências em runtime, e agentes de IA diferentes precisam executar comandos padronizados.

## Decisão

- **Node.js 22 LTS + npm** para desenvolvimento, testes e build.
- **Prettier** para formatação de HTML, CSS, JS, JSON e Markdown.
- **ESLint** (flat config) para lint de JavaScript.
- **`node:test` + `node:assert`** para testes unitários das funções puras; sem framework de teste externo.
- **JavaScript com JSDoc**, sem TypeScript nesta versão.
- **GitHub Actions** como CI, com deploy do GitHub Pages em `main`, e um script local `npm run ci` equivalente.
- `npm audit` e gitleaks como varreduras de dependências e segredos no CI (detalhes na Fase 5).

## Consequências

**Positivas**

- Ferramentas amplamente conhecidas por agentes e pela comunidade.
- Nenhuma dependência em runtime; devDependencies ficam restritas ao ambiente de desenvolvimento.
- Testes rápidos e sem instalação de navegador.
- `npm run ci` permite validar tudo localmente e no CI.

**Negativas**

- ESLint + Prettier são duas ferramentas e duas configurações.
- Sem checagem de tipos estática; erros de tipo dependem de testes e revisão.
- Testes de DOM/UI não são automatizados neste MVP (roteiro manual nos marcos).

## Alternativas consideradas

- **Biome:** uma ferramenta para lint e formatação, porém com suporte menos maduro a HTML/CSS.
- **Vitest/Jest:** melhor DX para testes de DOM, mas dependência extra desnecessária para funções puras.
- **TypeScript:** tipagem forte, porém exige etapa de compilação/checagem e aumenta a cerimônia para um app pequeno.
- **pnpm/bun:** mais rápidos, mas npm já está disponível e atende ao projeto.

## Referências

- `docs/04-tecnologias.md`
- `docs/01-especificacao.md` (RNF-07)
