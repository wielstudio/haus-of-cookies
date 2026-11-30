/* Google Analytics 4: se activa solo si VITE_GA_ID está definido (ej. G-XXXXXXX). */
export function initAnalytics() {
  const id = import.meta.env.VITE_GA_ID;
  if (!id || typeof window === 'undefined') return;
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', id);
}
