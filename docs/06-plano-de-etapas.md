# 06 — Plano de etapas: promptador-html

- **Versão:** 1.1 (aprovada; ajuste de processo em 2026-12-07)
- **Data:** 2026-12-06; ajuste de processo em 2026-12-07
- **Status:** aprovada (Fase 6); v1.1 atualiza o registro de estado e o relatório final, sem alterar etapas ou requisitos.
- **Referências:** `docs/01-especificacao.md` v1.2, `docs/02-interfaces.md` v1.0, `docs/03-arquitetura.md` v1.1, `docs/04-tecnologias.md` v1.1, `docs/05-qualidade-e-testes.md` v1.1

## 1. Premissas do plano

- Porte **Pequeno**: poucas etapas, cada uma com escopo fechado e entrega verificável.
- A **Etapa 0** é a preparação da Fase 7; as etapas 1–4 são a execução (Fase 9).
- O agente executa os gates em toda etapa e **para ao fim de cada etapa** para o usuário aprovar a continuação.
- Cada etapa roda em uma branch `etapa-NN`, com commits locais convencionais citando requisitos; o agente não faz push, merge nem rebase. Ao fim, a árvore fica limpa, `PROGRESS.md` é substituído pelo estado atual, `docs/historico.md` recebe a entrada curta da etapa e o hash do commit final é informado no relatório.
- Os **marcos** M1 e M2 exigem roteiro de teste humano e "aprovado" registrado na tabela de validações do `PROGRESS.md`.
- Nenhuma etapa altera requisitos, adiciona dependências ou enfraquece gates sem aprovação.
- O plano pode ser ajustado durante a execução; mudanças são registradas em `PROGRESS.md` e nos documentos afetados.

## 2. Visão geral

| Etapa | Nome                     | Entrega principal                                            | Marco                     |
| ----- | ------------------------ | ------------------------------------------------------------ | ------------------------- |
| 0     | Preparação (Fase 7)      | Repositório, tooling, CI, esqueleto e Pages                  | Validação da Fase 7       |
| 1     | Domínio e build          | Funções puras, testes, build com CSP                         | —                         |
| 2     | Sessões, saída e cópia   | App utilizável em memória, sem persistência/tema/reordenação | **M1 — Núcleo navegável** |
| 3     | Persistência e tema      | Autosave, restauração, tema e resiliência                    | —                         |
| 4     | Reordenação e acabamento | Drag-and-drop, acessibilidade, polimento e Pages             | **M2 — MVP completo**     |

Fluxo: `E0 → E1 → E2 → M1 → E3 → E4 → M2 → revisão/retrospectiva`.

## 3. Etapas em detalhe

### Etapa 0 — Preparação do projeto (Fase 7)

**Objetivo:** deixar o repositório pronto para receber o app, com todos os gates funcionando.

**Escopo**

- `git init`, `.gitignore`, estrutura de pastas e arquivos de configuração.
- `package.json`, `package-lock.json`, ESLint, Prettier, `.prettierignore`.
- `scripts/build.mjs` (esqueleto funcional) e `scripts/install-hooks.mjs`.
- `index.html` e `styles.css` mínimos (cabeçalho e estado vazio, sem funcionalidades).
- `src/domain.js`, `src/persistence.js` e `src/app.js` como esqueletos exportáveis.
- Teste de fumaça do build e do shell.
- GitHub Actions: CI, gitleaks, auditoria e workflow de Pages; Dependabot.
- `AGENTS.md`, `README.md`, `PROGRESS.md`.
- Instalação dos hooks locais.

**Fora do escopo:** qualquer RF implementado, layout final, persistência real, DnD.

**Critérios de aceite**

- `npm ci`, `npm run ci` e `npm run build` passam localmente.
- `dist/index.html` e `dist/promptador.html` são gerados e abrem via `file://` mostrando o shell.
- Workflows e Dependabot criados; gitleaks/audit configurados.
- Hooks instalados e funcionando.
- Nenhuma dependência de runtime; devDependencies aprovadas.
- `AGENTS.md` contém as proibições e os comandos.

