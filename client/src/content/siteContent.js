/* Contenido del sitio: lo que ve el visitante sale de acá.
   - Modo normal: la versión PUBLICADA desde el panel (localStorage). Si nunca se publicó nada, el contenido
     original de data/hausData.js.
   - Modo vista previa (?preview=local): el BORRADOR del panel. Se actualiza en vivo cuando el panel guarda
     (evento `storage`), así el editor visual muestra los cambios al instante.
   MOCK: no hay servidor; todo vive en este navegador. */
import { useSyncExternalStore } from 'react';
import {
  FAQS,
  FEATURED_COOKIES,
  LINKS as BASE_LINKS,
  MOCK_LINKS as BASE_MOCK,
  NAV_ITEMS as BASE_NAV,
  WHATSAPP_OFF as BASE_OFF,
  WHATSAPP_PHONE as BASE_PHONE,
  HERO_IMAGES,
  HOURS,
  HOURS_ORDER,
  IDENTITY_IMAGES,
  MENU_CATEGORIES,
  MENU_DOCS,
  PROMOS,
} from '../data/hausData';

export const PREFIX = 'hoc_admin_v2_';
export const STORE_KEYS = { draft: 'draft', published: 'published', history: 'history', media: 'media', session: 'session' };

export const SECTION_IDS = ['hero', 'featured', 'promos', 'identity', 'menu', 'reviews', 'faq', 'hours', 'location'];
/* Componentes sueltos que se pueden prender y apagar desde el panel. */
export const COMPONENT_LABELS = {
  banner: 'Banner de promos (debajo del menú)',
  popup: 'Pop-up de promo al entrar',
  chat: 'Chat de ayuda (burbuja)',
  whatsapp: 'Botón flotante de WhatsApp',
  ratings: 'Calificaciones (Google, Rappi, PedidosYa)',
  footer: 'Pie de página',
};
export const COMPONENT_IDS = Object.keys(COMPONENT_LABELS);

/* Enlaces del sitio que se pueden editar desde el panel (clave -> nombre). */
export const LINK_DEFS = [
  { key: 'whatsapp', label: 'WhatsApp (pedidos)' },
  { key: 'instagram', label: 'Instagram' },
  { key: 'pedidosYa', label: 'PedidosYa' },
  { key: 'rappi', label: 'Rappi' },
  { key: 'mercadoPago', label: 'Mercado Pago' },
  { key: 'tiktok', label: 'TikTok', mock: true },
  { key: 'giftCard', label: 'Gift Card', mock: true },
  { key: 'menuPdf', label: 'Menú en PDF (nube)' },
  { key: 'menuWeb', label: 'Menú de bebidas y café' },
  { key: 'llms', label: 'Agents (archivo llms.txt para IA)' },
  { key: 'mapDirect', label: 'Google Maps (botón "Abrir ubicación")' },
];

