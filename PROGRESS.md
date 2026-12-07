# PROGRESS — promptador-html

> Estado atual e ponteiros. Substituir o conteúdo a cada atualização; o histórico cronológico fica em `docs/historico.md`.

## Estado

- **Porte:** Pequeno (aprovado na Fase 0).
- **Fase atual:** 9 — Execução do ciclo de evolução (fases 0 a 8 concluídas; C-E1 concluída, aguardando aprovação humana).
- **Etapa atual:** C-E1 — Responsividade mobile e reordenação por setas (concluída em 2026-12-07; implementação na branch `etapa-05`).
- **Próximo passo:** após a aprovação humana do C-E1, iniciar a Fase 9 com o prompt `docs/prompts/etapa-06.md` (C-E2) em sessão nova, contexto limpo; depois, C-E3 (`docs/prompts/etapa-07.md`).
- **Atualizado em:** 2026-12-07.

## Pendências

- [ ] Aprovar a Etapa C-E1 (responsividade mobile e reordenação por setas) com o roteiro humano aplicado.
- [ ] Executar a revisão independente após as etapas do ciclo.
- [ ] Definir a licença do repositório.
- [ ] Iniciar a Fase 9 com o prompt `docs/prompts/etapa-06.md` (C-E2) em sessão nova, após a aprovação.

## Decisões

- **D-001:** Porte **Pequeno** — app estático de página única, sem backend, banco, autenticação ou integrações externas. Ver [especificação](docs/01-especificacao.md).
- **D-002:** A **lista de sessões comuns** entra no MVP como sugestões dos títulos já usados; demais extras ficam em [ideias](docs/ideias.md).
- **D-003:** Saída em blocos multilinha (`<tag>`, conteúdo e `</tag>`), uma linha em branco entre sessões, somente sessões com conteúdo e conteúdo literal. Ver [especificação](docs/01-especificacao.md) e [arquitetura](docs/03-arquitetura.md).
- **D-004:** Slug normalizado (minúsculas, sem acentos, pontuação removida, espaços → `_`, prefixo `s_` para dígito inicial); títulos repetidos permitidos; título com slug vazio bloqueado. Ver [especificação](docs/01-especificacao.md) e [arquitetura](docs/03-arquitetura.md).
- **D-005:** "Lista de sessões comuns" vira **sugestões dos títulos já usados**, sem lista fixa. Ver [especificação](docs/01-especificacao.md) e [interfaces](docs/02-interfaces.md).
- **D-006:** Autosave de sessões (título, conteúdo e ordem), colapso e tema; um único workspace/prompt. Ver [arquitetura](docs/03-arquitetura.md) e [ADR-003](docs/adr/003-persistencia-localstorage.md).
- **D-007:** Especificação v1.2 registrada em [docs/01](docs/01-especificacao.md).
- **D-008:** Remoção com confirmação nativa; botão copiar desabilitado sem conteúdo; layout vertical de cartões com etiqueta da tag. Ver [interfaces](docs/02-interfaces.md).
- **D-009:** Arquitetura v1.1 em [docs/03](docs/03-arquitetura.md): estado em memória, persistência JSON versionada, domínio puro e adaptadores de clipboard/tema.
- **D-010:** Stack em [docs/04](docs/04-tecnologias.md) e [ADRs 001–004](docs/adr/): HTML/CSS/JS vanilla, build zero-dependência para HTML único, `localStorage`, npm + ESLint + Prettier + `node:test`, sem TypeScript.
- **D-011:** Publicação no **GitHub Pages** via GitHub Actions após os gates, com `dist/index.html` como entrada e `dist/promptador.html` para download. Ver [docs/04](docs/04-tecnologias.md) e [ADR-005](docs/adr/005-github-pages.md).
- **D-012:** Gates em [docs/05](docs/05-qualidade-e-testes.md): ESLint, Prettier, `node:test`, build, `npm audit`, gitleaks, Dependabot, CI e pre-commit; sem typecheck, E2E ou cobertura mínima obrigatória.
- **D-013:** CSP restritiva no artefato, sem `unsafe-inline`/`unsafe-eval`, injetada pelo build. Ver [docs/05](docs/05-qualidade-e-testes.md).
- **D-014:** Teste estático de segurança contra sinks perigosos e APIs de rede no código-fonte. Ver [docs/05](docs/05-qualidade-e-testes.md).
- **D-015:** Slug remove `_` das extremidades após o colapso; slug vazio é rejeitado (`"_vaga_"` → `vaga`, `"___"` → inválido). Ver [docs/01](docs/01-especificacao.md) e [docs/05](docs/05-qualidade-e-testes.md).
- **D-016:** Plano de etapas E0–E4 e marcos M1/M2 com roteiros humanos em [docs/06](docs/06-plano-de-etapas.md).
- **D-017:** Setup com Node 22 + npm, ESLint 10/Prettier 3/`node:test`, build zero-dependência com CSP restritiva, workflow único CI/Pages e hook de pre-commit. Ver [docs/04](docs/04-tecnologias.md) e [docs/05](docs/05-qualidade-e-testes.md).
- **D-018:** Prompts de execução por etapa e de revisão independente em [docs/prompts](docs/prompts/); a revisão roda em contexto limpo, lista achados por prioridade e não corrige nada sem aprovação.
- **D-019:** Fluxo de Git por etapa em branch `etapa-NN`, com commits convencionais em pt-BR citando requisitos e sem push/merge/rebase. Ver [AGENTS.md](AGENTS.md).
- **D-020:** DnD HTML5 somente pelo handle e com mouse, com indicador visual, cálculo antes/depois pelo meio do cartão e gravação imediata da ordem; sem alternativa por teclado/toque. Ver [docs/03](docs/03-arquitetura.md).
- **D-021:** Sugestões derivadas dos títulos válidos atuais, sem duplicatas case-insensitive e na ordem de primeira aparição; acessibilidade revisada com labels, ARIA, foco visível e tabulação nativa. Ver [docs/02](docs/02-interfaces.md).
- **D-022:** Responsividade mobile com prioridade igual à desktop (mobile e desktop têm a mesma prioridade).
- **D-023:** Instalação PWA com manifest e service worker nativos (cache-first), sem dependências; ADR-006.
- **D-024:** Setas ↑/↓ como alternativa de reordenação no mobile (RF-05 alterado); arrastar por mouse preservado; arrastar por toque fora do escopo. Ver [interfaces](docs/02-interfaces.md) e [arquitetura](docs/03-arquitetura.md).

