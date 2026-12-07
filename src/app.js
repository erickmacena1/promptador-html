(function () {
  'use strict';

  const {
    buildOutput,
    computeDropIndex,
    isValidTitle,
    reorderById,
    resolveTheme,
    slugify,
    uniqueTitles,
  } = globalThis.PromptadorDomain;
  const { loadState, saveState } = globalThis.PromptadorPersistence;

  const DRAG_DATA_TYPE = 'text/plain';
  const TITLE_ERROR = 'Informe um título com pelo menos uma letra ou número.';
  const INVALID_TAG = 'título inválido';
  const COPY_SUCCESS = 'Copiado!';
  const COPY_ERROR = 'Não foi possível copiar. Tente novamente.';
  const LOAD_WARNING = 'Não foi possível restaurar os dados salvos. Começando um novo prompt.';
  const STORAGE_WARNING =
    'Não foi possível acessar o armazenamento local. As alterações não serão salvas.';
  const SAVE_WARNING = 'Não foi possível salvar as alterações. O prompt continua nesta sessão.';
  const TOAST_DURATION = 2000;
  const WARNING_DURATION = 6000;
  const AUTOSAVE_DELAY = 300;

  const state = {
    theme: null,
    sessions: [],
  };

  const addForm = document.getElementById('add-form');
  const newTitleInput = document.getElementById('new-title');
  const addError = document.getElementById('add-error');
  const titleSuggestions = document.getElementById('title-suggestions');
  const emptyState = document.getElementById('empty-state');
  const sessionList = document.getElementById('session-list');
  const themeButton = document.getElementById('theme-button');
  const copyButton = document.getElementById('copy-button');
  const copyHint = document.getElementById('copy-hint');
  const toast = document.getElementById('toast');
  const sessionTemplate = document.getElementById('session-template');

  let toastTimer = 0;
  let saveTimer = 0;
  let storage = getLocalStorage();
  let draggedSessionId = null;
  let draggedCard = null;
  let dropIndicator = null;

  function getLocalStorage() {
    try {
      const availableStorage = globalThis.localStorage;

      if (
        availableStorage &&
        typeof availableStorage.getItem === 'function' &&
        typeof availableStorage.setItem === 'function'
      ) {
        return availableStorage;
      }
    } catch {
      // O acesso à propriedade pode lançar SecurityError em alguns contextos.
    }

    return null;
  }

  function systemPrefersDark() {
    if (typeof globalThis.matchMedia !== 'function') {
      return false;
    }

    try {
      return globalThis.matchMedia('(prefers-color-scheme: dark)').matches === true;
    } catch {
      return false;
    }
  }

  function currentTheme() {
    return resolveTheme(state.theme, systemPrefersDark());
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    themeButton.setAttribute(
      'aria-label',
      theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro',
    );
  }

  function persistState() {
    if (!storage) {
      storage = getLocalStorage();
    }

    if (storage && !saveState(storage, state)) {
      showToast(SAVE_WARNING, WARNING_DURATION);
    }
  }

  function scheduleSave() {
    window.clearTimeout(saveTimer);
    saveTimer = window.setTimeout(() => {
      saveTimer = 0;
      persistState();
    }, AUTOSAVE_DELAY);
  }

  function saveNow() {
    window.clearTimeout(saveTimer);
    saveTimer = 0;
    persistState();
  }

  function generateId() {
    if (globalThis.crypto && typeof globalThis.crypto.randomUUID === 'function') {
      try {
        return globalThis.crypto.randomUUID();
      } catch {
        // Usa o fallback de timestamp e aleatório abaixo.
      }
    }

    const random = Math.random().toString(36).slice(2, 10);
    return `sessao-${Date.now().toString(36)}-${random}`;
  }

  function showAddError() {
    addError.textContent = TITLE_ERROR;
    addError.hidden = false;
    newTitleInput.setAttribute('aria-invalid', 'true');
    newTitleInput.setAttribute('aria-describedby', addError.id);
  }

  function clearAddError() {
    addError.textContent = '';
    addError.hidden = true;
    newTitleInput.removeAttribute('aria-invalid');
    newTitleInput.removeAttribute('aria-describedby');
  }

  function renderSuggestions() {
    const fragment = document.createDocumentFragment();

    for (const title of uniqueTitles(state.sessions)) {
      const option = document.createElement('option');
      option.value = title;
      fragment.append(option);
    }

    titleSuggestions.replaceChildren(fragment);
  }

  function closestCard(node) {
    return node && typeof node.closest === 'function' ? node.closest('.session-card') : null;
  }

  function clearDropIndicator() {
    if (dropIndicator) {
      dropIndicator.card.classList.remove('is-drop-before', 'is-drop-after');
      dropIndicator = null;
    }
  }

  function setDropIndicator(card, placeAfter) {
    if (dropIndicator && dropIndicator.card === card && dropIndicator.placeAfter === placeAfter) {
      return;
    }

    clearDropIndicator();
    card.classList.add(placeAfter ? 'is-drop-after' : 'is-drop-before');
    dropIndicator = { card, placeAfter };
  }

  function clearDragState() {
    clearDropIndicator();

    if (draggedCard) {
      draggedCard.classList.remove('is-dragging');
    }

    draggedSessionId = null;
    draggedCard = null;
  }

  function reorderSessionCards() {
    const cards = new Map();

    for (const card of sessionList.children) {
      cards.set(card.dataset.sessionId, card);
    }

    const fragment = document.createDocumentFragment();

    for (const session of state.sessions) {
      const card = cards.get(session.id);

      if (card) {
        fragment.append(card);
      }
    }

    sessionList.append(fragment);
  }

  function resolveDropTarget(event) {
    const card = closestCard(event.target);

    if (card) {
      const rect = card.getBoundingClientRect();
      const placeAfter = event.clientY >= rect.top + rect.height / 2;

      return { card, sessionId: card.dataset.sessionId, placeAfter };
    }

    const cards = sessionList.querySelectorAll('.session-card');

    if (cards.length === 0) {
      return null;
    }

    for (const candidate of cards) {
      const rect = candidate.getBoundingClientRect();

      if (event.clientY < rect.top + rect.height / 2) {
        return { card: candidate, sessionId: candidate.dataset.sessionId, placeAfter: false };
      }
    }

    const lastCard = cards[cards.length - 1];

    return { card: lastCard, sessionId: lastCard.dataset.sessionId, placeAfter: true };
  }

  function getDraggedId(dataTransfer) {
    if (!dataTransfer || typeof dataTransfer.getData !== 'function') {
      return '';
    }

    try {
      return dataTransfer.getData(DRAG_DATA_TYPE);
    } catch {
      return '';
    }
  }

  function hasCopyableContent() {
    return state.sessions.some(
      (session) => typeof session.content === 'string' && session.content.trim() !== '',
    );
  }

  function updateCopyButton() {
    const enabled = hasCopyableContent();

    copyButton.disabled = !enabled;
    copyHint.hidden = enabled;

    if (enabled) {
      copyButton.removeAttribute('aria-describedby');
    } else {
      copyButton.setAttribute('aria-describedby', copyHint.id);
    }
  }

  function updateEmptyState() {
    const hasSessions = state.sessions.length > 0;

    emptyState.hidden = hasSessions;
    sessionList.hidden = !hasSessions;
  }

  function applyCollapsedState(session, body, collapseButton) {
    body.hidden = session.collapsed;
    collapseButton.setAttribute('aria-expanded', String(!session.collapsed));
  }

  function updateSessionLabels(
    session,
    collapseButton,
    removeButton,
    dragHandle,
    moveUpButton,
    moveDownButton,
  ) {
    const action = session.collapsed ? 'Expandir' : 'Recolher';

    collapseButton.setAttribute('aria-label', `${action} sessão: ${session.title}`);
    removeButton.setAttribute('aria-label', `Remover sessão: ${session.title}`);
    dragHandle.setAttribute(
      'aria-label',
      `Arraste a sessão "${session.title}" para reordenar com o mouse`,
    );
    moveUpButton.setAttribute('aria-label', `Mover a sessão "${session.title}" para a frente`);
    moveDownButton.setAttribute('aria-label', `Mover a sessão "${session.title}" para trás`);
  }

  function setTag(tag, session) {
    const value = slugify(session.title);

    tag.textContent = value;
    tag.title = value;
    tag.classList.remove('is-invalid');
  }

  function createSessionCard(session) {
    const fragment = sessionTemplate.content.cloneNode(true);
    const card = fragment.querySelector('.session-card');
    const dragHandle = fragment.querySelector('.drag-handle');
    const moveUpButton = fragment.querySelector('.move-up-button');
    const moveDownButton = fragment.querySelector('.move-down-button');
    const collapseButton = fragment.querySelector('.collapse-button');
    const titleLabel = fragment.querySelector('[data-role="title-label"]');
    const titleField = fragment.querySelector('[data-role="title"]');
    const tag = fragment.querySelector('[data-role="tag"]');
    const removeButton = fragment.querySelector('.remove-button');
    const body = fragment.querySelector('[data-role="body"]');
    const contentLabel = fragment.querySelector('[data-role="content-label"]');
    const contentField = fragment.querySelector('[data-role="content"]');

    const domId = `sessao-${session.id}`;
    const titleId = `${domId}-titulo`;
    const tagId = `${domId}-tag`;
    const contentId = `${domId}-conteudo`;
    const bodyId = `${domId}-corpo`;

    card.dataset.sessionId = session.id;
    titleField.id = titleId;
    titleLabel.htmlFor = titleId;
    titleField.setAttribute('aria-describedby', tagId);
    tag.id = tagId;
    contentField.id = contentId;
    contentLabel.htmlFor = contentId;
    body.id = bodyId;
    collapseButton.setAttribute('aria-controls', bodyId);

    titleField.value = session.title;
    contentField.value = session.content;
    setTag(tag, session);
    applyCollapsedState(session, body, collapseButton);
    updateSessionLabels(
      session,
      collapseButton,
      removeButton,
      dragHandle,
      moveUpButton,
      moveDownButton,
    );

    titleField.addEventListener('input', () => {
      if (isValidTitle(titleField.value)) {
        session.title = titleField.value.trim();
        setTag(tag, session);
        titleField.removeAttribute('aria-invalid');
        updateSessionLabels(
          session,
          collapseButton,
          removeButton,
          dragHandle,
          moveUpButton,
          moveDownButton,
        );
        renderSuggestions();
        scheduleSave();
        return;
      }

      tag.textContent = INVALID_TAG;
      tag.title = INVALID_TAG;
      tag.classList.add('is-invalid');
      titleField.setAttribute('aria-invalid', 'true');
    });

    titleField.addEventListener('blur', () => {
      titleField.value = session.title;
      setTag(tag, session);
      titleField.removeAttribute('aria-invalid');
      updateSessionLabels(
        session,
        collapseButton,
        removeButton,
        dragHandle,
        moveUpButton,
        moveDownButton,
      );
      renderSuggestions();
    });

    contentField.addEventListener('input', () => {
      session.content = contentField.value;
      updateCopyButton();
      scheduleSave();
    });

    collapseButton.addEventListener('click', () => {
      session.collapsed = !session.collapsed;
      applyCollapsedState(session, body, collapseButton);
      updateSessionLabels(
        session,
        collapseButton,
        removeButton,
        dragHandle,
        moveUpButton,
        moveDownButton,
      );
      scheduleSave();
    });

    removeButton.addEventListener('click', () => {
      const confirmed = window.confirm(
        `Remover a sessão "${session.title}"? Esta ação não pode ser desfeita.`,
      );

      if (!confirmed) {
        return;
      }

      const index = state.sessions.indexOf(session);
      if (index === -1) {
        return;
      }

      state.sessions.splice(index, 1);
      card.remove();
      updateEmptyState();
      updateCopyButton();
      renderSuggestions();
      scheduleSave();
    });

    moveUpButton.addEventListener('click', () => moveSession(session, -1));
    moveDownButton.addEventListener('click', () => moveSession(session, 1));

    return { fragment, contentField };
  }

  function appendSessionCard(session) {
    const { fragment, contentField } = createSessionCard(session);

    sessionList.append(fragment);
    return contentField;
  }

  sessionList.addEventListener('dragstart', (event) => {
    const handle =
      event.target && typeof event.target.closest === 'function'
        ? event.target.closest('.drag-handle')
        : null;

    if (!handle) {
      return;
    }

    const card = handle.closest('.session-card');
    const dataTransfer = event.dataTransfer;

    if (!card || !card.dataset.sessionId || !dataTransfer) {
      return;
    }

    clearDragState();
    draggedSessionId = card.dataset.sessionId;
    draggedCard = card;
    dataTransfer.effectAllowed = 'move';
    dataTransfer.setData(DRAG_DATA_TYPE, draggedSessionId);
    card.classList.add('is-dragging');
  });

  sessionList.addEventListener('dragover', (event) => {
    if (!draggedSessionId) {
      return;
    }

    event.preventDefault();

    if (event.dataTransfer) {
      event.dataTransfer.dropEffect = 'move';
    }

    const target = resolveDropTarget(event);
    if (!target) {
      clearDropIndicator();
      return;
    }

    const targetIndex = computeDropIndex(
      state.sessions,
      draggedSessionId,
      target.sessionId,
      target.placeAfter,
    );

    if (targetIndex === -1) {
      clearDropIndicator();
      return;
    }

    setDropIndicator(target.card, target.placeAfter);
  });

  sessionList.addEventListener('dragleave', (event) => {
    if (!draggedSessionId) {
      return;
    }

    const nextTarget = event.relatedTarget;

    if (nextTarget && sessionList.contains(nextTarget)) {
      return;
    }

    clearDropIndicator();
  });

  sessionList.addEventListener('drop', (event) => {
    if (!draggedSessionId) {
      return;
    }

    event.preventDefault();

    const transferId = getDraggedId(event.dataTransfer);
    const draggedId = transferId || draggedSessionId;
    const target = resolveDropTarget(event);

    clearDragState();

    if (!target) {
      return;
    }

    const targetIndex = computeDropIndex(
      state.sessions,
      draggedId,
      target.sessionId,
      target.placeAfter,
    );

    if (targetIndex === -1) {
      return;
    }

    state.sessions = reorderById(state.sessions, draggedId, targetIndex);
    reorderSessionCards();
    saveNow();
  });

  sessionList.addEventListener('dragend', clearDragState);

  document.addEventListener('dragover', (event) => {
    if (!draggedSessionId || sessionList.contains(event.target)) {
      return;
    }

    if (event.dataTransfer) {
      event.dataTransfer.dropEffect = 'none';
    }

    clearDropIndicator();
  });

  document.addEventListener('drop', (event) => {
    if (!draggedSessionId || sessionList.contains(event.target)) {
      return;
    }

    event.preventDefault();
    clearDragState();
  });

  function moveSession(session, offset) {
    const index = state.sessions.indexOf(session);

    if (index === -1) {
      return false;
    }

    const targetIndex = index + offset;

    if (targetIndex < 0 || targetIndex > state.sessions.length - 1) {
      return false;
    }

    state.sessions = reorderById(state.sessions, session.id, targetIndex);
    reorderSessionCards();
    saveNow();

    return true;
  }

  function addSession(title) {
    const session = {
      id: generateId(),
      title,
      content: '',
      collapsed: false,
    };

    state.sessions.push(session);

    const contentField = appendSessionCard(session);
    scheduleSave();
    updateEmptyState();
    updateCopyButton();
    renderSuggestions();
    contentField.focus();
  }

  function showToast(message, duration = TOAST_DURATION) {
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.hidden = false;
    toastTimer = window.setTimeout(() => {
      toast.hidden = true;
    }, duration);
  }

  function copyWithFallback(text) {
    const activeElement = document.activeElement;
    const helper = document.createElement('textarea');

    helper.className = 'clipboard-helper';
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.setAttribute('aria-hidden', 'true');
    helper.tabIndex = -1;
    document.body.append(helper);

    let copied = false;

    try {
      helper.select();
      helper.setSelectionRange(0, helper.value.length);
      copied = document.execCommand('copy');
    } catch {
      // Mantém `copied` falso quando o fallback não é suportado.
    } finally {
      helper.remove();

      if (
        activeElement &&
        activeElement !== document.body &&
        document.contains(activeElement) &&
        typeof activeElement.focus === 'function'
      ) {
        activeElement.focus({ preventScroll: true });
      }
    }

    return copied;
  }

  async function copyText(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Clipboard API bloqueada ou indisponível: tenta o fallback.
      }
    }

    return copyWithFallback(text);
  }

  async function handleCopy() {
    if (!hasCopyableContent()) {
      return;
    }

    const output = buildOutput(state.sessions);
    const copied = await copyText(output);

    showToast(copied ? COPY_SUCCESS : COPY_ERROR);
  }

  addForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const title = newTitleInput.value.trim();

    if (!isValidTitle(title)) {
      showAddError();
      newTitleInput.focus();
      return;
    }

    clearAddError();
    newTitleInput.value = '';
    addSession(title);
  });

  newTitleInput.addEventListener('input', () => {
    if (!addError.hidden) {
      clearAddError();
    }
  });

  themeButton.addEventListener('click', () => {
    const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';

    state.theme = nextTheme;
    applyTheme(nextTheme);
    scheduleSave();
  });

  copyButton.addEventListener('click', handleCopy);

  const loaded = loadState(storage);
  state.theme = loaded.state.theme;
  state.sessions = loaded.state.sessions;

  applyTheme(currentTheme());

  for (const session of state.sessions) {
    appendSessionCard(session);
  }

  renderSuggestions();
  updateEmptyState();
  updateCopyButton();

  if (!storage) {
    showToast(STORAGE_WARNING, WARNING_DURATION);
  } else if (loaded.warning) {
    showToast(LOAD_WARNING, WARNING_DURATION);
  }
})();
