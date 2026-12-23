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

    const params = new URLSearchParams(window.location.search);
    const extensionId = resolveExtensionId(params);
    const initial = resolveInitialState(window.location);

    let currentMode = initial.mode;
    let manualOverride = initial.manualOverride;
    let pollTimerId = null;
    let pollInFlight = false;
    let pollingDisabled = false;

    const views = Array.from(document.querySelectorAll('[data-view]'));
    const switchButtons = Array.from(document.querySelectorAll('[data-switch]'));
    const statusAnnouncer = document.getElementById('statusAnnouncer');
    const usageEyebrow = document.getElementById('usageEyebrow');

    function syncDomForMode(mode, options = {}) {
      const { autoSwitched = false } = options;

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

      if (usageEyebrow) {
        usageEyebrow.textContent = autoSwitched ? 'Pinned to toolbar' : "You're all set";
      }

      document.title =
        mode === MODES.USAGE
          ? 'How to Use Word Explainer'
          : 'Pin Word Explainer to Your Toolbar';

      if (autoSwitched && statusAnnouncer) {
        statusAnnouncer.textContent =
          'Word Explainer is now pinned to your toolbar. Highlight any word on a webpage to get an instant explanation.';
      }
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

    // Apply initial mode and report page open event.
    syncDomForMode(currentMode, { autoSwitched: false });
    analytics.track('welcome_open', {
      initial_mode: currentMode,
      source: initial.source,
      has_extension_id: Boolean(extensionId),
    });

    startPollingIfNeeded();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
