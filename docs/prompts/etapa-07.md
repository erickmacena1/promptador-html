# Etapa 07 — C-E3 — PWA instalável, cache offline e atualização (Marco M3)

- **Versão:** 1.0
- **Data:** 2026-12-29
- **Status:** pronto para uso; depende de C-E2 (etapa 06) integrada e da Fase 8 aprovada.

Esta é a Etapa 07 (C-E3 do ciclo 02), etapa de **marco M3**. Execute somente esta etapa, em sessão nova. Leia, nesta ordem: `AGENTS.md`, `PROGRESS.md`, as instruções compartilhadas referenciadas no `AGENTS.md`, `docs/06-plano-de-etapas.md` §5.4, `docs/01-especificacao.md` §4–§5 e §7–§8 (RF-17, RF-19, RF-20; RNF-01, RNF-02, RNF-07, RNF-09; CS-05, CS-07, CS-08, CS-09), `docs/02-interfaces.md` §3.1, §3.2, §3.8, §4, §6 e §8, `docs/03-arquitetura.md` §2, §5, §9, §10 e §12 (A-08, A-09), `docs/04-tecnologias.md` §2, §3.2, §3.6–§3.8, §5 e §6, `docs/05-qualidade-e-testes.md` §5.6–§5.8, §6, §7–§9, `docs/adr/006-instalacao-pwa.md`, `docs/adr/007-distribuicao-pwa.md`, `docs/testes/marco-03.md`, `docs/testes/regressao.md` e os arquivos de `docs/design/icones/`. Leia o código atual em `index.html`, `styles.css`, `src/*.js`, `scripts/build.mjs`, `.github/workflows/ci.yml` e `tests/*`.

Consulte só se precisar: `docs/design/estilo-base.md`, capturas de `docs/design/telas/` (para a verificação visual do menu e do botão "Instalar app"), `README.md`.

## Capacidades necessárias e pré-checagem

- Modelo com capacidade de ver imagens; Chrome DevTools MCP (Lighthouse, console, rede/Offline, viewport, captura de tela, Application/Manifest e Service Workers); servidor HTTP local (por exemplo, `python3 -m http.server 8080` na pasta `dist/`) para testar em `http://localhost:8080/`, contexto seguro.
- Execute a pré-checagem de capacidades de `.agents/instrucoes/execucao-e-verificacao.md` antes de qualquer alteração; abra a página, capture uma tela e descreva o que viu.
- Para o teste humano final em Chrome Android, o roteiro prevê HTTPS do Pages ou `adb reverse`; o agente valida manifest, service worker, cache/offline, atualização e botão com DevTools/Lighthouse e registra o que não puder verificar.
- Se algo falhar, não prossiga; mostre o erro e pare.

## Objetivo

Tornar o app instalável como PWA no Chrome Android/desktop com funcionamento offline e atualização automática (RF-19, CS-07), concluir favicon e ícones do manifest da marca (RF-17), evoluir o build e a CSP conforme o ADR-007 e preservar a regressão (CS-08).

## Requisitos cobertos

- RF-17 — conclusão: favicon e ícones do manifest a partir dos arquivos aprovados de `docs/design/icones/`.
- RF-19 — manifest, service worker cache-first, cache offline, botão "Instalar app" condicional, atualização automática na próxima abertura/recarga.
- RNF-01, RNF-02, RNF-07, RNF-09; CS-05, CS-07, CS-08, CS-09.

## Escopo

