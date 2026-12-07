# 05 — Qualidade, testes e segurança: promptador-html

- **Versão:** 1.1 (aprovada; ajuste de processo em 2026-12-07)
- **Data:** 2026-12-06; ajuste de processo em 2026-12-07
- **Status:** aprovada (Fase 5); v1.1 atualiza o registro de estado e o relatório final, sem alterar gates.
- **Referências:** `docs/01-especificacao.md`, `docs/02-interfaces.md`, `docs/03-arquitetura.md`, `docs/04-tecnologias.md`

## 1. Princípios

- Ajustar os gates ao porte **Pequeno**: rápidos, automatizáveis e sem cerimônia desnecessária.
- **CI é a fonte de verdade.** Hooks locais são conveniência; podem ser contornados, o CI não.
- Nenhum gate pode ser desativado, enfraquecido ou ignorado para "fazer passar". Se um gate falhar, corrige-se a causa ou se para e pede decisão.
- Testes automatizados cobrem o domínio e os artefatos; a UI é validada por **roteiro humano nos marcos**, conforme a política do projeto.
- Segurança por padrão: sem rede, sem terceiros, sem `innerHTML` com dados do usuário e com CSP restritiva no artefato publicado.

## 2. Quality gates globais

| Gate                           | Ferramenta / comando                          | Onde roda             | Obrigatório                          |
| ------------------------------ | --------------------------------------------- | --------------------- | ------------------------------------ |
| Lint de JavaScript             | ESLint — `npm run lint`                       | local, pre-commit, CI | Sim                                  |
| Formatação                     | Prettier — `npm run format:check`             | local, pre-commit, CI | Sim                                  |
| Testes automatizados           | `node:test` — `npm test`                      | local, pre-commit, CI | Sim                                  |
| Build do HTML único            | `npm run build`                               | CI                    | Sim                                  |
| Verificação integrada          | `npm run ci` (lint + format + testes + build) | local, CI             | Sim                                  |
| Dependências vulneráveis       | `npm audit --audit-level=high`                | CI                    | Sim                                  |
| Segredos                       | gitleaks (GitHub Action)                      | CI                    | Sim                                  |
| Atualização de dependências    | Dependabot (npm e GitHub Actions)             | GitHub                | Recomendado                          |
| Publicação                     | GitHub Actions → GitHub Pages, após os gates  | `main`                | Sim (quando o Pages estiver ativo)   |
| Checagem de tipos estática     | —                                             | —                     | **Não nesta versão** (ver §3)        |
| Testes de UI/E2E automatizados | —                                             | —                     | **Não nesta versão** (ver §3)        |
| Cobertura mínima obrigatória   | —                                             | —                     | **Não**; relatório opcional (ver §3) |

Comandos previstos no `package.json`:

```json
{
  "scripts": {
    "lint": "eslint .",
    "format": "prettier --write .",
    "format:check": "prettier --check .",
    "test": "node --test",
    "test:coverage": "node --test --experimental-test-coverage",
    "build": "node scripts/build.mjs",
    "ci": "npm run lint && npm run format:check && npm test && npm run build",
    "hooks:install": "node scripts/install-hooks.mjs"
  }
}
```

- `npm run ci` é o gate local completo de código (sem auditoria de rede e sem gitleaks, que exigem rede/ferramenta externa e rodam no CI).
- `dist/` é gerado; não é commitado. O CI publica o artefato.
- `.prettierignore` cobre `dist/`, `node_modules/` e `package-lock.json`; o ESLint ignora `dist/` e `node_modules/`.

## 3. O que fica conscientemente fora dos gates

