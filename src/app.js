(function () {
  'use strict';

  const { buildOutput, isValidTitle, slugify, uniqueTitles } = globalThis.PromptadorDomain;

  const TITLE_ERROR = 'Informe um título com pelo menos uma letra ou número.';
  const INVALID_TAG = 'título inválido';
  const COPY_SUCCESS = 'Copiado!';
  const COPY_ERROR = 'Não foi possível copiar. Tente novamente.';
  const TOAST_DURATION = 2000;

  const state = {
    sessions: [],
  };

  const addForm = document.getElementById('add-form');
  const newTitleInput = document.getElementById('new-title');
  const addError = document.getElementById('add-error');
  const titleSuggestions = document.getElementById('title-suggestions');
  const emptyState = document.getElementById('empty-state');
  const sessionList = document.getElementById('session-list');
  const copyButton = document.getElementById('copy-button');
  const copyHint = document.getElementById('copy-hint');
  const toast = document.getElementById('toast');
  const sessionTemplate = document.getElementById('session-template');

  let toastTimer = 0;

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

  function updateSessionLabels(session, collapseButton, removeButton) {
    const action = session.collapsed ? 'Expandir' : 'Recolher';

    collapseButton.setAttribute('aria-label', `${action} sessão: ${session.title}`);
    removeButton.setAttribute('aria-label', `Remover sessão: ${session.title}`);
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
    updateSessionLabels(session, collapseButton, removeButton);

    titleField.addEventListener('input', () => {
      if (isValidTitle(titleField.value)) {
        session.title = titleField.value.trim();
        setTag(tag, session);
        titleField.removeAttribute('aria-invalid');
        updateSessionLabels(session, collapseButton, removeButton);
        renderSuggestions();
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
      updateSessionLabels(session, collapseButton, removeButton);
      renderSuggestions();
    });

    contentField.addEventListener('input', () => {
      session.content = contentField.value;
      updateCopyButton();
    });

    collapseButton.addEventListener('click', () => {
      session.collapsed = !session.collapsed;
      applyCollapsedState(session, body, collapseButton);
      updateSessionLabels(session, collapseButton, removeButton);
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
    });

    return { fragment, contentField };
  }

  function addSession(title) {
    const session = {
      id: generateId(),
      title,
      content: '',
      collapsed: false,
    };

    state.sessions.push(session);

    const { fragment, contentField } = createSessionCard(session);
    sessionList.append(fragment);
    updateEmptyState();
    updateCopyButton();
    renderSuggestions();
    contentField.focus();
  }

  function showToast(message) {
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.hidden = false;
    toastTimer = window.setTimeout(() => {
      toast.hidden = true;
    }, TOAST_DURATION);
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

  copyButton.addEventListener('click', handleCopy);

  renderSuggestions();
  updateEmptyState();
  updateCopyButton();
})();
