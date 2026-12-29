# PROGRESS — promptador-html

- **Projeto:** promptador-html
- **Porte:** Pequeno
- **Estado:** ciclo encerrado — fechamento 01 em 2026-12-29 (ciclo de evolução "Novas funcionalidades"; MVP encerrado em 2026-12-06)
- **Próximo passo:** iniciar novo ciclo de evolução com o prompt de evolução do toolkit, em sessão nova e contexto limpo, usando as correções pendentes e as restrições de `docs/01`–`docs/05`; replanejar C-E2 e C-E3.
- **Atualizado em:** 2026-12-29

## Correções pendentes

- **RF-17 — logo/ícone** (C-E2): prompt de geração e integração do SVG inline no cabeçalho.
- **RF-18 — atribuição GitHub** (C-E2): link de texto "GitHub" no rodapé; exige exceção justificada no teste de segurança.
- **RF-19 / CS-07 — PWA** (C-E3): manifest, service worker cache-first e cache offline; ADR-006 Vigente.

## Pendências abertas

- Replanejar C-E2 e C-E3 no próximo ciclo com o toolkit.
- Definir a licença do repositório.
- Configurar `.github/CODEOWNERS` e a proteção da `main` com checks obrigatórios no GitHub, conforme `.agents/instrucoes/git-e-entrega.md`.
- Integrar `fechamento-01` em `main` via PR após a aprovação do fechamento.

## Decisões vigentes

- Produto, requisitos e critérios: [especificação](docs/01-especificacao.md) e [interfaces](docs/02-interfaces.md).
- Arquitetura e dados: [arquitetura](docs/03-arquitetura.md) (estado em memória, tag derivada, JSON v1 no `localStorage`).
- Stack, build e publicação: [tecnologias](docs/04-tecnologias.md) e [ADRs](docs/adr/README.md) (vanilla, build HTML único com CSP, Pages via Actions, PWA nativa pendente).
- Qualidade e testes: [qualidade e testes](docs/05-qualidade-e-testes.md) e [roteiro de regressão](docs/testes/regressao.md).
- Ciclo e entregas: [plano de etapas](docs/06-plano-de-etapas.md).
- UI e design: [estilo base](docs/design/estilo-base.md) e `docs/design/telas/`.
- Prompts: [índice](docs/prompts/README.md); revisão independente em `docs/prompts/revisao.md`.

## Validações

| Ciclo | Entrega | Quem validou | Data |
| --- | --- | --- | --- |
| Inicial — MVP | E0–E4; M1 e M2 | humano | 2026-12-06 |
| Evolução — Novas funcionalidades | C-E1 — responsividade mobile e setas (RF-05, RF-16) | humano | 2026-12-29 |
