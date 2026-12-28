(() => {
  'use strict';
  const panel = document.getElementById('analytics-notice');
  const settings = document.getElementById('analytics-settings');
  if (!panel || !settings || panel.dataset.ready || location.origin !== 'https://toys.aimuse.ae') return;
  const id = panel.dataset.measurementId;
  if (!/^G-[A-Z0-9]+$/.test(id)) return;
  panel.dataset.ready = 'true';

  const key = 'muse-toys-analytics-consent-v1';
  const lifetime = 180 * 86400;
  const disable = 'ga-disable-' + id;
  const contact = '/' + panel.dataset.whatsapp;
  let initialized = false;
  let openedFromFooter = false;
  let expires = 0;
  let expiryTimer;
  window[disable] = true;

  function readChoice() {
    try {
      const item = JSON.parse(localStorage.getItem(key));
      if (item && ['granted', 'denied'].includes(item.value) && Number.isFinite(item.at) &&
          item.at <= Date.now() && item.at + lifetime * 1000 > Date.now()) return item;
    } catch (_) { /* Storage may be blocked. */ }
    return null;
  }

  function clearCookies() {
    // Only remove this stream's cookies on this host. Leave other MUSE sites alone.
    for (const name of ['_ga', '_ga_' + id.slice(2)]) {
      try {
        document.cookie = name + '=; Max-Age=0; Path=/; Domain=toys.aimuse.ae; SameSite=Lax; Secure';
      } catch (_) { /* Cookies may be blocked. */ }
    }
  }

  function start() {
    if (!window[disable]) return;
    window[disable] = false;
    if (initialized) {
      window.gtag('consent', 'update', {analytics_storage: 'granted'});
      return;
    }
    initialized = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'
    });
    window.gtag('consent', 'update', {analytics_storage: 'granted'});

    // Hugo writes the canonical URL. Never use the incoming query, fragment or form data.
    const page = document.querySelector('link[rel="canonical"]').href;
    let referrer = '';
    try {
      const source = new URL(document.referrer);
      if (source.protocol === 'https:' || source.protocol === 'http:') referrer = source.origin + '/';
    } catch (_) { /* Direct visit. */ }
    const config = {
      page_location: page,
      page_referrer: referrer,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_domain: 'toys.aimuse.ae',
      cookie_expires: lifetime,
      cookie_update: false
    };
    if (location.search === '?muse_qa=access-check') {
      Object.assign(config, {
        debug_mode: true, traffic_type: 'muse_qa', campaign_source: 'muse_qa',
        campaign_medium: 'qa', campaign_name: 'access_check', page_title: 'MUSE QA | Toys'
      });
    }
    // Supply sanitized defaults before initialization. Only config owns the page view.
    window.gtag('set', {...config});
    window.gtag('js', new Date());
    window.gtag('config', id, config);
    const script = document.createElement('script');
    script.async = true;
    script.referrerPolicy = 'no-referrer';
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(script);
  }

  function apply(item) {
    panel.hidden = !!item;
    settings.setAttribute('aria-expanded', String(!panel.hidden));
    clearTimeout(expiryTimer);
    expires = item ? item.at + lifetime * 1000 : 0;
    if (item) {
      // The browser timer limit is shorter than the lifetime of a choice.
      function checkExpiry() {
        const remaining = expires - Date.now();
        if (remaining <= 0) apply(null);
        else expiryTimer = setTimeout(checkExpiry, Math.min(remaining, 2147483647));
      }
      checkExpiry();
    }
    if (item?.value === 'granted' && expires > Date.now()) {
      start();
    } else {
      // Stop the tag in place, preserving any unsent enquiry on this page.
      window[disable] = true;
      if (initialized) {
        try { window.gtag('consent', 'update', {analytics_storage: 'denied'}); }
        catch (_) { /* Keep opt-out effective even when the tag is blocked. */ }
        clearCookies();
      }
    }
  }

  function whatsappClick(event) {
    if (!initialized || window[disable] || event.defaultPrevented || !event.isTrusted) return;
    if (Date.now() >= expires) { apply(null); return; }
    if (event.button !== (event.type === 'auxclick' ? 1 : 0)) return;
    const link = event.target.closest?.('a[href]');
    if (!link || link.origin !== 'https://wa.me' || link.pathname !== contact) return;
    const placement = link.closest('footer') ? 'footer' :
      link.matches('[data-ask]') ? 'wishlist' :
      link.matches('[data-chat], [data-basic]') ? 'custom' :
      link.closest('#order-sheet') ? 'wholesale' :
      link.matches('#sw-quote') ? 'swap' :
      link.matches('.pg-dark') ? 'pack_guide' :
      link.matches('.series-quote') ? 'series' :
      link.closest('.trial-quote') ? 'trial' : 'content';
    try {
      window.gtag('event', 'whatsapp_click', {send_to: id, cta_placement: placement});
    } catch (_) { /* A blocked tag must never interfere with the contact link. */ }
  }

  document.addEventListener('click', whatsappClick);
  document.addEventListener('auxclick', whatsappClick);
  const buttons = panel.querySelectorAll('[data-analytics-choice]');
  buttons.forEach(button => button.addEventListener('click', () => {
    const item = {value: button.dataset.analyticsChoice, at: Date.now()};
    try { localStorage.setItem(key, JSON.stringify(item)); }
    catch (_) {
      // If a new choice cannot be persisted, discard any previous choice.
      try { localStorage.removeItem(key); } catch (_) {}
    }
    apply(item);
    if (openedFromFooter) settings.focus({preventScroll: true});
    openedFromFooter = false;
  }));
  settings.hidden = false;
  settings.addEventListener('click', () => {
    openedFromFooter = true;
    panel.hidden = false;
    settings.setAttribute('aria-expanded', 'true');
    buttons[0].focus();
  });
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) apply(readChoice());
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) apply(readChoice());
  });
  apply(readChoice());
})();
