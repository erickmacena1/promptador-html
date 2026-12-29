# ADR-007 — Distribuição PWA e artefatos de build

- **Status:** Vigente
- **Data:** 2026-12-29
- **Decisores:** humano + agente

## Contexto

O ADR-006 decidiu instalação como PWA nativo (manifest, service worker cache-first e cache offline, sem dependências). O ADR-002 determinava que `dist/index.html` e `dist/promptador.html` tivessem conteúdo idêntico e que o build gerasse apenas um HTML autocontido; o ADR-005 publicava no GitHub Pages esse HTML único.

PWA exige arquivos adicionais servidos na mesma origem (manifest, service worker e ícones), o que não cabe dentro do HTML único e faz o arquivo baixado isoladamente perder referências. É preciso conciliar o PWA com o uso local por `file://` e com o download de um HTML autocontido.

## Decisão

Manter fontes separadas e build zero-dependência (`scripts/build.mjs`), com distribuição em múltiplos arquivos em `dist/`:

- **`dist/index.html`:** entrada do GitHub Pages com PWA; referencia o manifest, o favicon e os ícones locais e registra o service worker apenas em contexto seguro.
- **`dist/promptador.html`:** cópia autocontida para baixar/compartilhar e abrir por `file://`, sem referências PWA externas (`manifest`, ícones e registro de service worker); o restante do HTML, CSS e JS é igual ao de `index.html`.
- **Arquivos laterais em `dist/`:** `manifest.webmanifest`, `sw.js` e ícones do PWA (192 e 512 px, além do variante maskable quando fornecido), copiados/gerados pelo build.
- **`sw.js`:** service worker nativo com estratégia **cache-first** para o app shell local; nome do cache versionado por um hash determinístico calculado pelo build; caches antigos removidos no `activate`; sem requisições externas.
- **Publicação:** o workflow do GitHub Pages publica o conteúdo completo de `dist/`; `index.html` é a entrada e o HTTPS habilita service worker e instalação.
- **CSP do artefato:** além das diretivas atuais, inclui `manifest-src 'self'`, `worker-src 'self'` e `img-src 'self' data:`, mantendo a proibição de `unsafe-inline` e `unsafe-eval`.
- **Compatibilidade:** por `file://`, o app continua funcionando offline como arquivo local; o registro do service worker é ignorado quando não há contexto seguro (sem erro não tratado).
- **Segurança e testes estáticos:** exceções explícitas e restritas para o link de atribuição "GitHub" (RF-18) e para o `fetch` de assets locais no service worker (cache-first); o restante do código continua sem URLs externas nem APIs de rede.

## Consequências

**Positivas**

- PWA instalável e offline no GitHub Pages (Chrome Android e desktop), sem dependências.
- O HTML autocontido para download e uso por `file://` é preservado.
- Build continua determinístico e testável em Node.

**Negativas**

- O build passa a gerar e validar arquivos laterais (manifest, service worker e ícones) além dos dois HTML.
- `index.html` e `promptador.html` deixam de ser byte a byte idênticos (diferem apenas nas referências PWA do `<head>`).
- A CSP e a varredura estática de segurança ganham exceções que precisam ser mantidas estreitas e testadas.
- O service worker adiciona risco de cache desatualizado, mitigado por cache versionado e limpeza no `activate`.

## Alternativas consideradas

- **Manter os dois HTML idênticos com referências PWA:** rejeitada; o `promptador.html` baixado sozinho ficaria com manifest/favicon quebrados e ruído no console em `file://`.
- **Eliminar o HTML único para download:** rejeitada; quebraria o uso por `file://` e a portabilidade previstos na especificação (CS-05).
- **Service worker inline no HTML:** rejeitada; inviável tecnicamente, pois o service worker precisa de script servido por URL própria na mesma origem.
- **Biblioteca de PWA (Workbox):** já rejeitada no ADR-006 por adicionar dependência sem necessidade.

## Referências

- `docs/01-especificacao.md` (RF-17, RF-18, RF-19, RF-20, CS-05, CS-07)
- `docs/03-arquitetura.md` (componentes, fluxos, A-08)
- `docs/05-qualidade-e-testes.md` (§5.6, §5.7, §6.2)
- ADR-002 e ADR-005 (substituídos por este ADR); ADR-006 (Vigente)