| Item                                      | Por que fica fora                                                                                                                                                              | Risco assumido / mitigação                                                                                                 |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| Checagem de tipos com TypeScript/`tsc`    | O projeto é JavaScript vanilla pequeno; o ADR-004 optou por JSDoc e testes. Adicionar `tsc` criaria uma etapa e uma dependência de desenvolvimento sem necessidade comprovada. | Erros de tipo podem escapar; mitigados por testes de domínio, JSDoc e revisão independente. Reavaliar se o código crescer. |
| Testes de UI/E2E (Playwright etc.)        | Exigem navegador, dependência pesada e manutenção; o fluxo é pequeno e será coberto por roteiro humano.                                                                        | Regressões visuais/interação podem escapar; mitigadas por roteiro detalhado e revisão.                                     |
| Cobertura mínima numérica                 | Uma métrica isolada não garante qualidade; o custo de configurar e manter `c8`/threshold não se justifica.                                                                     | Funções críticas têm casos tabelados obrigatórios (§5); `npm run test:coverage` fica disponível para inspeção.             |
| Benchmark de performance                  | O critério é qualitativo (< 1 s e 50 sessões); verificação manual no marco.                                                                                                    | Regressão extrema seria percebida no roteiro.                                                                              |
| Threat model formal                       | A superfície é uma página estática sem backend, sem rede e sem autenticação; um checklist dirigido é proporcional.                                                             | Ameaças principais cobertas em §6.                                                                                         |
| Prompt dedicado de auditoria de segurança | Reservado a projetos grandes pela política do projeto; este é Pequeno.                                                                                                         | Checklist de segurança em cada marco + revisão independente.                                                               |

## 4. Estratégia de testes (política do projeto)

1. **Testes de desenvolvimento (agente):** a cada etapa, o agente escreve/atualiza testes automatizados, executa os gates e corrige antes de entregar. TDD é usado quando fizer sentido (domínio e persistência).
2. **Testes humanos (padrão em todo marco):** ao fim de cada marco, o agente para, entrega um roteiro com passos, dados e resultados esperados, e aguarda o "aprovado" do usuário. O marco só fecha com essa aprovação registrada na tabela de validações do `PROGRESS.md`.
3. **Verificação final pelo modelo (opcional e NÃO recomendada):** só se o usuário pedir explicitamente. Nesse caso, avisar uma vez que o modelo valida o próprio trabalho e perde falhas de uso real; registrar na tabela de validações do `PROGRESS.md` "verificação final feita pelo modelo (não recomendada)". **Não será adotada por iniciativa do agente.**
4. **Prompts de revisão independente:** rodam em contexto limpo, após os marcos, e listam achados por prioridade. **Não corrigem nada sem aprovação do usuário.** O prompt fica em `docs/prompts/revisao.md` (Fase 8). Não há prompt dedicado de auditoria de segurança nesta versão (porte Pequeno).

## 5. Testes automatizados

### 5.1 Estrutura

```text
tests/
├── domain.test.js        # slugify, buildOutput, uniqueTitles, reorderById, tema
├── persistence.test.js   # load/save, validação, corrupção, quota
├── build.test.js         # artefato dist, CSP, inlining, determinismo
├── security.test.js      # varredura estática de sinks/redes no código
└── helpers/
    └── fake-storage.js   # storage em memória, inclusive com falhas
```

- Testes em CommonJS (`require`) para os módulos UMD-lite; `scripts/build.mjs` é importado dinamicamente como ESM.
- `node --test` descobre `tests/**/*.test.js`.
- Nenhum teste depende de rede, navegador ou `localStorage` real.

### 5.2 `slugify` — casos obrigatórios

| Entrada                   | Saída esperada                           |
| ------------------------- | ---------------------------------------- |
| `Vaga 1`                  | `vaga_1`                                 |
| `A seguir`                | `a_seguir`                               |
| `Ação & Reação`           | `acao_reacao`                            |
| `1º Passo`                | `s_1_passo`                              |
| `Pós-venda`               | `posvenda`                               |
| `  Múltiplos   espaços  ` | `multiplos_espacos`                      |
| `A__B`                    | `a_b`                                    |
| `123`                     | `s_123`                                  |
| `s_1`                     | `s_1`                                    |
| `Añejo`                   | `anejo`                                  |
| `A - B`                   | `a_b`                                    |
| `A/B`                     | `ab`                                     |
| `A.B`                     | `ab`                                     |
| `A:B`                     | `ab`                                     |
| `Café`                    | `cafe`                                   |
| `Açúcar`                  | `acucar`                                 |
| `!!!`                     | `` (vazio)                               |
| `""` / `"   "`            | `` (vazio)                               |
| `"_vaga_"`                | `vaga` _(ajuste proposto — ver §11)_     |
| `"___"`                   | `` (vazio) _(ajuste proposto — ver §11)_ |

