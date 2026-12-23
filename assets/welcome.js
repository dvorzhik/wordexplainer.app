/**
 * Word Explainer Welcome Page — dynamic pin-state detection and mode switching.
 */
(function initWordExplainerWelcome() {
  'use strict';

  /**
   * Production Chrome Web Store extension ID (32 lowercase letters a-p).
   * Leave empty before publication; local/dev installs automatically pass `?id=<extensionId>`.
   */
  const STORE_EXTENSION_ID = '';

  const EXTENSION_ID_PATTERN = /^[a-p]{32}$/;
  const POLL_INTERVAL_MS = 1500;
  const MODES = Object.freeze({
    PIN: 'pin',
    USAGE: 'usage',
  });

  function isValidExtensionId(value) {
    return typeof value === 'string' && EXTENSION_ID_PATTERN.test(value);
  }

  function normalizeHashMode(rawHash) {
    const cleaned = String(rawHash || '').replace(/^#/, '').trim().toLowerCase();
    if (cleaned === MODES.PIN || cleaned === MODES.USAGE) {
      return cleaned;
    }
    return null;
  }

  function resolveExtensionId(searchParams) {
    const queryId = searchParams.get('id');
    if (isValidExtensionId(queryId)) {
      return queryId;
    }
    if (isValidExtensionId(STORE_EXTENSION_ID)) {
      return STORE_EXTENSION_ID;
    }
    return null;
  }

  function resolveInitialState(locationObj) {
    const hashMode = normalizeHashMode(locationObj.hash);
    if (hashMode) {
      return {
        mode: hashMode,
        source: 'hash',
        manualOverride: true,
      };
    }

    const params = new URLSearchParams(locationObj.search);
    if (params.get('pinned') === '1') {
      return {
        mode: MODES.USAGE,
        source: 'query',
        manualOverride: false,
      };
    }

    return {
      mode: MODES.PIN,
      source: 'fallback',
      manualOverride: false,
    };
  }

  function canMessageExtension() {
    return Boolean(
      typeof window !== 'undefined' &&
        window.chrome &&
        window.chrome.runtime &&
        typeof window.chrome.runtime.sendMessage === 'function'
    );
  }

  function boot() {
    const analytics = window.WordExplainerAnalytics || { init() {}, track() {} };
    analytics.init();

    const i18n = window.WordExplainerI18n || null;
    const initialLangInfo = i18n
      ? i18n.resolveInitialLang(window.location.search)
      : { lang: 'en', source: 'fallback' };

    const params = new URLSearchParams(window.location.search);
    const extensionId = resolveExtensionId(params);
    const initial = resolveInitialState(window.location);

    let currentMode = initial.mode;
    let currentLang = initialLangInfo.lang;
    let isAutoSwitched = false;
    let manualOverride = initial.manualOverride;
    let pollTimerId = null;
    let pollInFlight = false;
    let pollingDisabled = false;

    const views = Array.from(document.querySelectorAll('[data-view]'));
    const switchButtons = Array.from(document.querySelectorAll('[data-switch]'));
    const statusAnnouncer = document.getElementById('statusAnnouncer');
    const usageEyebrow = document.getElementById('usageEyebrow');
    const langSelect = document.getElementById('langSelect');
    const metaDescEl = document.querySelector('meta[name="description"]');
    const tplExtIcon = document.getElementById('tplExtIcon');
    const tplPinIcon = document.getElementById('tplPinIcon');

    function getDict() {
      return i18n ? i18n.getDictionary(currentLang) : null;
    }

    function createSpanWithClass(className, text) {
      const span = document.createElement('span');
      span.className = className;
      span.textContent = text;
      return span;
    }

    function renderRichTemplate(element, template, tokenFactories) {
      if (!element || typeof template !== 'string') {
        return;
      }
      const fragment = document.createDocumentFragment();
      const parts = template.split(/(\*\*[^*]+\*\*|\{[a-zA-Z0-9_]+\})/g);

      for (const part of parts) {
        if (!part) {
          continue;
        }
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          const strong = document.createElement('strong');
          strong.textContent = part.slice(2, -2);
          fragment.appendChild(strong);
        } else if (part.startsWith('{') && part.endsWith('}')) {
          const tokenName = part.slice(1, -1);
          const factory = tokenFactories[tokenName];
          if (typeof factory === 'function') {
            const node = factory();
            if (node) {
              fragment.appendChild(node);
            }
          }
        } else {
          fragment.appendChild(document.createTextNode(part));
        }
      }

      element.replaceChildren(fragment);
    }

    function applyLanguage(langCode) {
      if (!i18n) {
        return;
      }
      const normalized = i18n.normalizeLangCode(langCode) || 'en';
      currentLang = normalized;
      const dict = i18n.getDictionary(normalized);
      const isRtl = dict.dir === 'rtl';

      document.documentElement.lang = normalized;
      document.documentElement.dir = isRtl ? 'rtl' : 'ltr';

      if (metaDescEl && dict.metaDesc) {
        metaDescEl.setAttribute('content', dict.metaDesc);
      }

      if (langSelect && langSelect.value !== normalized) {
        langSelect.value = normalized;
      }

      for (const el of document.querySelectorAll('[data-i18n]')) {
        const key = el.dataset.i18n;
        if (key && typeof dict[key] === 'string') {
          el.textContent = dict[key];
        }
      }

      for (const el of document.querySelectorAll('[data-i18n-aria]')) {
        const key = el.dataset.i18nAria;
        if (key && typeof dict[key] === 'string') {
          el.setAttribute('aria-label', dict[key]);
        }
      }

      for (const el of document.querySelectorAll('[data-i18n-arrow-end]')) {
        const key = el.dataset.i18nArrowEnd;
        if (key && typeof dict[key] === 'string') {
          el.textContent = `${dict[key]} ${isRtl ? '\u2190' : '\u2192'}`;
        }
      }

      for (const el of document.querySelectorAll('[data-i18n-arrow-start]')) {
        const key = el.dataset.i18nArrowStart;
        if (key && typeof dict[key] === 'string') {
          el.textContent = `${isRtl ? '\u2192' : '\u2190'} ${dict[key]}`;
        }
      }

      for (const el of document.querySelectorAll('[data-i18n-arrow-down]')) {
        const key = el.dataset.i18nArrowDown;
        if (key && typeof dict[key] === 'string') {
          el.textContent = `${dict[key]} \u2193`;
        }
      }

      const tryWords = Array.isArray(dict.tryWords) ? dict.tryWords : [];
      const tokenFactories = {
        extIcon: () => (tplExtIcon ? tplExtIcon.content.cloneNode(true) : null),
        pinIcon: () => (tplPinIcon ? tplPinIcon.content.cloneNode(true) : null),
        explain: () => {
          const strong = document.createElement('strong');
          strong.lang = 'en';
          strong.textContent = 'Explain';
          return strong;
        },
        w1: () => createSpanWithClass('try-word', tryWords[0] || 'idempotency'),
        w2: () => createSpanWithClass('try-word', tryWords[1] || 'heuristic'),
        w3: () => createSpanWithClass('try-word', tryWords[2] || 'amortized'),
        selected: () => createSpanWithClass('mock-selected', dict.mockTerm || 'idempotency'),
      };

      for (const el of document.querySelectorAll('[data-i18n-rich]')) {
        const key = el.dataset.i18nRich;
        if (key && typeof dict[key] === 'string') {
          renderRichTemplate(el, dict[key], tokenFactories);
        }
      }

      syncDynamicTextForMode(currentMode, { autoSwitched: isAutoSwitched, announce: false });
    }

    function syncDynamicTextForMode(mode, options = {}) {
      const { autoSwitched = false, announce = false } = options;
      const dict = getDict();

      if (usageEyebrow) {
        if (dict) {
          usageEyebrow.textContent = autoSwitched
            ? dict.usageEyebrowPinned
            : dict.usageEyebrowReady;
        } else {
          usageEyebrow.textContent = autoSwitched ? 'Pinned to toolbar' : "You're all set";
        }
      }

      if (dict) {
        document.title = mode === MODES.USAGE ? dict.titleUsage : dict.titlePin;
      } else {
        document.title =
          mode === MODES.USAGE
            ? 'How to Use Word Explainer'
            : 'Pin Word Explainer to Your Toolbar';
      }

      if (announce && autoSwitched && statusAnnouncer) {
        statusAnnouncer.textContent = dict
          ? dict.announcePinned
          : 'Word Explainer is now pinned to your toolbar. Highlight any word on a webpage to get an instant explanation.';
      }
    }

    function syncDomForMode(mode, options = {}) {
      const { autoSwitched = false } = options;
      isAutoSwitched = autoSwitched;

      document.body.dataset.mode = mode;

      for (const view of views) {
        const isActive = view.dataset.view === mode;
        view.hidden = !isActive;
      }

      for (const button of switchButtons) {
        if (button.classList.contains('mode-tab')) {
          const isPressed = button.dataset.switch === mode;
          button.setAttribute('aria-pressed', String(isPressed));
        }
      }

      syncDynamicTextForMode(mode, { autoSwitched, announce: autoSwitched });
    }

    function stopPolling() {
      if (pollTimerId !== null) {
        window.clearInterval(pollTimerId);
        pollTimerId = null;
      }
    }

    function pollPinState() {
      if (
        pollingDisabled ||
        manualOverride ||
        currentMode !== MODES.PIN ||
        pollInFlight ||
        document.visibilityState !== 'visible' ||
        !extensionId ||
        !canMessageExtension()
      ) {
        return;
      }

      pollInFlight = true;

      try {
        window.chrome.runtime.sendMessage(
          extensionId,
          { type: 'getPinState' },
          (response) => {
            pollInFlight = false;

            // Always read runtime.lastError inside the callback to keep the console clean.
            const runtimeError = window.chrome?.runtime?.lastError;
            if (runtimeError) {
              pollingDisabled = true;
              stopPolling();
              return;
            }

            if (manualOverride || currentMode !== MODES.PIN) {
              stopPolling();
              return;
            }

            if (response && response.isOnToolbar === true) {
              const previousMode = currentMode;
              currentMode = MODES.USAGE;
              stopPolling();
              syncDomForMode(MODES.USAGE, { autoSwitched: true });
              analytics.track('welcome_pin_detected', {
                from_mode: previousMode,
                to_mode: MODES.USAGE,
                trigger: 'getPinState',
              });
            }
          }
        );
      } catch {
        pollInFlight = false;
        pollingDisabled = true;
        stopPolling();
      }
    }

    function startPollingIfNeeded() {
      if (
        pollingDisabled ||
        manualOverride ||
        currentMode !== MODES.PIN ||
        !extensionId ||
        !canMessageExtension()
      ) {
        return;
      }

      stopPolling();
      pollPinState();
      pollTimerId = window.setInterval(pollPinState, POLL_INTERVAL_MS);
    }

    function switchModeManually(nextMode) {
      if (nextMode !== MODES.PIN && nextMode !== MODES.USAGE) {
        return;
      }

      const previousMode = currentMode;
      manualOverride = true;
      stopPolling();

      if (nextMode !== currentMode) {
        currentMode = nextMode;
        syncDomForMode(nextMode, { autoSwitched: false });

        if (window.history && typeof window.history.replaceState === 'function') {
          const nextUrl = `${window.location.pathname}${window.location.search}#${nextMode}`;
          window.history.replaceState(null, '', nextUrl);
        }

        analytics.track('welcome_mode_switch', {
          from_mode: previousMode,
          to_mode: nextMode,
          trigger: 'manual',
        });
      }
    }

    for (const button of switchButtons) {
      button.addEventListener('click', (event) => {
        const targetMode = button.dataset.switch;
        if (!targetMode) {
          return;
        }
        event.preventDefault();
        switchModeManually(targetMode);
      });
    }

    window.addEventListener('hashchange', () => {
      const hashMode = normalizeHashMode(window.location.hash);
      if (hashMode) {
        switchModeManually(hashMode);
      }
    });

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        pollPinState();
      }
    });

    if (langSelect && i18n) {
      langSelect.addEventListener('change', () => {
        const nextLang = i18n.normalizeLangCode(langSelect.value);
        if (!nextLang || nextLang === currentLang) {
          return;
        }
        const previousLang = currentLang;
        i18n.writeStoredLang(nextLang);
        applyLanguage(nextLang);

        if (window.history && typeof window.history.replaceState === 'function') {
          const nextParams = new URLSearchParams(window.location.search);
          if (nextParams.has('lang')) {
            nextParams.set('lang', nextLang);
            const searchStr = nextParams.toString();
            const nextUrl = `${window.location.pathname}${searchStr ? `?${searchStr}` : ''}${window.location.hash}`;
            window.history.replaceState(null, '', nextUrl);
          }
        }

        analytics.track('welcome_language_change', {
          from_lang: previousLang,
          to_lang: nextLang,
        });
      });
    }

    // Apply initial language and mode, then report page open event.
    applyLanguage(currentLang);
    syncDomForMode(currentMode, { autoSwitched: false });
    analytics.track('welcome_open', {
      initial_mode: currentMode,
      source: initial.source,
      has_extension_id: Boolean(extensionId),
      lang: currentLang,
      lang_source: initialLangInfo.source,
    });

    startPollingIfNeeded();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