**Validação:** revisão do usuário ao fim da Fase 7; sem marco de UI. O Pages é ativado no repositório pelo usuário e o primeiro deploy é verificado assim que o remoto existir.

### Etapa 1 — Domínio e build

**Objetivo:** implementar o núcleo puro e o artefato único com CSP, sem UI funcional.

**Escopo**

- `src/domain.js`: `slugify`, `buildOutput`, `uniqueTitles`, `reorderById`, `resolveTheme`, `isValidTitle` (ou equivalente).
- `tests/domain.test.js` com os casos de `docs/05-qualidade-e-testes.md`.
- `scripts/build.mjs`: inlining de CSS e JS, CSP com hashes SHA-256, geração dos dois arquivos.
- `tests/build.test.js` e `tests/security.test.js`.
- Ajuste do shell para carregar os módulos e exibir o estado vazio.

**Fora do escopo:** interações de sessão, persistência, tema aplicado, DnD.

**Critérios de aceite**

- Todos os casos de `slugify` e `buildOutput` passam, incluindo o ajuste `_vaga_`/`___`.
- `buildOutput` não escapa conteúdo e não deixa newline final.
- Build gera artefatos idênticos, sem URLs externas, com CSP válida e sem `unsafe-inline`.
- `security.test.js` passa.
- `npm run ci` verde.

**Requisitos:** RF-05 (função de reordenação), RF-08, RF-09 (domínio), RF-10, RF-11; CS-02, CS-04; parte de RNF-01/05/06.

### Etapa 2 — Sessões, saída e cópia

**Objetivo:** entregar o app utilizável em memória: adicionar, editar, remover, colapsar, sugerir títulos e copiar a saída.

**Escopo**

- Estado em memória (`sessions`, `theme` ainda não aplicado).
- Barra de adição com título, `datalist` de sugestões e botão "Adicionar".
- Cartões com handle (sem DnD ainda), chevron de colapso, título editável, etiqueta da tag, botão remover e textarea de conteúdo.
- Validação de título na adição e edição; restauração do último título válido ao sair inválido.
- Confirmação nativa de remoção.
- Botão "Copiar resultado" com Clipboard API/fallback e feedback "Copiado!"/erro.
- Estado vazio e botão copiar desabilitado.
- Layout e identidade visual da Fase 2 (sem tema escuro ainda).

**Fora do escopo:** persistência, tema, reordenação por arrastar, acessibilidade final.

**Critérios de aceite**

- Roteiro **M1** executado e aprovado pelo humano.
- `npm run ci` verde; build e segurança continuam passando.
- Nenhuma requisição de rede; conteúdo malicioso não executa.
- Limitação conhecida e explícita: recarregar perde os dados; não há alternância de tema; não há reordenação.

**Requisitos:** RF-01, RF-02, RF-03, RF-04, RF-06, RF-07, RF-09, RF-15; CS-01 (parcial), CS-04, CS-05; parte de RNF-05/09.

### Etapa 3 — Persistência, tema e restauração

**Objetivo:** tornar o estado durável e resiliente, com tema claro/escuro.

**Escopo**

- `src/persistence.js`: `loadState`, `saveState`, validação/normalização, tolerância a JSON inválido, versão desconhecida, `SecurityError` e quota.
- Autosave com debounce (~300 ms) e restauração na inicialização.
- Tema inicial por `prefers-color-scheme`, alternância manual e persistência; aplicação antes da primeira pintura.
- Avisos não bloqueantes para dados corrompidos e falha de persistência.
- `tests/persistence.test.js` com storage falso.

**Fora do escopo:** DnD, polimento final, mudanças de escopo.

**Critérios de aceite**

- Testes de persistência passam (incluindo corrupção, quota e `SecurityError`).
- Estado restaurado após reload; tema persiste; dados corrompidos geram estado vazio + aviso.
- Nenhuma gravação a cada tecla (debounce).
- `npm run ci` verde.

