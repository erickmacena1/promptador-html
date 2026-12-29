# ADR-003 — Persistência em localStorage com JSON versionado

- **Status:** Vigente
- **Data:** 2026-12-06
- **Decisores:** humano + agente

## Contexto

O app precisa persistir sessões, ordem, colapso e tema sem banco de dados, sem backend e sem internet. O volume é pessoal (um prompt por navegador), e o requisito pede simplicidade.

## Decisão

Persistir o estado em `localStorage`, na chave `promptador-html:state:v1`, como JSON versionado:

```json
{
  "version": 1,
  "theme": "light",
  "sessions": [{ "id": "...", "title": "Vaga 1", "content": "...", "collapsed": false }]
}
```

- Autosave com debounce curto (~300 ms).
- Validação na leitura; dados inválidos iniciam estado vazio com aviso.
- Erros de quota/segurança não bloqueiam a edição; mantêm o estado em memória e avisam.
- Sem criptografia: os dados são locais e não trafegam na rede.

## Consequências

**Positivas**

- Implementação síncrona e trivial, sem dependências.
- Suficiente para um prompt pessoal dentro do limite de ~5 MB.
- Recuperação automática ao abrir; nenhum botão de salvar.

**Negativas**

- Limpar os dados do navegador apaga o prompt; não há exportação nesta versão.
- Limite de armazenamento pode ser atingido com conteúdos muito grandes.
- Múltiplas abas não são sincronizadas; prevalece a última gravação.

## Alternativas consideradas

- **IndexedDB:** mais capacidade e assincronismo, porém complexidade desnecessária para o volume previsto.
- **File System Access API:** permite gravar em arquivo, mas tem suporte e permissões irregulares.
- **Backend/banco:** contraria os requisitos de offline e o não escopo.
- **Exportação/importação manual:** útil no futuro, fora do MVP.

## Referências

- `docs/01-especificacao.md` (RF-12, RF-14, RNF-08)
- `docs/03-arquitetura.md`