## Validações

| Fase | Entrega                                                  | Validado por | Data       |
| ---- | -------------------------------------------------------- | ------------ | ---------- |
| 0    | Porte Pequeno e escopo do MVP                            | humano       | 2026-12-06 |
| 1    | Especificação v1.0 (atual v1.2)                          | humano       | 2026-12-06 |
| 2    | Interfaces v1.0                                          | humano       | 2026-12-06 |
| 3    | Arquitetura v1.0 (atual v1.1)                            | humano       | 2026-12-06 |
| 4    | Tecnologias v1.1 + ADRs 001–005                          | humano       | 2026-12-06 |
| 5    | Qualidade e testes v1.0 + ajuste de slug (D-015/P-08)    | humano       | 2026-12-06 |
| 6    | Plano de etapas v1.0 + roteiros M1/M2                    | humano       | 2026-12-06 |
| 7    | Setup local, CI e hooks                                  | humano       | 2026-12-06 |
| 7b   | Publicação no GitHub Pages                               | agente       | 2026-12-06 |
| 8    | Prompts de execução e revisão                            | humano       | 2026-12-06 |
| 9    | Etapa 1 — domínio e build                                | humano       | 2026-12-06 |
| 9    | Etapa 2 — sessões, saída e cópia (M1)                    | humano       | 2026-12-06 |
| 9    | Etapa 3 — persistência, tema e restauração               | humano       | 2026-12-06 |
| 9    | Etapa 4 — reordenação, acessibilidade e acabamento (M2)  | humano       | 2026-12-06 |
| 9b   | Integração de E3/E4 em `main` e publicação no Pages      | agente       | 2026-12-06 |
| 1    | Ciclo de evolução — especificação v1.3 (delta)           | humano       | 2026-12-07 |
| 2    | Ciclo de evolução — análise de impacto                   | humano       | 2026-12-07 |
| 3    | Ciclo de evolução — interfaces v1.1 (delta)              | humano       | 2026-12-07 |
| 4    | Ciclo de evolução — arquitetura v1.2 + ADR-006           | humano       | 2026-12-07 |
| 5    | Ciclo de evolução — qualidade e testes v1.2 (delta)      | humano       | 2026-12-07 |
| 6    | Ciclo de evolução — plano de etapas (seção 10)           | humano       | 2026-12-07 |
| 7    | Ciclo de evolução — preparação do ciclo                  | humano       | 2026-12-07 |
| 8    | Ciclo de evolução — geração dos prompts (C-E1/C-E2/C-E3) | humano       | 2026-12-07 |