/* Botones / elementos que se pueden ordenar y mostrar u ocultar, por grupo. `link` = enlace que usa. */
export const UI_GROUPS = [
  { id: 'hero.ctas', label: 'Portada: botones', items: [{ id: 'order', label: 'Pedí tus Cookies', link: 'whatsapp' }, { id: 'menu', label: 'Ver Menú y Precios' }] },
  { id: 'nav', label: 'Navegación (menú superior y footer)', items: [{ id: 'menu', label: 'Menú' }, { id: 'promos', label: 'Promos' }, { id: 'recalenta', label: 'Recalentá' }, { id: 'faq', label: 'Preguntas Frecuentes' }, { id: 'location', label: '¿Dónde estamos?' }] },
  { id: 'order.options', label: 'Menú desplegable "Pedí tus Cookies"', items: [{ id: 'whatsapp', label: 'WhatsApp', link: 'whatsapp' }, { id: 'mercadopago', label: 'Mercado Pago', link: 'mercadoPago' }, { id: 'rappi', label: 'Rappi', link: 'rappi' }, { id: 'pedidosya', label: 'PedidosYa', link: 'pedidosYa' }, { id: 'promos', label: 'Promos' }, { id: 'giftcard', label: 'Gift Card', link: 'giftCard' }] },
  { id: 'identity.channels', label: 'Identidad: íconos de canales', items: [{ id: 'whatsapp', label: 'WhatsApp', link: 'whatsapp' }, { id: 'pedidosya', label: 'PedidosYa', link: 'pedidosYa' }, { id: 'rappi', label: 'Rappi', link: 'rappi' }, { id: 'mercadopago', label: 'Mercado Pago', link: 'mercadoPago' }, { id: 'instagram', label: 'Instagram', link: 'instagram' }, { id: 'tiktok', label: 'TikTok', link: 'tiktok' }] },
  { id: 'location.cards', label: 'Ubicación: botones', items: [{ id: 'whatsapp', label: 'WhatsApp', link: 'whatsapp' }, { id: 'pedidosya', label: 'PedidosYa', link: 'pedidosYa' }, { id: 'rappi', label: 'Rappi', link: 'rappi' }, { id: 'mercadopago', label: 'Mercado Pago', link: 'mercadoPago' }, { id: 'instagram', label: 'Instagram', link: 'instagram' }, { id: 'maps', label: 'Google Maps', link: 'mapDirect' }] },
  { id: 'footer.channels', label: 'Footer: canales y redes', items: [{ id: 'whatsapp', label: 'WhatsApp', link: 'whatsapp' }, { id: 'pedidosya', label: 'PedidosYa', link: 'pedidosYa' }, { id: 'mercadopago', label: 'Mercado Pago', link: 'mercadoPago' }, { id: 'instagram', label: 'Instagram', link: 'instagram' }, { id: 'tiktok', label: 'TikTok', link: 'tiktok' }, { id: 'promos', label: 'Promos' }, { id: 'giftcard', label: 'Gift Card', link: 'giftCard' }, { id: 'pdf', label: 'Menú Precios (PDF)', link: 'menuPdf' }] },
  { id: 'footer.bottom', label: 'Footer: enlace inferior', items: [{ id: 'agents', label: 'Agents (llms.txt)', link: 'llms' }] },
];

/* Ordena y filtra una lista de { id, ... } según lo configurado en el panel (content.ui). */
export function ordered(ui, group, items) {
  const order = ui?.order?.[group] || [];
  const rank = (id) => {
    const i = order.indexOf(id);
    return i === -1 ? 1000 : i;
  };
  return items
    .map((it, i) => ({ it, i }))
    .filter(({ it }) => !ui?.hidden?.[`${group}.${it.id}`])
    .sort((a, b) => rank(a.it.id) - rank(b.it.id) || a.i - b.i)
    .map(({ it }) => it);
}

/* Foto real de cada promo del carrusel de la home (se puede cambiar desde el panel). */
export const DEFAULT_PROMO_IMAGES = {
  'whatsapp-30': '/images/plate-cookies.webp',
  'box-navidad': '/images/cookies-bandeja.webp',
  'gift-card': '/images/hero/cookie-plato-rosa.webp',
  'pedidos-fiestas': '/images/hero/mesa-plato.webp',
  'edicion-navidad': '/images/hero/brookie-corte.webp',
};

/* Cucarda de cada promo (texto grande / texto chico). Editable desde el panel. */
export const DEFAULT_PROMO_SEALS = {
  'whatsapp-30': { big: '30%', small: 'OFF' },
  'box-navidad': { big: '15%', small: 'OFF' },
  'gift-card': { big: 'GIFT', small: 'CARD' },
  'pedidos-fiestas': { big: '24 y 31', small: 'FIESTAS' },
  'edicion-navidad': { big: 'NAVIDAD', small: 'EDICIÓN LIMITADA' },
};

export const DEFAULT_QUICK = ['Precios', 'Horarios', 'Hacer un pedido', 'Dónde están'];
const OLD_QUICK = JSON.stringify(['Precios', 'Horarios', 'Cómo recalentar', 'Envíos', 'Hacer un pedido', 'Dónde están']);

