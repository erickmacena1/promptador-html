# AGENTS.md — promptador-html

Ponto de entrada curto para agentes. Leia `AGENTS.md` e `PROGRESS.md` no início de cada sessão e siga as instruções compartilhadas em `.agents/instrucoes/`; este arquivo contém apenas dados, convenções, proibições e regras específicas do projeto, sem repetir políticas que já têm dono.

## Projeto

- Página HTML única, offline e em português do Brasil para compor prompts estruturados em sessões de título + conteúdo; o título vira uma tag HTML e o botão de copiar gera os blocos na ordem visual.
- Stack: HTML5, CSS3 e JavaScript ES2022 vanilla, sem framework, com zero dependências em tempo de execução.
- Estado atual, pendências e ponteiros: `PROGRESS.md`.
- Documentos vivos: [especificação](docs/01-especificacao.md), [interfaces](docs/02-interfaces.md), [arquitetura](docs/03-arquitetura.md), [tecnologias](docs/04-tecnologias.md), [qualidade e testes](docs/05-qualidade-e-testes.md), [plano de etapas](docs/06-plano-de-etapas.md) e [estilo base](docs/design/estilo-base.md).
- Consulta: [ADRs](docs/adr/README.md), [prompts](docs/prompts/README.md), [regressão manual](docs/testes/regressao.md), [histórico](docs/historico.md) e [ideias](docs/ideias.md).
- Não invente requisitos nem antecipe funcionalidades fora do escopo aprovado; IDs de requisitos, ADRs, etapas e marcos nunca são renumerados nem reutilizados.

## Comandos

```sh
npm ci                 # instala dependências de desenvolvimento
npm run lint           # ESLint
npm run format         # Prettier (altera arquivos)
npm run format:check   # Prettier (não altera)
npm test               # node:test
npm run build          # gera dist/
npm run ci             # lint + format:check + test + build
npm run hooks:install  # instala o hook de pre-commit
```

O CI é a fonte de verdade. O hook de pre-commit é conveniência local e não substitui o CI. Detalhes dos gates em `docs/05-qualidade-e-testes.md`.

## Estrutura e invariantes

- `index.html` e `styles.css` são o shell de desenvolvimento.
- `src/domain.js`: funções puras e testáveis; sem DOM, `localStorage` ou efeitos colaterais.
- `src/persistence.js`: leitura/gravação e validação do estado; recebe o storage por injeção.
- `src/app.js`: estado em memória, renderização e eventos.
- `src/*.js` são scripts clássicos com UMD-lite para funcionar em `file://` e nos testes Node; não use `import`/`export` ES modules nesses arquivos.
- `scripts/build.mjs` é ESM, lê os fontes, embute CSS/JS, calcula hashes SHA-256 e injeta a CSP em `dist/index.html` e `dist/promptador.html`; os artefatos devem ser idênticos e o build determinístico.
- `dist/` é gerado e ignorado pelo Git; nunca edite `dist/` à mão.
- O estado persistido usa a chave `promptador-html:state:v1` e o formato versionado de `docs/03-arquitetura.md`; a tag é sempre derivada do título e nunca é persistida.
- O runtime deve continuar com zero dependências; dependências de desenvolvimento novas exigem aprovação.

## Segurança e privacidade

- Conteúdo de prompts pode ser sensível: use dados sintéticos em testes, documentos, capturas, logs e commits; não exponha segredos, tokens, credenciais ou dados pessoais.
- O app não faz requisições de rede: proibidos `fetch`, `XMLHttpRequest`, `WebSocket`, `sendBeacon`, CDNs, fontes ou imagens externas e telemetria.
- Conteúdo do usuário é renderizado com `textContent`/`value`. Use `innerHTML` apenas com conteúdo estático aprovado; nunca com dados do usuário.
- Não use `eval`, `new Function`, `document.write`, `outerHTML`, `insertAdjacentHTML`, atributos de evento inline (`onclick` etc.) ou `style=""` inline no HTML.
- A CSP do artefato não pode conter `unsafe-inline` nem `unsafe-eval`.
- Links, se existirem, devem ser locais ou explicitamente aprovados; o padrão é nenhum.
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
