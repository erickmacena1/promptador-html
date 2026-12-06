# Promptador

Página HTML única e offline para compor prompts estruturados em **sessões**. Cada sessão tem
título e conteúdo livre; o título vira uma tag HTML na saída (por exemplo, `Vaga 1` → `vaga_1`).

O projeto está em construção. O estado atual é o **setup da Fase 7**: shell mínimo, build, gates,
CI e estrutura de publicação. As funcionalidades entram nas etapas 1–4 do
[plano de etapas](docs/06-plano-de-etapas.md).

## Requisitos

- Node.js 22 ou superior e npm 10 ou superior para desenvolver, testar e gerar o build.
- Navegador desktop recente (Chrome, Edge ou Firefox; Safari em best-effort) para usar o app.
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

Abra `dist/index.html` diretamente no navegador (`file://`). O arquivo `dist/promptador.html` é
idêntico e serve para download. Para desenvolver o shell, também é possível abrir `index.html`
na raiz; ele carrega `styles.css` e os scripts de `src/` separadamente.

O build embute CSS e JavaScript em um único HTML, calcula os hashes SHA-256 e injeta uma CSP
restritiva sem `unsafe-inline`. `dist/` é ignorado pelo Git; não edite os artefatos à mão.

## Estrutura

```text
index.html              shell de desenvolvimento
styles.css              estilos do shell
src/domain.js           funções puras (Etapa 1)
src/persistence.js      persistência local (Etapa 3)
src/app.js              interface e estado (Etapas 2–4)
scripts/build.mjs       build de HTML único + CSP
scripts/install-hooks.mjs  instalação do hook de pre-commit
tests/                  testes automatizados
docs/                   especificação, interfaces, arquitetura, ADRs, qualidade e etapas
PROGRESS.md             estado atual, decisões, premissas e pendências
AGENTS.md               regras para agentes que trabalharem neste repositório
```

## Dados e segurança

- O app não usa backend, telemetria, CDNs, fontes externas ou requisições de rede.
- Os dados ficam no navegador, na chave `promptador-html:state:v1` do `localStorage`.
- Conteúdo digitado é renderizado como texto; o app não usa `innerHTML` para conteúdo do usuário.
- `localStorage` é isolado por origem: dados de `file://` e do GitHub Pages são independentes.
- A publicação no GitHub Pages usa HTTPS, o que favorece a Clipboard API.

## CI e GitHub Pages

O workflow `.github/workflows/ci.yml` executa lint, formatação, testes, build, `npm audit` e
gitleaks. Em pushes para `main`, após os gates, o `dist/` é publicado no GitHub Pages.

Para ativar a publicação, no GitHub:

1. Envie o repositório para o GitHub (repositório público ou plano que permita Pages).
2. Em **Settings → Pages → Build and deployment**, selecione **GitHub Actions** como fonte.
3. Faça um push para `main` e acompanhe o workflow **CI e Pages**.

O primeiro deploy será validado após a ativação do Pages. Enquanto isso, o app pode ser testado
localmente via `file://`.

## Documentação

- [Especificação](docs/01-especificacao.md)
- [Interfaces](docs/02-interfaces.md)
- [Arquitetura](docs/03-arquitetura.md)
- [Tecnologias](docs/04-tecnologias.md) e [ADRs](docs/adr/)
- [Qualidade, testes e segurança](docs/05-qualidade-e-testes.md)
- [Plano de etapas](docs/06-plano-de-etapas.md)
- [Teste humano do marco 1](docs/testes/marco-01.md) e [marco 2](docs/testes/marco-02.md)

## Licença

A licença do repositório ainda não foi definida pelo autor. Até a definição, o código não deve ser
considerado licenciado para reutilização por terceiros.
