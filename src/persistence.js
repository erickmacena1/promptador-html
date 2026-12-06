(function (root, factory) {
  'use strict';

  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./domain.js'));
  } else {
    root.PromptadorPersistence = factory(root.PromptadorDomain);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (domain) {
  'use strict';

  const STATE_KEY = 'promptador-html:state:v1';
  const STATE_VERSION = 1;

  function createDefaultState() {
    return {
      version: STATE_VERSION,
      theme: null,
      sessions: [],
    };
  }

  function normalizeTheme(theme) {
    return theme === 'light' || theme === 'dark' ? theme : null;
  }

  function normalizeSession(session) {
    if (session === null || typeof session !== 'object' || Array.isArray(session)) {
      return null;
    }

    const { id, title, content, collapsed } = session;

    if (typeof id !== 'string' || id.trim() === '') {
      return null;
    }

    if (typeof title !== 'string') {
      return null;
    }

    const trimmedTitle = title.trim();
    if (!domain.isValidTitle(trimmedTitle)) {
      return null;
    }

    if (typeof content !== 'string') {
      return null;
    }

    return {
      id,
      title: trimmedTitle,
      content,
      collapsed: typeof collapsed === 'boolean' ? collapsed : false,
    };
  }

  /**
   * Lê e valida o estado persistido sem lançar exceções (RF-14, RNF-08).
   *
   * @param {{ getItem?: (key: string) => unknown } | null | undefined} storage
   * @returns {{ state: { version: number, theme: 'light' | 'dark' | null, sessions: object[] }, warning: boolean }}
   */
  function loadState(storage) {
    let raw;

    try {
      if (!storage || typeof storage.getItem !== 'function') {
        return { state: createDefaultState(), warning: true };
      }

      raw = storage.getItem(STATE_KEY);
    } catch {
      return { state: createDefaultState(), warning: true };
    }

    if (raw === null) {
      return { state: createDefaultState(), warning: false };
    }

    if (typeof raw !== 'string') {
      return { state: createDefaultState(), warning: true };
    }

    let parsed;

    try {
      parsed = JSON.parse(raw);
    } catch {
      return { state: createDefaultState(), warning: true };
    }

    if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { state: createDefaultState(), warning: true };
    }

    if (parsed.version !== STATE_VERSION || !Array.isArray(parsed.sessions)) {
      return { state: createDefaultState(), warning: true };
    }

    let warning = false;
    const sessions = [];

    for (const session of parsed.sessions) {
      const normalized = normalizeSession(session);

      if (normalized === null) {
        warning = true;
        continue;
      }

      sessions.push(normalized);
    }

    return {
      state: {
        version: STATE_VERSION,
        theme: normalizeTheme(parsed.theme),
        sessions,
      },
      warning,
    };
  }

  /**
   * Grava uma cópia normalizada do estado sem lançar exceções (RF-12, RNF-04).
   *
   * @param {{ setItem?: (key: string, value: string) => unknown } | null | undefined} storage
   * @param {unknown} state
   * @returns {boolean}
   */
  function saveState(storage, state) {
    try {
      if (!storage || typeof storage.setItem !== 'function') {
        return false;
      }

      const source =
        state !== null && typeof state === 'object' && !Array.isArray(state) ? state : {};
      const sessions = [];

      if (Array.isArray(source.sessions)) {
        for (const session of source.sessions) {
          const normalized = normalizeSession(session);

          if (normalized !== null) {
            sessions.push(normalized);
          }
        }
      }

      const payload = {
        version: STATE_VERSION,
        theme: normalizeTheme(source.theme),
        sessions,
      };

      storage.setItem(STATE_KEY, JSON.stringify(payload));
      return true;
    } catch {
      return false;
    }
  }

  return {
    STATE_KEY,
    STATE_VERSION,
    loadState,
    saveState,
  };
});
