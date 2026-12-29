# ADR-001 — Aplicação em HTML, CSS e JavaScript puro

- **Status:** Vigente
- **Data:** 2026-12-06
- **Decisores:** humano + agente

## Contexto

O promptador-html é uma aplicação de uma única tela, com estado simples (lista de sessões, tema e colapso), executada localmente e offline. Não há backend, rotas, autenticação nem compartilhamento de estado complexo. A solução precisa ser simples, auditável e fácil de manter por agentes de IA em sessões diferentes.

## Decisão

Implementar com **HTML5 + CSS3 + JavaScript ES2022 puro**, usando o DOM nativo e variáveis CSS. Sem framework de UI, sem biblioteca de componentes e sem dependências em tempo de execução.

## Consequências

**Positivas**

- Zero dependências em runtime, reduzindo risco de vulnerabilidades e lock-in.
- Abre diretamente por `file://`, sem servidor ou build para desenvolvimento.
- Código pequeno e previsível, adequado a agentes de IA.
- Controle total sobre DOM, acessibilidade e compatibilidade com o navegador.

**Negativas**

- Mais código manual de renderização e eventos do que em um framework.
- Sem componentização formal; a organização depende de disciplina nos módulos.
- Funcionalidades futuras (aninhamento, múltiplos documentos) podem exigir refatoração.

## Alternativas consideradas

- **React + Vite:** componentização e ecossistema fortes, mas build, dependências e complexidade desproporcionais ao escopo.
- **Vue + Vite / Svelte + Vite:** mesma objeção; compilador e build sem ganho relevante para uma tela.
- **Alpine.js:** leve e declarativo, porém adiciona dependência em runtime e ainda exigiria implementação manual de drag-and-drop e persistência.

## Referências

- `docs/03-arquitetura.md`
- `docs/04-tecnologias.md`