export const SECTION_LABELS = {
  hero: 'Portada (hero)',
  featured: 'Nuestras cookies (carrusel)',
  promos: 'Promos (carrusel)',
  identity: 'Identidad y canales',
  menu: 'Resumen del menú',
  reviews: 'Reseñas',
  faq: 'Preguntas frecuentes',
  hours: 'Horarios',
  location: 'Ubicación',
};

let idCounter = 0;
export const makeId = (prefix) => `${prefix}-${Math.random().toString(36).slice(2, 8)}${(idCounter += 1)}`;

/* Contenido original (a partir de hausData.js), con ids para poder editarlo. */
export function defaultContent() {
  return {
    layout: SECTION_IDS.map((id) => ({ id, visible: true })),
    texts: { es: {}, en: {} },
    components: Object.fromEntries(COMPONENT_IDS.map((id) => [id, true])),
    links: Object.fromEntries(LINK_DEFS.map(({ key }) => [key, key === 'tiktok' ? BASE_MOCK.tiktok : key === 'giftCard' ? BASE_MOCK.giftCard : BASE_LINKS[key]])),
    whatsapp: { phone: BASE_PHONE, off: BASE_OFF },
    chat: {
      name: 'Haus Bot',
      subtitle: 'Asistente de prueba',
      tour: true, // botón Recorrido del chat
      greeting: '¡Hola! Soy el asistente de Haus of Cookies (demo). Preguntame por precios, horarios, envíos o cómo recalentar tus cookies.',
      quick: [...DEFAULT_QUICK],
      custom: [],
      fallback: '',
    },
    ui: { hidden: {}, order: {} },
    menuDocs: MENU_DOCS.map((d) => ({
      ...structuredClone(d),
      visible: true,
      pages: d.pages.map((pg) => ({ ...pg, id: makeId('pg') })),
      pagesEn: (d.pagesEn || []).map((pg) => ({ ...pg, id: makeId('pg') })),
      pdfUrlEn: d.pdfUrlEn || '',
    })),
    hero: HERO_IMAGES.map((src) => ({ id: makeId('hero'), src })),
    identity: IDENTITY_IMAGES.map((i) => ({ id: makeId('idn'), ...i })),
    featured: structuredClone(FEATURED_COOKIES),
    promos: PROMOS.map((p) => ({
      id: p.id,
      active: true,
      eyebrow: p.eyebrow,
      banner: p.banner,
      title: p.title,
      description: p.description,
      cta: p.cta,
      image: DEFAULT_PROMO_IMAGES[p.id] || '/images/cookies-vitrina.webp',
      seal: { ...(DEFAULT_PROMO_SEALS[p.id] || { big: '', small: '' }) },
      link: p.href || p.to || '',
    })),
    categories: MENU_CATEGORIES.map((c) => ({
      ...structuredClone(c),
      subtitle: c.subtitle || '',
      items: c.items.map((i) => ({ ...i, id: makeId('item'), description: i.description || '', meta: i.meta || '', visible: true })),
    })),
    hours: HOURS_ORDER.map((d) => ({ day: d, open: Boolean(HOURS[d]), from: HOURS[d]?.[0] || '13:00', to: HOURS[d]?.[1] || '20:00' })),
    faqs: structuredClone(FAQS),
  };
}