- Criar as fontes `manifest.webmanifest` e `src/sw.js` e os ícones aprovados em `assets/icons/` (copiados de `docs/design/icones/`), conforme `docs/03-arquitetura.md` §2 e §9, `docs/04-tecnologias.md` §2 e o ADR-007.
- Manifest válido com `name`, `short_name`, `lang` (`pt-BR`), `start_url`, `scope`, `display: standalone`, cores dos tokens Papel/Tinta e ícones 192/512 `any`, `maskable` e `monochrome`, referenciando arquivos locais em `dist/icons/`.
- Service worker nativo cache-first: pré-cache do app shell local (`index.html`, manifest e ícones), versão de cache determinística injetada pelo build, limpeza de caches antigos no `activate`, sem dados do usuário, sem URLs externas e tolerante a falhas de cache/rede; atualização aplicada na próxima abertura/recarga, sem aviso na interface.
- Evoluir `scripts/build.mjs` para gerar `dist/index.html` (entrada PWA do Pages, com referências locais a manifest, favicon/ícones e registro do service worker apenas em contexto seguro), `dist/promptador.html` (cópia autocontida sem referências PWA, para `file://`/download), `dist/manifest.webmanifest`, `dist/sw.js` e `dist/icons/`, mantendo o build determinístico e o CSS/JS comuns inlinados. A CSP do artefato inclui `manifest-src 'self'`, `worker-src 'self'`, `img-src 'self' data:` e `connect-src 'none'`, sem `unsafe-inline`/`unsafe-eval`.
- Em `src/app.js`, registrar o service worker apenas em contexto seguro (`http:`/`https:` com suporte), ignorando `file://` sem erro não tratado; capturar o evento de instalação e exibir o botão/linha "Instalar app" apenas quando o navegador permitir (cabeçalho desktop, menu mobile), ocultando quando instalado (`display-mode: standalone`) ou sem suporte, sem reservar espaço nem criar mensagens novas; acionar o prompt nativo ao clicar. Em `file://` e sem suporte o app continua funcionando como arquivo local.
- Atualizar os testes conforme as mudanças aprovadas em `docs/05-qualidade-e-testes.md` §5.6–§5.8: criar `tests/pwa.test.js`; atualizar `tests/build.test.js` (artefatos PWA, CSP ampliada, determinismo, versão de cache, HTMLs diferindo só nas referências PWA, link "GitHub" permitido) e `tests/security.test.js` (exceções estreitas para a URL exata do GitHub e para `fetch(` apenas em `src/sw.js`, varredura de `manifest.webmanifest` e `src/sw.js`); manter `tests/domain.test.js` e `tests/persistence.test.js`.
- Atualizar `docs/testes/regressao.md` (J-06/PWA, offline, instalação, atualização e novo build), `docs/testes/marco-03.md` ao fim da etapa (sem remover nem enfraquecer verificações, registrando o commit e o build a testar), `README.md` (uso/instalação PWA e novo build), `PROGRESS.md` e `docs/historico.md`.

## Fora de escopo

- Alterar o layout, textos, marca do cabeçalho, remoção ou slug entregues em C-E2, salvo o necessário para o botão/linha "Instalar app" e o registro do service worker.
- Bibliotecas de PWA (Workbox), aviso manual de nova versão, tela de ajuda de instalação, telemetria, backend ou qualquer requisição externa.
- Mudar a chave ou o formato do `localStorage` (`promptador-html:state:v1`), dependências de runtime ou gates.

## Compatibilidade (evolução)

- Preservar RF-01 a RF-20, RNF-01 a RNF-09 e CS-01 a CS-09; dados existentes continuam intactos, sem migração.
- `dist/promptador.html` por `file://` continua funcionando offline com as mesmas funcionalidades de UI e sem referências PWA; `dist/index.html` pelo Pages/HTTPS é a entrada PWA; os dados da origem do Pages são compartilhados com o app instalado.
- O link "GitHub" continua sendo a única URL externa permitida e o único `fetch` permitido continua sendo o local do `src/sw.js`, conforme `docs/05-qualidade-e-testes.md` §5.7.

## Critérios de aceite e definição de pronto