Regras cobertas: NFD/acentos, minúsculas, remoção de não-ASCII/pontuação, espaços → `_`, colapso de `_`, `s_` para dígito inicial e rejeição de slug vazio.

### 5.3 `buildOutput` — casos obrigatórios

| Cenário                                       | Resultado esperado                                            |
| --------------------------------------------- | ------------------------------------------------------------- |
| Nenhuma sessão                                | `""`                                                          |
| Uma sessão com conteúdo                       | bloco `<tag>`, conteúdo e `</tag>`                            |
| Duas ou mais sessões                          | blocos na ordem, separados por exatamente uma linha em branco |
| Sessão com conteúdo vazio/só espaços          | omitida                                                       |
| Sessão com título de slug vazio               | omitida (defensivo)                                           |
| Conteúdo com espaços/quebras nas extremidades | aparado nas extremidades, quebras internas preservadas        |
| Conteúdo com `<script>alert(1)</script>`      | copiado literalmente, sem escaping                            |
| Títulos repetidos                             | tags repetidas, ambas presentes                               |
| Sessão colapsada                              | incluída normalmente                                          |
| Conteúdo com linhas em branco internas        | preservadas                                                   |
| Saída final                                   | sem newline no fim                                            |

### 5.4 `uniqueTitles` e `reorderById`

- `uniqueTitles`: ordem de primeira aparição; remove duplicatas sem diferenciar maiúsculas/minúsculas; mantém a grafia da primeira ocorrência; ignora títulos vazios.
- `reorderById`: mover para o início, meio e fim; índice igual ao atual; id inexistente; índice fora do intervalo (clamp); array vazio; **não muta** o array original.

### 5.5 Persistência

- `loadState(storage)`:
  - chave ausente → estado padrão (`version: 1`, `theme: null`, `sessions: []`), sem aviso;
  - JSON válido → estado carregado;
  - `getItem` lançando `SecurityError` → estado padrão + aviso;
  - JSON inválido, `version` desconhecida ou topo inválido → estado padrão + aviso;
  - sessão com campo ausente/tipo errado → descartada; válidas preservadas + aviso;
  - `theme` inválido → `null`; `collapsed` não booleano → `false` (normalização sem aviso);
  - título com slug vazio → sessão descartada.
- `saveState(storage, state)`:
  - grava a chave `promptador-html:state:v1` com JSON versionado e sem a tag derivada;
  - `QuotaExceededError` e `SecurityError` → retorno de falha sem lançar exceção; o app avisa e mantém o estado em memória;
  - a próxima alteração tenta gravar novamente.
- Testes usam `tests/helpers/fake-storage.js`; nenhum acesso ao `localStorage` real.

### 5.6 Build e CSP

`build.test.js` gera o artefato em diretório temporário e verifica:

- `dist/index.html` e `dist/promptador.html` existem e têm conteúdo idêntico;
- CSS e os três módulos JS estão inlinados, na ordem `domain` → `persistence` → `app`;
- não há `<script src=`, `<link rel="stylesheet" href=` nem URLs `http(s)://` no artefato;
- a meta CSP está presente e **não** contém `unsafe-inline`;
- os hashes SHA-256 de `script-src` e `style-src` conferem com o conteúdo inline;
- não há sequência `</script>` ou `</style>` indevida dentro dos blocos inline;
- o build é determinístico (mesma entrada → mesma saída).