/* Completa lo que falte (borradores viejos o incompletos). */
export function normalizeContent(c) {
  const d = defaultContent();
  const out = { ...d, ...c, texts: { es: { ...(c?.texts?.es || {}) }, en: { ...(c?.texts?.en || {}) } } };
  out.components = { ...d.components, ...(c?.components || {}) };
  out.links = { ...d.links, ...(c?.links || {}) };
  out.whatsapp = { ...d.whatsapp, ...(c?.whatsapp || {}) };
  out.chat = { ...d.chat, ...(c?.chat || {}) };
  // borradores con la lista de atajos anterior (sin tocar): se pasan a la nueva
  if (JSON.stringify(out.chat.quick) === OLD_QUICK) out.chat.quick = [...d.chat.quick];
  // datos nuevos que los borradores viejos no traen (subtítulo de grupo de cada producto)
  const baseGroup = new Map();
  d.categories.forEach((cat) => cat.items.forEach((i) => i.group && baseGroup.set(`${cat.id}::${i.name}`, i.group)));
  out.categories = (out.categories || []).map((cat) => ({
    ...cat,
    items: cat.items.map((i) => (i.group === undefined && baseGroup.has(`${cat.id}::${i.name}`) ? { ...i, group: baseGroup.get(`${cat.id}::${i.name}`) } : i)),
  }));
  out.menuDocs = Array.isArray(c?.menuDocs) ? c.menuDocs : d.menuDocs;
  // borradores viejos: completar la versión en inglés de cada menú con la de fábrica
  out.menuDocs = out.menuDocs.map((doc) => {
    const base = d.menuDocs.find((x) => x.id === doc.id);
    if (!base || doc.pagesEn !== undefined) return doc;
    return { ...doc, pagesEn: base.pagesEn, pdfUrlEn: base.pdfUrlEn };
  });
  out.ui = { hidden: { ...(c?.ui?.hidden || {}) }, order: { ...(c?.ui?.order || {}) } };
  const known = new Set((out.layout || []).map((s) => s.id));
  const layout = (out.layout || []).filter((s) => SECTION_IDS.includes(s.id));
  SECTION_IDS.filter((id) => !known.has(id)).forEach((id) => {
    // una sección nueva se ubica después de la que le sigue por defecto (antes de 'identity', etc.)
    const prev = SECTION_IDS[SECTION_IDS.indexOf(id) - 1];
    const at = layout.findIndex((s) => s.id === prev);
    layout.splice(at === -1 ? layout.length : at + 1, 0, { id, visible: true });
  });
  out.layout = layout;
  out.promos = (out.promos || []).map((pr) => {
    let next = pr.image === undefined ? { ...pr, image: DEFAULT_PROMO_IMAGES[pr.id] || '/images/cookies-vitrina.webp' } : pr;
    if (next.seal === undefined) next = { ...next, seal: { ...(DEFAULT_PROMO_SEALS[pr.id] || { big: '', small: '' }) } };
    return next;
  });
  return out;
}

/* ---------- Lectura del almacenamiento ---------- */
const readKey = (key) => {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};
const mediaList = () => readKey(STORE_KEYS.media) || [];

