// Lightweight analytics wrapper. Uses GA4 only when VITE_GA_MEASUREMENT_ID is set; otherwise events
// are pushed to window.dataLayer (works with Google Tag Manager or later GA setup). No-op on the server.
// Never pass phone numbers, emails, passwords or identity data as parameters.

let initialised = false;

export const initAnalytics = () => {
  if (typeof window === 'undefined' || initialised) return;
  initialised = true;
  window.dataLayer = window.dataLayer || [];
  const id = import.meta.env.VITE_GA_MEASUREMENT_ID;
  if (!id || typeof window.gtag === 'function') return;
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', id, { send_page_view: false });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
};

export const track = (event, params = {}) => {
  if (typeof window === 'undefined') return;
  try {
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag === 'function') window.gtag('event', event, params);
    else window.dataLayer.push({ event, ...params });
  } catch { /* analytics must never break the app */ }
};