### 5.7 Varredura estática de segurança

`security.test.js` lê `index.html`, `styles.css` e `src/*.js` e falha se encontrar:

- `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`;
- `eval(`, `new Function`;
- `fetch(`, `XMLHttpRequest`, `WebSocket`, `sendBeacon`;
- `http://` ou `https://`;
- atributos de evento inline (`onclick=`, `onload=` etc.) no HTML;
- `@import` ou `url(http...)` no CSS.

É uma proteção contra regressões acidentais, não uma prova de segurança; a revisão e o roteiro humano complementam.

## 6. Segurança

### 6.1 Superfície e ameaças principais

| Ameaça                   | Vetor                                                 | Mitigação                                                                                                                |
| ------------------------ | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| XSS                      | Conteúdo/título malicioso renderizado como HTML       | `textContent`/`value` sempre; proibição de `innerHTML`; teste estático; CSP com hash                                     |
| Exfiltração de dados     | Requisição de rede acidental ou dependência maliciosa | Sem rede, sem CDNs/webfonts, CSP `connect-src 'none'`, zero deps de runtime, teste estático                              |
| Vazamento local          | `localStorage` legível por scripts da mesma origem    | Sem scripts de terceiros; dados não saem do navegador; usuário ciente de que o armazenamento é local e não criptografado |
| Supply chain             | Dependência de desenvolvimento comprometida           | `package-lock.json`, `npm ci`, `npm audit`, Dependabot, revisão de novas deps                                            |
| Segredo no repositório   | Commit acidental                                      | Sem segredos no projeto; `.gitignore`; gitleaks no CI                                                                    |
| Clipboard                | Permissão negada ou API ausente                       | Fallback `textarea`/`execCommand`; feedback de erro; cópia só por gesto do usuário                                       |
| Perda/corrupção de dados | JSON inválido, quota, limpeza do navegador            | Validação, estado vazio com aviso, falha de quota não bloqueante; documentar que não há exportação no MVP                |

Não há backend, autenticação, banco, upload, cookies, telemetria ou integrações externas. O risco residual concentra-se em XSS, engenharia social e perda local de dados.

### 6.2 CSP do artefato

O build injeta no `<head>` de `dist/index.html` e `dist/promptador.html`:

```text
default-src 'none';
script-src 'sha256-<hash-do-JS>';
style-src 'sha256-<hash-do-CSS>';
img-src data:;
font-src 'none';
connect-src 'none';
media-src 'none';
object-src 'none';
frame-src 'none';
base-uri 'none';
form-action 'none'
```

- Hashes SHA-256 calculados pelo build para o conteúdo exato do único `<script>` e do único `<style>`; sem `'unsafe-inline'`.
- Sem atributos de evento inline (`onclick`) e sem `style=""` inline, para não exigir exceções.
- `frame-ancestors` não é suportado em meta CSP; não é usado. O Pages não permite cabeçalhos customizados; o risco de framing é aceito e documentado.
- O `index.html` de desenvolvimento usa scripts externos e não recebe essa CSP; o artefato de distribuição é o `dist/`.

### 6.3 Renderização e conteúdo do usuário

- Títulos e conteúdos são exibidos via `textContent` e `value`; nunca interpretados como HTML.
- A saída copiada é texto literal (RF-11); não é injetada na página.
- Teste manual inclui `<script>alert(1)</script>` e `<img src=x onerror=alert(1)>` no título/conteúdo: devem aparecer como texto e não executar.
- Nenhum link, `href`, `src` ou `iframe` é criado a partir de dados do usuário.

### 6.4 Dados locais

- Chave única `promptador-html:state:v1`; JSON legível no DevTools.
- Sem criptografia; o usuário deve saber que o conteúdo fica no navegador e pode ser perdido ao limpar dados.
- `file://` e Pages são origens diferentes: os dados não migram automaticamente.
- Sem exportação/importação no MVP; documentado no README (Fase 7).

