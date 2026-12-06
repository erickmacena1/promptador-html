# AGENTS.md — regras para agentes

Este arquivo vale para qualquer agente de IA que trabalhe no `promptador-html`. Leia também
`PROGRESS.md`, `docs/05-qualidade-e-testes.md` e `docs/06-plano-de-etapas.md` antes de começar.

## 1. Projeto

Página HTML única, offline, para compor prompts estruturados em sessões de título + conteúdo. O
título vira uma tag HTML; o botão de copiar gera os blocos na ordem visual. Stack: HTML5, CSS3 e
JavaScript ES2022 vanilla, sem framework e sem dependências de runtime. O build zero-dependência
embute CSS/JS em `dist/index.html` e `dist/promptador.html`, com CSP por hashes.

O produto, as interfaces, a arquitetura e os requisitos aprovados estão em `docs/01` a `docs/04`.
Não invente requisitos nem antecipe funcionalidades de etapas futuras.

## 2. Comandos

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

O CI é a fonte de verdade. O hook de pre-commit é conveniência local, não substitui o CI.

## 3. Estrutura e invariantes

- `index.html` e `styles.css` são o shell de desenvolvimento.
- `src/domain.js`: funções puras e testáveis; sem DOM, `localStorage` ou efeitos colaterais.
- `src/persistence.js`: leitura/gravação e validação do estado; recebe o storage por injeção.
- `src/app.js`: estado em memória, renderização e eventos.
- `src/*.js` são scripts clássicos com UMD-lite para funcionar em `file://` e nos testes Node.
  Não use `import`/`export` ES modules nesses arquivos.
- `scripts/build.mjs` é ESM, lê os fontes, embute CSS/JS, calcula hashes SHA-256 e injeta a CSP.
- `dist/` é gerado e ignorado pelo Git. Nunca edite `dist/` à mão.
- O estado persistido usa a chave `promptador-html:state:v1` e o formato versionado de
  `docs/03-arquitetura.md`. A tag é sempre derivada do título; não a persista.
- Conteúdo do usuário é renderizado com `textContent`/`value`. Use `innerHTML` apenas se houver
  uma razão aprovada e conteúdo estático; nunca com dados do usuário.
- O app não faz requisições de rede. Não adicione `fetch`, `XMLHttpRequest`, `WebSocket`,
  `sendBeacon`, CDNs, fontes externas, imagens remotas ou telemetria.

## 4. Segurança

- Não exponha segredos, tokens, credenciais ou dados pessoais em código, logs, testes, docs ou
  commits.
- Não use `eval`, `new Function`, `document.write`, `outerHTML`, `insertAdjacentHTML`, atributos
  de evento inline (`onclick` etc.) ou `style=""` inline no HTML.
- A CSP do artefato não pode conter `unsafe-inline` nem `unsafe-eval`.
- Links, se existirem, devem ser locais ou explicitamente aprovados; o padrão é nenhum.
- Ao lidar com dados corrompidos, faça parsing defensivo, limite formatos e nunca confie no JSON
  do `localStorage`.

## 5. Testes e qualidade

- Escreva/atualize testes automatizados para cada comportamento de domínio, persistência, build e
  segurança tocado pela etapa.
- Nunca desative, ignore, pule ou enfraqueça testes e gates para "fazer passar". Se um gate falhar,
  corrija a causa ou pare e peça decisão.
- Não adicione dependências sem aprovação. O runtime deve continuar com zero dependências.
- Rode `npm run ci` antes de declarar uma etapa concluída.
- Testes humanos são o padrão nos marcos. O agente não aprova o próprio trabalho: pare ao fim de
  cada etapa e peça aprovação; M1 e M2 só fecham com o roteiro humano aplicado e "aprovado"
  registrado em `PROGRESS.md`.
- Verificação final pelo modelo é opcional, **não recomendada** e só pode ocorrer por pedido
  explícito do usuário. Se acontecer, registre em `PROGRESS.md` que foi feita pelo modelo e que não
  é recomendada. Nunca adote isso por conta própria.
- Revisões independentes rodam em contexto limpo, listam achados por prioridade e **não corrigem
  nada sem aprovação**.

## 6. Fluxo de trabalho

1. Leia `PROGRESS.md` e confirme a fase/etapa atual e a aprovação da etapa anterior.
2. Confirme que a árvore está limpa e crie/alterne para a branch `etapa-NN` a partir da base
   aprovada. Se houver alterações alheias ou a base não contiver a etapa anterior, pare e peça
   decisão.
3. Trabalhe apenas no escopo da etapa aprovada.
4. Atualize testes e documentação afetada.
5. Rode os gates e o build.
6. Atualize `PROGRESS.md` (fase, etapa, decisões, premissas, pendências e validações) antes do
   commit final.
7. Faça commits pequenos e coerentes na branch da etapa, em pt-BR e no padrão Conventional
   Commits, citando os IDs de requisitos. Nunca commite com gate falhando nem desative testes
   para passar. O commit final deve incluir o `PROGRESS.md` atualizado.
8. Confirme `git status --short` vazio e informe a branch e o hash curto do commit final.
9. Pare e apresente o relatório da etapa; não avance sem "aprovado".

Commits locais de implementação são autorizados apenas no escopo da etapa e na branch
`etapa-NN`, conforme o prompt da etapa. Ajustes de documentação/processo podem ser commitados na
branch corrente, sem push. Pushes, merges, rebases, tags e force-push só quando o usuário pedir;
a integração da branch é decisão dele. Não inclua segredos em commits.

## 7. Definição de pronto

- [ ] Escopo da etapa implementado; nada fora do escopo alterado.
- [ ] Branch `etapa-NN` criada a partir da base aprovada; commits convencionais citando
      requisitos.
- [ ] Testes novos/atualizados e `npm run ci` verde.
- [ ] Build determinístico, artefatos idênticos, CSP válida, sem recursos externos.
- [ ] Nenhuma dependência nova sem aprovação; nenhum gate enfraquecido.
- [ ] `PROGRESS.md` atualizado e relatório apresentado.
- [ ] Árvore de trabalho limpa e hash do commit final informado.
- [ ] Nenhum push, merge ou rebase realizado sem pedido explícito.
- [ ] Aprovação do usuário (e roteiro humano, quando for marco).

## 8. Proibições

- Expor segredos.
- Alterar fora do escopo da etapa.
- Adicionar dependências sem aprovação.
- Desativar ou enfraquecer testes e gates para "fazer passar".
