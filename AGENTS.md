# AGENTS.md — regras para agentes

Este arquivo vale para qualquer agente de IA que trabalhe no `promptador-html`. O estado atual do
projeto está em `PROGRESS.md`; o histórico cronológico, apenas para consulta, em
`docs/historico.md`. O produto, as interfaces, a arquitetura e os requisitos aprovados estão em
`docs/01` a `docs/04`. Não invente requisitos nem antecipe funcionalidades de etapas futuras.

## 1. Projeto

Página HTML única, offline, para compor prompts estruturados em sessões de título + conteúdo. O
título vira uma tag HTML; o botão de copiar gera os blocos na ordem visual. Stack: HTML5, CSS3 e
JavaScript ES2022 vanilla, sem framework.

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
- `scripts/build.mjs` é ESM, lê os fontes, embute CSS/JS, calcula hashes SHA-256 e injeta a CSP em
  `dist/index.html` e `dist/promptador.html`; os artefatos devem ser idênticos e o build
  determinístico.
- `dist/` é gerado e ignorado pelo Git. Nunca edite `dist/` à mão.
- O estado persistido usa a chave `promptador-html:state:v1` e o formato versionado de
  `docs/03-arquitetura.md`. A tag é sempre derivada do título; não a persista.

## 4. Segurança

- Não exponha segredos, tokens, credenciais ou dados pessoais em código, logs, testes, docs ou
  commits.
- O app não faz requisições de rede: proibidos `fetch`, `XMLHttpRequest`, `WebSocket`,
  `sendBeacon`, CDNs, fontes ou imagens externas e telemetria.
- Conteúdo do usuário é renderizado com `textContent`/`value`. Use `innerHTML` apenas com conteúdo
  estático aprovado; nunca com dados do usuário.
- Não use `eval`, `new Function`, `document.write`, `outerHTML`, `insertAdjacentHTML`, atributos
  de evento inline (`onclick` etc.) ou `style=""` inline no HTML.
- A CSP do artefato não pode conter `unsafe-inline` nem `unsafe-eval`.
- Links, se existirem, devem ser locais ou explicitamente aprovados; o padrão é nenhum.
- Ao lidar com dados corrompidos, faça parsing defensivo, limite formatos e nunca confie no JSON
  do `localStorage`.

## 5. Testes e qualidade

- Escreva/atualize testes automatizados para cada comportamento de domínio, persistência, build e
  segurança tocado pela etapa.
- Nunca desative, ignore, pule ou enfraqueça testes e gates, nem commite com gate falhando. Se um
  gate falhar, corrija a causa ou pare e peça decisão.
- Não adicione dependências sem aprovação. O runtime deve continuar com zero dependências.
- O agente não aprova o próprio trabalho. M1 e M2 só fecham com o roteiro humano aplicado e o
  "aprovado" registrado na tabela de validações do `PROGRESS.md`.
- Verificação final pelo modelo é opcional, **não recomendada** e só pode ocorrer por pedido
  explícito do usuário. Se acontecer, registre na tabela de validações do `PROGRESS.md` que foi
  feita pelo modelo e que não é recomendada. Nunca adote isso por conta própria.
- Revisões independentes rodam em contexto limpo, listam achados por prioridade e **não corrigem
  nada sem aprovação**.

## 6. Estado e histórico

- `PROGRESS.md` guarda só o estado atual e ponteiros: porte, fase e etapa atuais, próximo passo,
  pendências abertas, decisões em uma linha com link para o ADR ou documento, e a tabela de
  validações (fase, entrega, quem validou, data). Atualize substituindo: remova o que ficou
  obsoleto e resolva contradições. Nunca registre nele hashes de arquivos, IDs de execução de CI,
  contagem de testes, lista de arquivos alterados nem detalhes de implementação. Isso fica no
  commit, no CI e no código.
- `docs/historico.md` é um registro cronológico curto: 2 a 4 linhas por etapa concluída com o que
  foi entregue, o commit e a data. Serve só para consulta; não leia na abertura da sessão.
- Ao fim de cada execução, substitua o estado em `PROGRESS.md`, acrescente a entrada curta em
  `docs/historico.md`, faça o commit conforme a regra de Git e entregue o relatório curto.
- Os prompts de etapa também exigem a atualização de `docs/historico.md` ao final.

## 7. Fluxo de trabalho

1. Leia `PROGRESS.md`, `docs/05-qualidade-e-testes.md` e `docs/06-plano-de-etapas.md`; confirme a
   fase/etapa atual e a aprovação da etapa anterior. Não leia `docs/historico.md` na abertura.
2. Confirme que a árvore está limpa e crie/alterne para a branch `etapa-NN` a partir da base
   aprovada. Se houver alterações alheias ou a base não contiver a etapa anterior, pare e peça
   decisão.
3. Trabalhe apenas no escopo da etapa aprovada; não altere nada fora dele.
4. Atualize testes e documentação afetada.
5. Rode `npm run ci`.
6. Atualize `PROGRESS.md` substituindo o conteúdo (estado atual e ponteiros, conforme §6) e
   acrescente a entrada curta da etapa em `docs/historico.md` antes do commit final.
7. Faça commits pequenos e coerentes na branch da etapa, em pt-BR e no padrão Conventional
   Commits, citando os IDs de requisitos; o commit final inclui o `PROGRESS.md` e o
   `docs/historico.md` atualizados.
8. Confirme `git status --short` vazio e informe a branch e o hash curto do commit final.
9. Pare e apresente o relatório curto da etapa (resumo, requisitos cobertos, gates, branch/commit
   e pendências); não avance sem "aprovado".

Commits locais de implementação são autorizados apenas no escopo da etapa e na branch
`etapa-NN`, conforme o prompt da etapa. Ajustes de documentação/processo podem ser commitados na
branch corrente, sem push. Pushes, merges, rebases, tags e force-push só quando o usuário pedir;
a integração da branch é decisão dele.

## 8. Política de testes

- O agente escreve e roda testes automatizados em cada etapa e só a declara pronta com todos os
  gates passando; nenhum teste existente pode ser removido, desativado ou enfraquecido para passar.
- Nos marcos, o agente confere o roteiro de teste humano, informa o que mudou nele e para até o
  "aprovado" do usuário.
- O modelo nunca valida um marco sozinho: a verificação final pelo modelo só ocorre se o usuário
  pedir explicitamente e é registrada como "não recomendada". Detalhes em
  [docs/05-qualidade-e-testes.md](docs/05-qualidade-e-testes.md).
