# Promptador

Página HTML única, offline e em português para compor prompts estruturados em **sessões**. Cada sessão tem título e conteúdo livre; o título vira uma tag HTML na saída (por exemplo, `Vaga 1` → `vaga_1` e `Pós-venda` → `pos_venda`). A ordem dos cartões é a ordem usada ao copiar o resultado.

O app funciona em desktop e mobile (a partir de 320 px). O MVP e os ciclos de evolução C-E1 (responsividade mobile e setas de reordenação) e C-E2 (identidade visual "folha de prova", marca, link GitHub, remoção por pressão contínua e hífen em tag) estão entregues; as pendências restantes (C-E3/PWA) estão listadas em `PROGRESS.md`.

## Como usar

1. Abra `dist/index.html` diretamente no navegador (`file://`) ou acesse a versão publicada no GitHub Pages.
2. Digite um título na barra superior e clique em **Adicionar** (ou pressione Enter). O foco vai para o conteúdo da nova sessão.
3. Edite o título e o conteúdo livremente. A etiqueta mostra a tag gerada; o autosave grava as alterações no navegador.
4. Para reordenar no desktop, arraste o cartão pelo handle de 6 pontos **com o mouse**. No mobile, use os botões de seta **↑/↓**. A nova ordem é persistida e usada na cópia.
5. Use o chevron para colapsar ou expandir uma sessão. Para remover com mouse ou toque, mantenha a lixeira pressionada por 600 ms até o anel de progresso completar; por teclado ou tecnologia assistiva, use Enter/Espaço e confirme o diálogo nativo. Não há desfazer.
6. Clique em **Copiar resultado** para copiar os blocos na ordem visual. Use o botão de tema no desktop ou o item de tema no menu **Mais opções** no mobile para alternar entre claro e escuro. O link **GitHub** fica no cabeçalho no desktop e no menu no mobile, sem rodapé.

As sugestões de título vêm dos títulos já usados, sem diferenciar maiúsculas de minúsculas e na ordem de primeira aparição. Títulos repetidos são permitidos.

## Requisitos

- Node.js 22 ou superior e npm 10 ou superior para desenvolver, testar e gerar o build.
- Navegador moderno (Chrome, Edge ou Firefox recentes; Safari em best-effort), em desktop ou mobile.
- O app final não precisa de servidor, banco de dados, internet ou dependências de runtime.

## Comandos

| Comando                 | O que faz                                                        |
| ----------------------- | ---------------------------------------------------------------- |
| `npm ci`                | Instala as dependências de desenvolvimento a partir do lockfile. |
| `npm run lint`          | Executa o ESLint.                                                |
| `npm run format`        | Formata os arquivos com Prettier.                                |
| `npm run format:check`  | Verifica a formatação sem alterar arquivos.                      |
| `npm test`              | Executa os testes com `node:test`.                               |
| `npm run test:coverage` | Executa os testes com cobertura experimental.                    |
| `npm run build`         | Gera `dist/index.html` e `dist/promptador.html`.                 |
| `npm run ci`            | Lint + formatação + testes + build (o gate local).               |
| `npm run hooks:install` | Instala o hook nativo de pre-commit.                             |

## Desenvolvimento e build

```sh
npm ci
npm run ci
npm run build
```

Abra `dist/index.html` diretamente no navegador (`file://`). O arquivo `dist/promptador.html` é idêntico e serve para download. Para desenvolver o shell, também é possível abrir `index.html` na raiz; ele carrega `styles.css` e os scripts de `src/` separadamente.

O build embute CSS e JavaScript em um único HTML, calcula os hashes SHA-256 e injeta uma CSP restritiva sem `unsafe-inline`. `dist/` é ignorado pelo Git; não edite os artefatos à mão.

## Estrutura

```text
index.html                 shell de desenvolvimento
styles.css                 estilos do shell
src/domain.js              funções puras (slug, saída, ordenação)
src/persistence.js         persistência local (load/save com validação)
src/app.js                 interface, estado em memória, autosave e reordenação
scripts/build.mjs          build de HTML único + CSP
scripts/install-hooks.mjs  instalação do hook de pre-commit
tests/                     testes automatizados
docs/                      especificação, interfaces, arquitetura, ADRs, qualidade, plano, design, prompts e testes
PROGRESS.md                estado atual e ponteiros
docs/historico.md          registro cronológico curto por ciclo
docs/ideias.md             ideias podadas ou adiadas (consulta)
docs/testes/regressao.md   roteiro manual consolidado de regressão
docs/design/               estilo-base e capturas de referência
docs/adr/README.md         índice dos ADRs
docs/prompts/README.md     índice dos prompts
AGENTS.md                  regras para agentes que trabalharem neste repositório
```