/* 'local:<id>' -> data URL de la biblioteca de imágenes del panel; cualquier otra ruta queda igual. */
const pdfBlobs = new Map();
function pdfBlobUrl(item) {
  // los navegadores no abren PDFs desde data: URLs: se convierten en un enlace blob:
  if (!pdfBlobs.has(item.id)) {
    const bin = atob(item.dataUrl.split(',')[1] || '');
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
    pdfBlobs.set(item.id, URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' })));
  }
  return pdfBlobs.get(item.id);
}
export function resolveSrc(src, media = mediaList()) {
  if (typeof src === 'string' && src.startsWith('local:')) {
    const item = media.find((m) => `local:${m.id}` === src);
    if (!item) return '';
    return item.kind === 'pdf' ? pdfBlobUrl(item) : item.dataUrl;
  }
  return src;
}

const params = () => new URLSearchParams(typeof window === 'undefined' ? '' : window.location.search);
export const isPreview = () => params().get('preview') === 'local';
export const isEditMode = () => isPreview() && params().get('edit') === '1' && window.parent !== window;

/* Pasa el contenido del panel a la forma que usan los componentes del sitio (mismos nombres que hausData.js). */
function toSite(content) {
  const LINKS = { ...BASE_LINKS };
  Object.entries(content.links).forEach(([k, v]) => {
    if (v && v.trim() && k in BASE_LINKS) LINKS[k] = v.trim();
  });
  const media = mediaList();
  const R = (s) => resolveSrc(s, media);
  const HOURS_MAP = {};
  content.hours.forEach((h) => {
    if (h.open) HOURS_MAP[h.day] = [h.from, h.to];
  });
  const PROMOS_LIVE = content.promos
    .filter((p) => p.active)
    .map((p) => ({ ...p, image: R(p.image), [String(p.link || '').startsWith('/') ? 'to' : 'href']: p.link }));
  return {
    layout: content.layout,
    texts: content.texts,
    components: content.components,
    chat: content.chat,
    UI: content.ui,
    LINKS,
    MOCK_LINKS: { ...BASE_MOCK, tiktok: content.links.tiktok || '#', giftCard: content.links.giftCard || '#' },
    WHATSAPP_PHONE: content.whatsapp.phone || BASE_PHONE,
    WHATSAPP_OFF: content.whatsapp.off ?? BASE_OFF,
    WHATSAPP_DIGITS: String(content.whatsapp.phone || BASE_PHONE).replace(/\D/g, ''),
    NAV_ITEMS: ordered(content.ui, 'nav', BASE_NAV.map((n, i) => ({ ...n, id: ['menu', 'promos', 'recalenta', 'faq', 'location'][i] || n.href }))),
    HERO_IMAGES: content.hero.map((h) => R(h.src)).filter(Boolean),
    IDENTITY_IMAGES: content.identity.map((i) => ({ ...i, src: R(i.src) })).filter((i) => i.src),
    FEATURED_COOKIES: content.featured.map((f) => ({ ...f, image: R(f.image) })),
    PROMOS: PROMOS_LIVE,
    PROMO_BANNER: PROMOS_LIVE.map((p) => p.banner),
    MENU_CATEGORIES: content.categories.map((c) => ({ ...c, image: c.image ? R(c.image) : c.image, items: c.items.filter((i) => i.visible !== false).map((i) => ({ ...i, image: i.image ? R(i.image) : i.image })) })),
    MENU_DOCS: content.menuDocs
      .filter((d) => d.visible !== false)
      .map((d) => ({
        ...d,
        pdfUrl: R(d.pdfUrl),
        pdfUrlEn: R(d.pdfUrlEn || ''),
        pages: d.pages.map((pg) => ({ ...pg, src: R(pg.src) })).filter((pg) => pg.src),
        pagesEn: (d.pagesEn || []).map((pg) => ({ ...pg, src: R(pg.src) })).filter((pg) => pg.src),
      })),
    HOURS: HOURS_MAP,
    FAQS: content.faqs,
  };
}

let snapshot = null;
const listeners = new Set();

function compute() {
  const stored = isPreview() ? readKey(STORE_KEYS.draft)?.content : readKey(STORE_KEYS.published)?.content;
  snapshot = toSite(normalizeContent(stored || {}));
}

export function getSiteContent() {
  if (!snapshot) compute();
  return snapshot;
}

function refresh() {
  compute();
  listeners.forEach((l) => l());
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (!e.key || e.key.startsWith(PREFIX)) refresh();
  });
}

const subscribe = (cb) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

/* Hook: devuelve { PROMOS, MENU_CATEGORIES, HOURS, FAQS, HERO_IMAGES, IDENTITY_IMAGES, FEATURED_COOKIES, layout, texts }. */
export const useSiteContent = () => useSyncExternalStore(subscribe, getSiteContent, getSiteContent);

export const HOURS_ORDER_DAYS = HOURS_ORDER;

/* Versión del menú según el idioma: si hay páginas / PDF en inglés se usan; si no, los de español. */
export function localizeDoc(doc, lang) {
  if (!doc) return doc;
  const en = lang === 'en';
  return {
    ...doc,
    pages: en && doc.pagesEn?.length ? doc.pagesEn : doc.pages,
    pdfUrl: en && doc.pdfUrlEn ? doc.pdfUrlEn : doc.pdfUrl,
    title: doc.title,
  };
}
