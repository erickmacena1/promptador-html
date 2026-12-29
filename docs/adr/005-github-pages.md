# ADR-005 — Publicação no GitHub Pages

- **Status:** Substituído por 007
- **Data:** 2026-12-06
- **Decisores:** humano + agente

## Contexto

O projeto será armazenado no GitHub e o usuário quer publicá-lo pelo GitHub Pages. O app é totalmente estático (HTML, CSS e JavaScript), sem backend, e o artefato de distribuição é um único HTML gerado em `dist/`. A publicação em HTTPS também melhora o funcionamento da Clipboard API em relação ao uso via `file://`.

## Decisão

Publicar o app no **GitHub Pages** por meio de **GitHub Actions**:

- O workflow de CI executa os gates (lint, formatação, testes e build) em pushes e pull requests.
- Em push para `main`, após os gates, o workflow publica o conteúdo de `dist/` no Pages.
- `dist/index.html` é a entrada do site; `dist/promptador.html` é a mesma página com nome amigável para download.
- A origem do Pages é configurada como **GitHub Actions** nas configurações do repositório.
- O deploy usa as ações oficiais (`actions/configure-pages`, `actions/upload-pages-artifact` e `actions/deploy-pages`), com permissões `pages: write` e `id-token: write`, ambiente `github-pages` e controle de concorrência.
- Nenhum segredo adicional é necessário: o workflow usa o `GITHUB_TOKEN` fornecido pelo GitHub.
- O repositório precisa ser público ou estar em um plano que habilite o Pages.
- O uso local (`dist/index.html` ou `dist/promptador.html` aberto por `file://`) continua suportado.

## Consequências

**Positivas**

- Publicação automática e versionada, sem serviço externo adicional.
- HTTPS facilita o uso da Clipboard API e evita restrições de contexto seguro.
- O artefato publicado é exatamente o HTML único validado pelos gates.
- Nenhum custo ou configuração de servidor.

**Negativas**

- Exige ativar o Pages no repositório e manter o workflow.
- O endereço público é previsível (`https://<usuario>.github.io/<repo>/`), mas depende do nome do repositório.
- `localStorage` é isolado por origem: os dados em `file://` e no Pages são separados e não migram automaticamente.
- Um repositório público expõe o código e o histórico; não deve conter segredos.
- A primeira publicação e a validação do endereço dependem de ação do usuário no GitHub (Fase 7).

## Alternativas consideradas

- **Pages servindo a raiz do repositório:** dispensa workflow, mas publica os arquivos-fonte em vez do artefato único e não executa os gates antes do deploy.
- **Netlify/Vercel:** bons serviços, porém adicionam mais um provedor e configuração sem necessidade para um app estático.
- **Somente local:** atende ao offline, mas não ao desejo atual de publicar.
- **Deploy manual do `dist/`:** simples, mas sujeito a esquecimento e sem garantia de que os gates passaram.

## Referências

- `docs/04-tecnologias.md` (seção 3.7)
- `docs/03-arquitetura.md`
- `docs/01-especificacao.md` (RNF-01, RNF-04)
