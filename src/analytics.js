/* TINDRA analytics: PostHog, cookieless, nothing typed or chosen is recorded. Rules: contracts/analytics.json */
const A = window.TINDRA_ANALYTICS;
if (A && A.hosts.includes(location.hostname)) {
  import(A.sdk).then(({ default: posthog }) => {
    posthog.init(A.token, {
      api_host: A.host,
      defaults: '2026-08-30',
      cookieless_mode: 'always',
      disable_persistence: true,
      capture_pageview: false,
      capture_pageleave: true,
      autocapture: true,
      mask_all_text: true,
      mask_all_element_attributes: true,
      rageclick: true,
      capture_dead_clicks: true,
      enable_heatmaps: true,
      disable_session_recording: true,
      disable_surveys: true,
    });
    const STEP = { book: 1, 'book-details': 2, 'book-time': 3 };
    const page = () => {
      const h = location.hash.slice(1) || 'home';
      posthog.capture('$pageview', { $current_url: location.origin + '/' + h, $pathname: '/' + h });
      if (STEP[h]) posthog.capture('booking_step', { step: STEP[h] });
    };
    page();
    addEventListener('hashchange', page);
    document.addEventListener('click', (e) => {
      const c = e.target.closest && e.target.closest('[data-call],a[href^="tel:"]');
      if (c) posthog.capture('call_tap');
      const m = e.target.closest && e.target.closest('a[href^="mailto:"]');
      if (m) posthog.capture('email_tap');
    }, true);
  }).catch(() => {});
}