## Dados e segurança

- O app não usa backend, telemetria, CDNs, fontes externas ou requisições de rede; o único link externo é o "GitHub" aprovado.
- Sessões (título, conteúdo e ordem), colapso e tema são salvos automaticamente no `localStorage`, na chave `promptador-html:state:v1`; ao abrir, o estado é restaurado.
- O tema inicial segue a preferência do sistema; a alternância manual prevalece nas próximas aberturas.
- Dados corrompidos ou parcialmente inválidos são descartados com aviso; falhas de leitura/gravação não bloqueiam a edição, mas as alterações podem não ser persistidas.
- Conteúdo digitado é renderizado como texto; o app não usa `innerHTML` para conteúdo do usuário.
- `localStorage` é isolado por origem: dados de `file://` e do GitHub Pages são independentes.
- A publicação no GitHub Pages usa HTTPS, o que favorece a Clipboard API.

## Acessibilidade

- Campos têm `label` associado (visível ou oculto para leitores de tela); botões de ícone têm `aria-label`; o colapso expõe `aria-expanded` e o toast usa região `aria-live`.
- A navegação por teclado cobre adicionar, editar, colapsar, copiar, alternar o tema, abrir e percorrer o menu "Mais opções" e remover com confirmação nativa; no mobile, as setas também são operáveis por teclado.
- A remoção por ponteiro exige pressão contínua de 600 ms na lixeira, com anel de progresso; teclado e tecnologia assistiva usam a confirmação nativa do navegador. O foco é visível nos dois temas e as transições respeitam `prefers-reduced-motion`.
- No desktop, a reordenação é feita por arraste com mouse; reordenação por teclado no desktop fica para o futuro. Arrastar por toque não faz parte desta versão.

## Limitações conhecidas

- **RF-19 / CS-07 — PWA:** manifest, service worker cache-first, cache offline, ícones do manifest e botão/linha "Instalar app" ainda pendentes (C-E3); ADR-006 vigente.
- Reordenação por toque e por teclado no desktop estão fora desta versão; no mobile há setas ↑/↓.
- Sem importação/exportação, undo, múltiplos prompts, aninhamento de sessões ou markdown.
- Os dados ficam apenas no navegador e podem ser perdidos ao limpar o armazenamento local.
- Múltiplas abas não são sincronizadas; prevalece a última gravação.
- A licença do repositório ainda não foi definida pelo autor.

## CI e GitHub Pages

O workflow `.github/workflows/ci.yml` executa lint, formatação, testes, build, `npm audit` e gitleaks. Em pushes para `main`, após os gates, o `dist/` é publicado no GitHub Pages.

A publicação está ativa em <https://erickmacena1.github.io/promptador-html/>. Cada push para `main`, após os gates, atualiza o Pages. O app também pode ser testado localmente via `file://`. Alterações locais só chegam ao Pages após integração e push autorizados.

O repositório usa fluxo de PR ativo; a configuração de `.github/CODEOWNERS` e da proteção da `main` com checks obrigatórios está registrada como pendência em `PROGRESS.md`.

## Documentação

- [Especificação](docs/01-especificacao.md)
- [Interfaces](docs/02-interfaces.md)
- [Estilo base e capturas](docs/design/estilo-base.md)
- [Arquitetura](docs/03-arquitetura.md)
- [Tecnologias](docs/04-tecnologias.md) e [índice de ADRs](docs/adr/README.md)
- [Qualidade, testes e segurança](docs/05-qualidade-e-testes.md)
- [Plano de etapas](docs/06-plano-de-etapas.md)
- [Regressão manual](docs/testes/regressao.md)
- [Histórico cronológico](docs/historico.md)
- [Ideias](docs/ideias.md)
- [Prompts e revisão independente](docs/prompts/README.md)

## Licença

A licença do repositório ainda não foi definida pelo autor. Até a definição, o código não deve ser considerado licenciado para reutilização por terceiros.
