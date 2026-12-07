# ADR-006 — Instalação PWA

- **Status:** proposto
- **Data:** 2026-12-07
- **Decisores:** humano + agente

## Contexto

O usuário solicitou, no ciclo de evolução, a possibilidade de **baixar/instalar o app** no celular e no PC. A ideia "Instalar como PWA (site baixável)" constava em `docs/ideias.md` como adiada. A prioridade foi redefinida como **última** no pacote atual, mas a decisão de arquitetura é independente da prioridade.

## Decisão

Adotar **instalação como PWA** com tecnologias nativas da plataforma:

- **Manifest** (Web App Manifest) referenciado no HTML do app.
- **Service worker** com estratégia **cache-first** para os assets locais do app.
- Cache local para que a versão instalada funcione **offline**.
- **Zero dependências** de npm: nenhuma biblioteca de PWA (ex.: Workbox) é adotada.

Publicação via GitHub Pages (ADR-005) atende ao requisito de HTTPS para service worker.

## Consequências

**Positivas**

- Instalação no navegador a partir da tela inicial no Chrome Android.
- Funcionamento offline na versão instalada.
- Sem custo de dependência nova; mantém o app com zero dependências de runtime.

**Negativas**

- Exige HTTPS para service worker (satisfeito pelo Pages, com atenção ao cache).
- O service worker passa a fazer requisições locais controladas (cache-first); precisa de teste de corrupção de cache.

## Alternativas consideradas

- **Biblioteca de PWA (Workbox):** rejeitada por adicionar dependência de build/runtime sem necessidade comprovada.
- **Sem instalação (manter somente local/Pages):** descartada pelo usuário no ciclo atual.
- **Service worker com rede-first:** rejeitada; cache-first é adequado a app estático offline.

## Referências

- `docs/01-especificacao.md` (RF-19, RNF-01)
- `docs/03-arquitetura.md` (componentes, fluxos, decisões)
- `docs/04-tecnologias.md` (seção de PWA, se aplicável)