**Requisitos:** RF-12, RF-13, RF-14; RNF-08; CS-03.

### Etapa 4 — Reordenação, acessibilidade e acabamento

**Objetivo:** completar o MVP com reordenação, sugestões consistentes, acessibilidade e publicação.

**Escopo**

- Drag-and-drop pelo handle, indicador de destino, cálculo do índice e persistência da ordem.
- Integração com `reorderById`; preservar ordem na saída e no reload.
- Revisão de sugestões de títulos (se necessário).
- Acessibilidade: rótulos, foco visível, ordem de tabulação, botões operáveis por teclado, contraste nos dois temas; DnD por mouse (toque fora do escopo).
- Performance percebida com 50 sessões; estado vazio; mensagens.
- Validação do build e do deploy no Pages; README final.
- Ajustes visuais finais dentro do escopo.

**Fora do escopo:** mobile, aninhamento, markdown, PWA, múltiplos prompts, import/export, undo.

**Critérios de aceite**

- Roteiro **M2** executado e aprovado pelo humano, em `file://` e no Pages (quando ativo).
- Ordem visual, saída e persistência coerentes após arrastar e recarregar.
- Nenhuma requisição de rede; CSP sem violações; clipboard e fallback testados.
- 50 sessões sem degradação perceptível; carregamento < 1 s.
- `npm run ci` verde; revisão independente realizada; achados tratados com aprovação.

**Requisitos:** RF-05, RF-12 (ordem); RNF-02/03/06/07/09; CS-01, CS-05.

## 4. Marcos e testes humanos

### M1 — Núcleo navegável (fim da Etapa 2)

- Roteiro: `docs/testes/marco-01.md`.
- Cobre adicionar/editar/remover/colapsar/copiar, validação de título, sugestões, estado vazio e segurança básica.
- Limitações esperadas: sem persistência, sem tema e sem reordenação.
- O teste humano é feito sobre o commit final da branch `etapa-02`, com a árvore limpa.
- O marco só fecha com "aprovado" do usuário; registrar na tabela de validações do `PROGRESS.md`.

### M2 — MVP completo (fim da Etapa 4)

- Roteiro: `docs/testes/marco-02.md`.
- Cobre todos os RF, persistência, tema, reordenação, corrupção de dados, 50 sessões, segurança, clipboard, `file://` e Pages, Chrome/Edge/Firefox.
- O teste humano é feito sobre o commit final da branch `etapa-04`, com a árvore limpa.
- O marco só fecha com "aprovado" do usuário; registrar na tabela de validações do `PROGRESS.md`.

### Revisão independente

Após M1 e M2, executar `docs/prompts/revisao.md` em contexto limpo (Fase 8). O revisor lista achados por prioridade e **não corrige nada sem aprovação**. Correções aprovadas voltam para a etapa correspondente, com gates e, se necessário, novo teste humano.

## 5. Rastreabilidade de requisitos

| Requisito                            | Etapa(s)                                    |
| ------------------------------------ | ------------------------------------------- |
| RF-01 (adicionar + sugestões)        | E2                                          |
| RF-02 (editar título)                | E2                                          |
| RF-03 (editar conteúdo)              | E2                                          |
| RF-04 (remover)                      | E2                                          |
| RF-05 (reordenar)                    | E1 (função), E3 (ordem persistida), E4 (UI) |
| RF-06 (colapsar)                     | E2, E3 (persistência)                       |
| RF-07 (copiar saída)                 | E1 (buildOutput), E2 (UI/cópia)             |
| RF-08 (slug)                         | E1                                          |
| RF-09 (títulos repetidos)            | E1 (domínio), E2 (UI)                       |
| RF-10 (pular vazias)                 | E1                                          |
| RF-11 (conteúdo literal)             | E1 (domínio), E2 (renderização)             |
| RF-12 (autosave)                     | E3                                          |
| RF-13 (tema)                         | E3                                          |
| RF-14 (restaurar)                    | E3                                          |
| RF-15 (feedback de cópia)            | E2                                          |
| RNF-01 (offline/sem rede)            | E0, E1, E2, M2                              |
| RNF-02 (navegadores desktop)         | E4, M2                                      |
| RNF-03 (pt-BR/contraste/foco)        | E2, E4                                      |
| RNF-04 (dados locais/sem telemetria) | E0, E3, M2                                  |
| RNF-05 (renderização segura)         | E2, E4, M2                                  |
| RNF-06 (simples/sem deps de runtime) | E0, E1                                      |
| RNF-07 (teclado, exceto DnD)         | E4                                          |
| RNF-08 (corrupção tolerada)          | E3                                          |
| RNF-09 (performance)                 | E4, M2                                      |
| CS-01                                | E2, E4, M2                                  |
| CS-02                                | E1                                          |
| CS-03                                | E3, M2                                      |
| CS-04                                | E1, E2, M2                                  |
| CS-05                                | E0, E1, M1, M2                              |

