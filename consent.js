// Google Analytics (GA4), loaded only after the visitor accepts.
// Set GA_ID to the property's Measurement ID ("G-..."). While it is the
// placeholder, nothing loads and no banner shows.
(function () {
  var GA_ID = 'G-C52X0M2TDZ';
  var KEY = 'clk-analytics-consent'; // 'granted' | 'denied'
  if (!/^G-[A-Z0-9]{6,}$/.test(GA_ID) || GA_ID === 'G-XXXXXXXXXX') return;

  function loadGA() {
    if (window.__clkGA) return;
    window.__clkGA = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', GA_ID, { anonymize_ip: true });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
    document.head.appendChild(s);
  }

  function choose(value) {
    try { localStorage.setItem(KEY, value); } catch (e) { /* private mode */ }
    hide();
    window['ga-disable-' + GA_ID] = value !== 'granted';
    if (value === 'granted') loadGA();
  }

  var banner = document.getElementById('cookie-banner');
  // The banner's inline display:flex would override the hidden attribute,
  // so hide and show it through style.display.
  function hide() { if (banner) { banner.hidden = true; banner.style.display = 'none'; } }
  function show() {
    if (!banner) {
      banner = document.createElement('div');
      banner.id = 'cookie-banner';
      document.body.appendChild(banner);
    }
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Analytics consent');
    banner.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;z-index:1000;max-width:560px;margin:0 auto;' +
      'background:#1a0535;color:#fff;border-radius:16px;padding:16px 18px;box-shadow:0 10px 30px rgba(0,0,0,.35);' +
      'font:14px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;display:flex;gap:12px;align-items:center;flex-wrap:wrap';
    banner.innerHTML =
      '<span style="flex:1 1 260px">We use Google Analytics to see how people find and use this site. ' +
      'It only runs if you allow it. <a href="/privacy#website-analytics" style="color:#fbbf24">Learn more</a></span>' +
      '<span style="display:flex;gap:8px">' +
      '<button type="button" data-c="denied" style="background:transparent;color:#fff;border:1px solid rgba(255,255,255,.5);border-radius:999px;padding:8px 14px;font:inherit;cursor:pointer">Decline</button>' +
      '<button type="button" data-c="granted" style="background:#f59e0b;color:#1a0535;border:0;border-radius:999px;padding:8px 16px;font:inherit;font-weight:700;cursor:pointer">Accept</button>' +
      '</span>';
    banner.hidden = false;
    banner.style.display = 'flex';
    banner.querySelectorAll('button[data-c]').forEach(function (b) {
      b.addEventListener('click', function () { choose(b.getAttribute('data-c')); });
    });
  }

  // Footer links with data-cookie-settings reopen the banner.
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-cookie-settings]');
    if (t) { e.preventDefault(); show(); }
  });

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) { /* ignore */ }
  if (saved === 'granted') loadGA();
  else if (saved !== 'denied') show();
})();