### 6.5 Clipboard

- Cópia apenas por ação explícita do usuário.
- Tentativa com `navigator.clipboard.writeText`; fallback com `textarea` temporário e `document.execCommand('copy')`.
- Sucesso → "Copiado!" por ~2 s; falha → mensagem de erro não bloqueante.
- Testar em `file://` e no Pages (HTTPS), nos navegadores-alvo.

### 6.6 Cadeia de suprimentos e segredos

- Zero dependências de runtime; devDependencies restritas a ESLint e Prettier.
- `package-lock.json` commitado; CI usa `npm ci`.
- `npm audit --audit-level=high` no CI; Dependabot semanal para npm e Actions.
- gitleaks no CI com histórico completo (`fetch-depth: 0`); GitHub secret scanning/push protection recomendados no repositório público.
- `.env` não é necessário; `.gitignore` cobre `.env*`, `node_modules/` e `dist/`.

### 6.7 Checklist de segurança por marco

- [ ] Nenhuma requisição de rede no DevTools (Network vazio, exceto o documento).
- [ ] CSP presente no `dist/`, sem violações no console.
- [ ] `<script>` e `<img onerror>` de teste não executam.
- [ ] `localStorage` contém apenas a chave e o JSON esperados; nenhum segredo.
- [ ] Corrupção do `localStorage` gera estado vazio + aviso.
- [ ] Cópia funciona e o fallback/erro é exibido quando bloqueado.
- [ ] `npm audit` e gitleaks verdes no CI.
- [ ] Pages em HTTPS, sem conteúdo misto.
- [ ] Nenhuma dependência nova sem aprovação.

## 7. CI, pre-commit e publicação

### 7.1 CI (GitHub Actions)

Fluxo:

```text
push/PR → quality (lint, format, test, build, audit, gitleaks)
                     │
                     └─ artifact dist/ ──► deploy (somente main) → GitHub Pages
```

- `quality`: Node 22, `npm ci`, `npm run ci`, `npm audit --audit-level=high`, gitleaks. Upload de `dist/` como artifact.
- `deploy`: `needs: quality`, somente em push para `main`; permissões `pages: write` e `id-token: write`; ambiente `github-pages`; concorrência `pages` sem cancelar em andamento; ações oficiais de Pages.
- Nenhum segredo extra: `GITHUB_TOKEN`.
- Ativar o Pages em **Settings → Pages → Source: GitHub Actions** (Fase 7).
- Recomendado: proteção de branch em `main` exigindo o check de CI.

### 7.2 Pre-commit

- Hook nativo em `.githooks/pre-commit`, instalado por `npm run hooks:install` (configura `core.hooksPath`).
- Executa `npm run lint`, `npm run format:check` e `npm test` (os testes incluem build e segurança).
- Não roda `npm audit`/gitleaks (rede/ferramenta externa); o CI cobre.
- Pode ser contornado com `--no-verify`; agentes não devem fazer isso. O CI é a barreira final.
- O README (Fase 7) instrui a instalar os hooks após clonar.

### 7.3 Dependabot

- `.github/dependabot.yml`: npm (semanal) e GitHub Actions (semanal).
- PRs do Dependabot passam pelos mesmos gates; atualizações só são aceitas com CI verde e revisão.

## 8. Teste humano nos marcos

### 8.1 Template do roteiro

Cada marco terá um roteiro em `docs/testes/marco-NN.md` (gerado na Fase 6) com:

- **Identificação:** marco, data, commit, executor.
- **Ambiente:** sistema, navegador(es), origem (`file://` e URL do Pages).
- **Dados de teste:** títulos e conteúdos definidos, incluindo casos-limite e conteúdo malicioso.
- **Passos:** tabela `# | ação | resultado esperado | OK? | observações`.
- **Checklist de segurança:** §6.7.
- **Checklist visual/acessibilidade:** temas, contraste, foco, estados, layout, zoom.
- **Resultado:** aprovado / ajustes; quem validou e data.