## 6. Dependências, riscos e mitigação

| Item                       | Dependência/risco                                                | Mitigação                                                                                                                                             |
| -------------------------- | ---------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Repositório remoto e Pages | Depende de o usuário criar/pushar o repositório e ativar o Pages | E0 prepara o workflow; ativação e primeiro deploy na Fase 7; M2 pode validar localmente e registrar o Pages como pendência se ainda não estiver ativo |
| DnD                        | Complexidade de UI sem teste automatizado                        | Testar `reorderById` em E1; roteiro detalhado em M2; manter o handle e o indicador simples                                                            |
| CSP com hashes             | Build pode divergir do conteúdo inline                           | `build.test.js` recalcula os hashes e falha se não conferirem                                                                                         |
| Clipboard                  | Bloqueio em `file://` ou permissões                              | Fallback + mensagem de erro; testar nas duas origens                                                                                                  |
| Persistência               | Corrupção/quota/`SecurityError`                                  | Testes com storage falso + aviso na UI                                                                                                                |
| Escopo                     | Extras puxarem o MVP                                             | Lista de fora de escopo da especificação; revisão a cada etapa                                                                                        |
| Sem E2E/typecheck          | Regressões de UI/tipo                                            | Roteiros humanos, revisão independente e testes de domínio                                                                                            |
| Fluxo de aprovação         | Etapas param para aprovação                                      | Cada prompt termina com relatório e pedido de aprovação; marcos com roteiro humano                                                                    |

## 7. Condições de parada

O agente deve parar e pedir decisão quando:

- um gate falhar e a correção exigir mudança de escopo, dependência ou regra;
- um requisito estiver ambíguo ou faltar informação;
- o Pages não estiver ativo e o marco depender dele;
- um achado de revisão exigir correção fora do escopo;
- houver suspeita de segredo, dado sensível ou regressão de segurança.

## 8. Definição de pronto por etapa

Além da definição global de `docs/05-qualidade-e-testes.md`:

- [ ] Escopo da etapa implementado; fora de escopo intocado.
- [ ] Branch `etapa-NN` e commits convencionais com IDs de requisitos; árvore limpa e hash informado.
- [ ] Testes novos/atualizados; `npm run ci` verde.
- [ ] Relatório curto da etapa (resumo, requisitos, gates, branch/commit e pendências), `PROGRESS.md` substituído e entrada em `docs/historico.md`.
- [ ] Aprovação do usuário para seguir (e, em marco, roteiro humano aprovado).
- [ ] Nenhuma dependência nova sem aprovação; nenhum gate enfraquecido.
- [ ] Nenhum push, merge ou rebase realizado sem decisão do usuário.

## 9. Pendências

- [x] Fase 7: repositório local, workflows e configuração do remoto/Pages.
- [x] Fase 8: prompts de execução por etapa e prompt de revisão (2026-12-06).
- [x] Fase 9: E1–E4 executadas; M1 e M2 aprovados em 2026-12-06.
- [ ] Revisão independente após o M2 (`docs/prompts/revisao.md`).
