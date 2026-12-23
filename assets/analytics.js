/**
 * Word Explainer — lightweight analytics wrapper (GA4 + Yandex.Metrica).
 *
 * Fill in your IDs below when ready; empty values keep external scripts disabled
 * so the page makes zero unnecessary network requests before configuration.
 */
(function initWordExplainerAnalytics(globalScope) {
  'use strict';

  const DEFAULT_CONFIG = Object.freeze({
    gaMeasurementId: '', // Example: 'G-XXXXXXXXXX'
    yandexMetricaId: null, // Example: 12345678
    debug: false,
  });

  const userConfig =
    globalScope.WORD_EXPLAINER_ANALYTICS_CONFIG &&
    typeof globalScope.WORD_EXPLAINER_ANALYTICS_CONFIG === 'object'
      ? globalScope.WORD_EXPLAINER_ANALYTICS_CONFIG
      : {};

  const config = {
    ...DEFAULT_CONFIG,
    ...userConfig,
  };

  let initialized = false;

  function loadGoogleAnalytics(measurementId) {
    if (!measurementId || typeof measurementId !== 'string') {
      return;
    }

    globalScope.dataLayer = globalScope.dataLayer || [];
    globalScope.gtag =
      globalScope.gtag ||
      function gtag() {
        globalScope.dataLayer.push(arguments);
      };

    globalScope.gtag('js', new Date());
    globalScope.gtag('config', measurementId, {
      send_page_view: true,
      transport_type: 'beacon',
    });

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.appendChild(script);
  }

  function loadYandexMetrica(counterId) {
    const numericId = Number(counterId);
    if (!Number.isInteger(numericId) || numericId <= 0) {
      return;
    }

    if (typeof globalScope.ym !== 'function') {
      globalScope.ym = function ymStub() {
        (globalScope.ym.a = globalScope.ym.a || []).push(arguments);
      };
      globalScope.ym.l = Date.now();
    }

    globalScope.ym(numericId, 'init', {
      clickmap: true,
      trackLinks: true,
      accurateTrackBounce: true,
      webvisor: false,
    });

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://mc.yandex.ru/metrika/tag.js';
    document.head.appendChild(script);
  }

  function init() {
    if (initialized) {
      return;
    }
    initialized = true;

    loadGoogleAnalytics(config.gaMeasurementId.trim());
    loadYandexMetrica(config.yandexMetricaId);
  }

  function track(eventName, params = {}) {
    if (!eventName || typeof eventName !== 'string') {
      return;
    }

    const payload = params && typeof params === 'object' ? params : {};

    if (config.debug) {
      console.info('[Word Explainer Analytics]', eventName, payload);
    }

    if (config.gaMeasurementId && typeof globalScope.gtag === 'function') {
      try {
        globalScope.gtag('event', eventName, payload);
      } catch {
        // Ignore analytics transport errors so UX is never interrupted.
      }
    }

    const ymId = Number(config.yandexMetricaId);
    if (Number.isInteger(ymId) && ymId > 0 && typeof globalScope.ym === 'function') {
      try {
        globalScope.ym(ymId, 'reachGoal', eventName, payload);
      } catch {
        // Ignore analytics transport errors so UX is never interrupted.
      }
    }
  }

  globalScope.WordExplainerAnalytics = Object.freeze({
    init,
    track,
  });
})(window);
