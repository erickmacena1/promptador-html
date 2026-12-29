# AGENTS.md — promptador-html

Ponto de entrada curto para agentes. Leia `AGENTS.md` e `PROGRESS.md` no início de cada sessão e siga as instruções compartilhadas em `.agents/instrucoes/`; este arquivo contém apenas dados, convenções, proibições e regras específicas do projeto, sem repetir políticas que já têm dono.

## Projeto

- Página HTML única, offline e em português do Brasil para compor prompts estruturados em sessões de título + conteúdo; o título vira uma tag HTML e o botão de copiar gera os blocos na ordem visual; instalável como PWA no Pages e com artefato local autocontido para download.
- Stack: HTML5, CSS3 e JavaScript ES2022 vanilla, sem framework, com zero dependências em tempo de execução.
- Estado atual, pendências e ponteiros: `PROGRESS.md`.
- Documentos vivos: [especificação](docs/01-especificacao.md), [interfaces](docs/02-interfaces.md), [arquitetura](docs/03-arquitetura.md), [tecnologias](docs/04-tecnologias.md), [qualidade e testes](docs/05-qualidade-e-testes.md), [plano de etapas](docs/06-plano-de-etapas.md) e [estilo base](docs/design/estilo-base.md).
- Consulta: [ADRs](docs/adr/README.md), [prompts](docs/prompts/README.md), [regressão manual](docs/testes/regressao.md), [roteiro do marco M3](docs/testes/marco-03.md), [histórico](docs/historico.md) e [ideias](docs/ideias.md).
- Não invente requisitos nem antecipe funcionalidades fora do escopo aprovado; IDs de requisitos, ADRs, etapas e marcos nunca são renumerados nem reutilizados.

## Comandos

```sh
npm ci                 # instala dependências de desenvolvimento
npm run lint           # ESLint
npm run format         # Prettier (altera arquivos)
npm run format:check   # Prettier (não altera)
npm test               # node:test
npm run build          # gera dist/
npm run ci             # gate completo: lint + format:check + test + build
npm run hooks:install  # instala o hook de pre-commit
```

Gate rápido (cada commit): `npm run lint && npm run format:check && npm test`. O CI é a fonte de verdade; o check obrigatório do PR é o job **Qualidade**. O hook de pre-commit é conveniência local e não substitui o CI. Detalhes dos gates em `docs/05-qualidade-e-testes.md`.

## Estrutura e invariantes

- `index.html` e `styles.css` são o shell de desenvolvimento; o contrato de interface e comportamento está em `docs/02-interfaces.md` e o sistema visual em `docs/design/estilo-base.md` (capturas em `docs/design/telas/`, marca em `docs/design/icones/`; `docs/design/referencia/` é só histórico).
- `src/domain.js`: funções puras e testáveis; sem DOM, `localStorage` ou efeitos colaterais.
- `src/persistence.js`: leitura/gravação e validação do estado; recebe o storage por injeção.
- `src/app.js`: estado em memória, renderização, eventos, tema, instalação PWA e registro do service worker.
- `src/sw.js`: service worker nativo cache-first (fonte; o build injeta a versão de cache).
- `manifest.webmanifest`: manifesto do PWA (fonte); `assets/icons/` guarda os ícones aprovados copiados de `docs/design/icones/`.
- `src/*.js` são scripts clássicos (sem `import`/`export` ES modules) para funcionar em `file://` e nos testes Node; `src/domain.js` e `src/persistence.js` usam UMD-lite, e `src/sw.js` roda como service worker.
- `scripts/build.mjs` é ESM, lê os fontes, embute CSS/JS, calcula hashes SHA-256, injeta a CSP e gera em `dist/`: `index.html` (entrada PWA com manifest/favicon/ícones e registro do service worker), `promptador.html` (cópia autocontida, sem referências PWA), `manifest.webmanifest`, `sw.js` (cache versionado deterministicamente) e `icons/` (ADR-007); os HTMLs diferem só nas referências PWA do `<head>` e o build é determinístico.
- `dist/` é gerado e ignorado pelo Git; nunca edite `dist/` à mão.
- O estado persistido usa a chave `promptador-html:state:v1` e o formato versionado de `docs/03-arquitetura.md`; a tag é sempre derivada do título e nunca é persistida.
- O runtime deve continuar com zero dependências; dependências de desenvolvimento novas exigem aprovação.
- Testes automatizados: `node --test` cobre domínio, persistência, build, segurança e PWA (`tests/*.test.js`). Etapas com interface exigem verificação visual com Chrome DevTools MCP e agente com modelo que vê imagens, comparando com as capturas de `docs/design/telas/`.

## Segurança e privacidade

- Conteúdo de prompts pode ser sensível: use dados sintéticos em testes, documentos, capturas, logs e commits; não exponha segredos, tokens, credenciais ou dados pessoais.
- O app não faz requisições de rede externas: proibidos `XMLHttpRequest`, `WebSocket`, `sendBeacon`, CDNs, fontes ou imagens externas e telemetria. O único `fetch` permitido é o de `src/sw.js` para recursos locais da mesma origem em cache-first; `fetch` continua proibido nos demais arquivos.
- Conteúdo do usuário é renderizado com `textContent`/`value`. Use `innerHTML` apenas com conteúdo estático aprovado; nunca com dados do usuário.
- Não use `eval`, `new Function`, `document.write`, `outerHTML`, `insertAdjacentHTML`, atributos de evento inline (`onclick` etc.) ou `style=""` inline no HTML.
- A CSP do artefato não pode conter `unsafe-inline` nem `unsafe-eval`; usa hashes para script/style, `manifest-src 'self'`, `worker-src 'self'`, `img-src 'self' data:` e `connect-src 'none'`.
- O único link externo aprovado é o "GitHub" (RF-18), estático em `index.html`, para `https://github.com/erickmacena1/promptador-html`, em nova aba com `rel="noopener noreferrer"` e sem rodapé; demais links ou URLs externas são proibidos (ver exceção estreita em `tests/security.test.js`).
- Service worker e cache só podem usar recursos locais da mesma origem, sem dados do usuário; o registro é ignorado em `file://` sem erro tratado.
- Ao lidar com dados corrompidos, faça parsing defensivo, limite formatos e nunca confie no JSON do `localStorage`.
- `.agents/` contém cópias de apoio do toolkit e não é documentação específica do projeto; não edite nem remova esses arquivos.

## Navegação e regras compartilhadas

- [Conduta e contexto](.agents/instrucoes/conduta-e-contexto.md)
- [Execução e verificação](.agents/instrucoes/execucao-e-verificacao.md)
- [Estado, memória e rastreabilidade](.agents/instrucoes/estado-e-memoria.md)
- [Git e entrega](.agents/instrucoes/git-e-entrega.md)
- [Qualidade, testes e segurança](.agents/instrucoes/qualidade-testes-e-seguranca.md)
- [Navegação e referências](.agents/instrucoes/navegacao-e-referencias.md)
- [Agentes e relatórios](.agents/instrucoes/agentes-e-relatorios.md)
- Fluxos em `.agents/workflows/` e skills fixas em `.agents/skills/`.

`README.md` é o mapa de uso e comandos do projeto; `docs/05-qualidade-e-testes.md` e `docs/testes/regressao.md` são os donos de gates, segurança e verificação manual.