- `npm run build` gera os artefatos e ícones esperados em `dist/`, de forma determinística; `dist/index.html` e `dist/promptador.html` compartilham CSS/JS e diferem apenas nas referências PWA do `<head>`, conforme ADR-007.
- Manifest válido com os campos e ícones 192/512 `any`, `maskable` e `monochrome` e PNGs nas dimensões corretas; service worker cache-first com pré-cache, versão determinística e limpeza no `activate`; nova versão aplicada na próxima abertura/recarga.
- Registro somente em contexto seguro, sem erro não tratado em `file://`; CSP com as novas diretivas e sem `unsafe-inline`/`unsafe-eval`; nenhuma violação de CSP no console e nenhuma requisição externa.
- Botão "Instalar app" no cabeçalho desktop e no menu mobile somente quando instalável, oculto quando instalado/sem suporte, acionando o prompt nativo; menu e layout preservados.
- Em `http://localhost:8080/` (ou Pages HTTPS), o app carrega, registra o service worker, cria o cache versionado e continua operável com a rede desligada após a primeira carga; Lighthouse sem falhas críticas de PWA/offline; verificação visual com Chrome DevTools comparada às capturas aplicáveis, com o botão "Instalar app" no estado permitido.
- `npm run ci` verde; `tests/pwa.test.js`, `tests/build.test.js` e `tests/security.test.js` atualizados sem enfraquecer gates; `tests/domain.test.js` e `tests/persistence.test.js` preservados.
- `docs/testes/regressao.md` e `docs/testes/marco-03.md` atualizados; `PROGRESS.md` (máx. 60 linhas, sem hashes), `docs/historico.md` e `README.md` atualizados.
- Definição de pronto conforme `AGENTS.md` e `.agents/instrucoes/qualidade-testes-e-seguranca.md`, incluindo validação humana do marco.

## Método

Apresente um plano curto e aguarde meu OK. Escreva/ajuste testes e implemente em commits pequenos por substetapa (manifest/ícones, service worker, build/CSP, app/instalação, testes/docs), com o gate rápido verde em cada commit; rode o gate completo, a verificação visual/offline/Lighthouse e o roteiro aplicável ao agente ao final. Siga `.agents/instrucoes/execucao-e-verificacao.md`.

## Regras

- Não saia do escopo; pergunte em caso de dúvida.
- Gates, proibições, política de Git e relatório seguem as instruções compartilhadas em `.agents/instrucoes/` referenciadas pelo `AGENTS.md`.
- Nunca use `innerHTML`, `outerHTML`, `insertAdjacentHTML` ou `document.write` com dados do usuário; conteúdo do usuário sempre por `textContent`/`value`; sem atributos de evento inline nem `style=""` inline; sem rede externa; o service worker só acessa recursos locais da mesma origem e não guarda dados do usuário.
- Use dados sintéticos em testes, capturas e relatórios.

## Git e entrega

- **Branch:** `etapa-07`, criada a partir de `ciclo-02`; fluxo de PR ativo com PR para `ciclo-02`.
- Siga `.agents/instrucoes/git-e-entrega.md` e o `AGENTS.md`: commits convencionais citando IDs; PR com o check obrigatório **Qualidade** verde. **Etapa de marco M3:** o PR pode ficar verde, mas **não integre nem crie a tag** até a validação humana do roteiro; ao final, atualize `docs/testes/marco-03.md` com o commit/build a testar, informe no relatório o que mudou e pare. Com o meu "aprovado" após a validação, integre o PR em `ciclo-02` com squash, remova a branch `etapa-07` (local e remota) e crie a tag `marco-03` no commit do squash.
- Não faça push direto nas branches protegidas nem integre a `ciclo-02` em `main`.
- Esta é a última etapa/marco do ciclo: ao concluir, informe que o desenvolvimento terminou e que o próximo passo é invocar a skill `fechamento` em sessão nova, após a validação do marco.

## Entrega

- Atualize `PROGRESS.md` (estado atual, ponteiros e tamanho em linhas) e `docs/historico.md` ao concluir.
- Entregue o relatório curto definido em `.agents/instrucoes/agentes-e-relatorios.md` (o que foi feito, status dos gates, verificação visual/offline feita ou não feita e o motivo, decisões que pedem minha aprovação, número/link do PR e checks, hash do commit, pendências, o que mudou em `docs/testes/marco-03.md` e que a etapa aguarda validação do marco; sem listar arquivos).
