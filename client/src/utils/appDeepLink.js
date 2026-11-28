/* Abre las tiendas de Rappi y PedidosYa directamente en su app nativa en mobile.
   - Android: usa intent:// con package + S.browser_fallback_url a la tienda web si la app no está instalada.
   - iOS: navega en la misma pestaña (sin target="_blank") para que Universal Links abra la app nativa.
   - Escritorio: mantiene el enlace web estándar en una pestaña nueva. */

const APP_PACKAGES = [
  { match: /(^|\.)rappi\.com(\.[a-z]{2})?$/i, androidPackage: 'com.grability.rappi' },
  { match: /(^|\.)pedidosya\.com(\.[a-z]{2})?$/i, androidPackage: 'com.pedidosya' },
];

function getPlatform() {
  if (typeof navigator === 'undefined') return 'desktop';
  const ua = navigator.userAgent || '';
  if (/android/i.test(ua)) return 'android';
  if (/iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) {
    return 'ios';
  }
  return 'desktop';
}

function findAndroidPackage(urlObj) {
  const entry = APP_PACKAGES.find((item) => item.match.test(urlObj.hostname));
  return entry ? entry.androidPackage : null;
}

export function getExternalLinkProps(href) {
  if (!href || typeof href !== 'string' || !/^https?:\/\//i.test(href)) {
    return { href, target: '_blank', rel: 'noopener noreferrer' };
  }

  let parsed;
  try {
    parsed = new URL(href);
  } catch {
    return { href, target: '_blank', rel: 'noopener noreferrer' };
  }

  const androidPackage = findAndroidPackage(parsed);
  if (!androidPackage) {
    return { href, target: '_blank', rel: 'noopener noreferrer' };
  }

  const platform = getPlatform();

  if (platform === 'android') {
    const scheme = parsed.protocol.replace(':', '');
    const pathAndQuery = `${parsed.host}${parsed.pathname}${parsed.search}${parsed.hash}`;
    const fallback = encodeURIComponent(href);
    const intentUrl = `intent://${pathAndQuery}#Intent;scheme=${scheme};package=${androidPackage};S.browser_fallback_url=${fallback};end`;
    return { href: intentUrl };
  }

  if (platform === 'ios') {
    return { href };
  }

  return { href, target: '_blank', rel: 'noopener noreferrer' };
}
