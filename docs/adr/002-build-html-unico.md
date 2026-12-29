# ADR-002 — Fontes separadas e build para HTML único

- **Status:** Substituído por 007
- **Data:** 2026-12-06
- **Decisores:** humano + agente

## Contexto

O entregável deve ser uma página que funcione offline ao abrir um arquivo local, idealmente um único HTML fácil de baixar e compartilhar. Ao mesmo tempo, as funções de domínio precisam ser testáveis de forma isolada, sem navegador.

## Decisão

Manter o código-fonte em arquivos separados (`index.html`, `styles.css`, `src/domain.js`, `src/persistence.js`, `src/app.js`) e gerar `dist/index.html` e `dist/promptador.html` com um script Node **sem dependências** (`scripts/build.mjs`) que inlina CSS e JavaScript. Os dois arquivos de `dist/` têm o mesmo conteúdo: `index.html` é a entrada do GitHub Pages e `promptador.html` é a cópia para baixar/compartilhar.

Detalhes:

- `index.html` de desenvolvimento usa **scripts clássicos** (`<script defer src="...">`), que funcionam via `file://`; ES modules não são usados no navegador para evitar restrições de CORS em arquivo local.
- `src/domain.js` e `src/persistence.js` usam exportação UMD-lite: `module.exports` no Node e um namespace em `window` no navegador, permitindo testes com `require`.
- `scripts/build.mjs` lê os arquivos e substitui as referências externas por conteúdo inline, na ordem correta.
- `dist/` é artefato gerado; a fonte de verdade são os arquivos de `src/`.

## Consequências

**Positivas**

- Um único HTML (`dist/promptador.html`, também servido como `dist/index.html`) para abrir, baixar e compartilhar.
- Funções puras testáveis no Node sem navegador.
- Nenhuma dependência de bundler ou de rede no build.
- O `index.html` de desenvolvimento também abre diretamente no navegador.

**Negativas**

- Existe uma etapa de build a manter e executar no CI.
- O estilo de módulo UMD-lite é menos moderno que ES modules.
- `dist/` precisa ser regenerado após mudanças; não deve ser editado à mão.

## Alternativas consideradas

- **Pasta sem build:** mais simples, mas distribui vários arquivos e não entrega o HTML único.
- **HTML único inline desde o início:** fácil de distribuir, porém difícil de testar funções isoladas e de manter.
- **Vite/esbuild:** build robusto, mas configuração e dependências acima do necessário para este porte.

## Referências

- `docs/04-tecnologias.md`
- `docs/03-arquitetura.md`
