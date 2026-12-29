(function (root, factory) {
  'use strict';

  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.PromptadorDomain = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const COMBINING_MARKS = /\p{M}/gu;

  /**
   * Converte um título na tag HTML derivada (RF-08).
   * Entradas que não são string retornam string vazia.
   *
   * @param {unknown} title
   * @returns {string}
   */
  function slugify(title) {
    if (typeof title !== 'string') {
      return '';
    }

    const withoutAccents = title.normalize('NFD').replace(COMBINING_MARKS, '');
    const cleaned = withoutAccents.toLowerCase().replace(/[^a-z0-9_ -]/g, '');
    let slug = cleaned
      .trim()
      .replace(/[ -]+/g, '_')
      .replace(/_+/g, '_')
      .replace(/^_+|_+$/g, '');

    if (/^[0-9]/.test(slug)) {
      slug = `s_${slug}`;
    }

    return slug;
  }

  /**
   * Indica se o título gera um slug não vazio (RF-08).
   *
   * @param {unknown} title
   * @returns {boolean}
   */
  function isValidTitle(title) {
    return typeof title === 'string' && slugify(title) !== '';
  }

  /**
   * Monta a saída copiável na ordem recebida (RF-07, RF-09, RF-10, RF-11).
   * Sessões sem título válido ou sem conteúdo são omitidas defensivamente.
   *
   * @param {unknown} sessions
   * @returns {string}
   */
  function buildOutput(sessions) {
    if (!Array.isArray(sessions)) {
      return '';
    }

    const blocks = [];

    for (const session of sessions) {
      if (session === null || typeof session !== 'object' || Array.isArray(session)) {
        continue;
      }

      const tag = slugify(session.title);
      if (tag === '' || typeof session.content !== 'string') {
        continue;
      }

      const content = session.content.trim();
      if (content === '') {
        continue;
      }

      blocks.push(`<${tag}>\n${content}\n</${tag}>`);
    }

    return blocks.join('\n\n');
  }

  /**
   * Lista títulos únicos para o datalist, na ordem da primeira aparição,
   * sem diferenciar maiúsculas de minúsculas (RF-01, P-04).
   *
   * @param {unknown} sessions
   * @returns {string[]}
   */
  function uniqueTitles(sessions) {
    if (!Array.isArray(sessions)) {
      return [];
    }

    const seen = new Set();
    const titles = [];

    for (const session of sessions) {
      if (session === null || typeof session !== 'object' || Array.isArray(session)) {
        continue;
      }

      if (typeof session.title !== 'string') {
        continue;
      }

      const title = session.title.trim();
      if (!isValidTitle(title)) {
        continue;
      }

      const key = title.toLowerCase();
      if (seen.has(key)) {
        continue;
      }

      seen.add(key);
      titles.push(title);
    }

    return titles;
  }

  /**
   * Retorna um novo array com a sessão `id` na posição final `targetIndex`.
   * O índice é limitado a [0, sessions.length - 1]; o array original não é mutado (RF-05).
   *
   * @param {unknown} sessions
   * @param {unknown} id
   * @param {unknown} targetIndex
   * @returns {Array<object>}
   */
  function reorderById(sessions, id, targetIndex) {
    if (!Array.isArray(sessions)) {
      return [];
    }

    const reordered = sessions.slice();
    const currentIndex = reordered.findIndex(
      (session) => session !== null && typeof session === 'object' && session.id === id,
    );

    if (currentIndex === -1 || !Number.isFinite(targetIndex)) {
      return reordered;
    }

    const [session] = reordered.splice(currentIndex, 1);
    const clampedIndex = Math.min(Math.max(Math.trunc(targetIndex), 0), sessions.length - 1);
    reordered.splice(clampedIndex, 0, session);

    return reordered;
  }

  /**
   * Calcula o índice final de `draggedId` ao soltar antes ou depois de `targetId`.
   * Retorna -1 quando a entrada é inválida ou o destino é a própria sessão (RF-05).
   *
   * @param {unknown} sessions
   * @param {unknown} draggedId
   * @param {unknown} targetId
   * @param {unknown} insertAfter
   * @returns {number}
   */
  function computeDropIndex(sessions, draggedId, targetId, insertAfter) {
    if (!Array.isArray(sessions)) {
      return -1;
    }

    const draggedIndex = sessions.findIndex(
      (session) => session !== null && typeof session === 'object' && session.id === draggedId,
    );
    const targetIndex = sessions.findIndex(
      (session) => session !== null && typeof session === 'object' && session.id === targetId,
    );

    if (draggedIndex === -1 || targetIndex === -1 || draggedIndex === targetIndex) {
      return -1;
    }

    if (insertAfter === true) {
      return draggedIndex < targetIndex ? targetIndex : targetIndex + 1;
    }

    return draggedIndex < targetIndex ? targetIndex - 1 : targetIndex;
  }

  /**
   * Resolve o tema aplicado: a escolha explícita prevalece; caso contrário,
   * segue a preferência do sistema (RF-13, P-03).
   *
   * @param {unknown} theme
   * @param {unknown} prefersDark
   * @returns {'light' | 'dark'}
   */
  function resolveTheme(theme, prefersDark) {
    if (theme === 'light' || theme === 'dark') {
      return theme;
    }

    return prefersDark ? 'dark' : 'light';
  }

  return {
    slugify,
    isValidTitle,
    buildOutput,
    uniqueTitles,
    reorderById,
    computeDropIndex,
    resolveTheme,
  };
});