### 8.2 Critérios mínimos por marco

- Fluxos J-01…J-05 da especificação executados.
- Build `dist/` aberto por `file://` e pelo Pages.
- Chrome/Edge e Firefox recentes (Safari best-effort).
- 50 sessões sem degradação perceptível; carregamento < 1 s.
- Nenhuma requisição de rede.
- Aprovação explícita do usuário; registro na tabela de validações do `PROGRESS.md`.

## 9. Definição de pronto (global)

Uma etapa só é considerada concluída quando:

- [ ] Os requisitos da etapa estão implementados e nenhum comportamento fora do escopo foi alterado.
- [ ] Testes automatizados novos/atualizados cobrem o comportamento; todos passam.
- [ ] `npm run ci` passa (lint, formatação, testes, build).
- [ ] Nenhum gate foi desativado/enfraquecido; nenhuma dependência nova sem aprovação.
- [ ] Nenhum segredo ou dado sensível foi adicionado.
- [ ] `PROGRESS.md` foi substituído (estado atual e ponteiros) e `docs/historico.md` recebeu a entrada da etapa.
- [ ] Em marco: roteiro humano executado, checklist de segurança/visual conferido e "aprovado" registrado.

O relatório final da etapa deve ser curto: resumo, requisitos cobertos, gates, branch/commit e pendências; detalhes ficam no commit e no CI.

## 10. Riscos de qualidade e mitigação

| Risco                                              | Probabilidade | Impacto | Mitigação                                          |
| -------------------------------------------------- | ------------- | ------- | -------------------------------------------------- |
| Regressão de UI não capturada por testes unitários | Média         | Médio   | Roteiro humano detalhado + revisão independente    |
| Bug de drag-and-drop                               | Média         | Médio   | Testes da função pura + roteiro manual             |
| Clipboard bloqueado em `file://`                   | Média         | Baixo   | Fallback + teste nas duas origens                  |
| CSP quebrar após mudança no build                  | Baixa         | Alto    | `build.test.js` recalcula e compara hashes         |
| Corrupção/quota do `localStorage`                  | Baixa         | Médio   | Testes com storage falso + aviso na UI             |
| Vulnerabilidade em devDependency                   | Baixa         | Médio   | `npm audit` + Dependabot                           |
| Segredo commitado                                  | Baixa         | Alto    | gitleaks + `.gitignore` + repositório sem segredos |
| Ausência de checagem de tipos                      | Média         | Baixo   | JSDoc, testes e revisão                            |
| Pages indisponível no plano/repositório            | Baixa         | Médio   | Ativar na Fase 7; uso local continua               |

## 11. Achado da Fase 5 — slug com `_` nas extremidades (aprovado)

Os testes revelaram uma lacuna na RF-08: `slugify("___")` resultava em `"_"` e `slugify("_vaga_")` em `"_vaga_"`. Um slug começando com `_` não forma uma tag HTML válida (`<_>` é interpretado como texto, não como tag), o que contraria o objetivo de gerar tags.

**Ajuste aprovado (D-015/P-08):**

- Após colapsar `_` repetidos, remover `_` do início e do fim do slug.
- Se o resultado ficar vazio, o título é inválido (RF-08).
- Exemplos: `"_vaga_"` → `"vaga"`; `"___"` → vazio (rejeitado); `"A__B"` → `"a_b"`.
- Títulos são aparados nas extremidades ao serem salvos (para exibição e sugestões).

Aplicado em `docs/01-especificacao.md` (RF-08, v1.1) e `docs/03-arquitetura.md` (regra 4 de `slugify`, v1.1); os testes de §5.2 refletem o comportamento aprovado.

## 12. Pendências

- [ ] Fase 7: criar workflows, hook, Dependabot e ativar o Pages.
- [ ] Fase 6: definir os marcos e gerar os roteiros `docs/testes/marco-NN.md`.
