// Backend MOCK del panel (modo trial): no hay servidor ni base de datos.
// Todo se guarda en localStorage de este navegador, con borrador / publicado / historial de versiones.
// El sitio lee lo publicado (y el editor visual el borrador) desde content/siteContent.js.
import { PREFIX, STORE_KEYS as KEYS, defaultContent, makeId, normalizeContent } from '../content/siteContent';

export { defaultContent, makeId };

export const DEMO_USER = 'admin';
export const DEMO_PASSWORD = 'haus-demo';
export const MAX_VERSIONS = 20;
export const MAX_MEDIA = 40;

const read = (key, fallback) => {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};
const write = (key, value) => {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    const err = new Error('No hay más espacio en el navegador. Borrá imágenes o reseteá la demo.');
    err.code = 'quota';
    throw err;
  }
};

const stats = (c) => ({
  promos: c.promos.length,
  products: c.categories.reduce((n, cat) => n + cat.items.length, 0),
  faqs: c.faqs.length,
});

/* ---------- Sesión ---------- */
export function getSession() {
  const s = read(KEYS.session, null);
  if (!s || s.expires < Date.now()) return null;
  return s;
}
export function login(user, password) {
  if (user.trim() === DEMO_USER && password === DEMO_PASSWORD) {
    const s = { user: DEMO_USER, expires: Date.now() + 8 * 3600 * 1000 };
    write(KEYS.session, s);
    return s;
  }
  return null;
}
export const logout = () => localStorage.removeItem(PREFIX + KEYS.session);

/* ---------- Borrador / publicado ---------- */
export function getDraft() {
  const draft = read(KEYS.draft, null);
  const published = read(KEYS.published, null);
  if (!draft) {
    const content = defaultContent();
    write(KEYS.draft, { content, version: 1, updatedAt: new Date().toISOString() });
    write(KEYS.published, { content, version: 1, publishedAt: new Date().toISOString(), publishedBy: 'sistema' });
    return getDraft();
  }
  return {
    content: normalizeContent(draft.content),
    version: draft.version,
    updatedAt: draft.updatedAt,
    published,
    unpublished: JSON.stringify(draft.content) !== JSON.stringify(published?.content),
  };
}
export function saveDraft(content) {
  const current = read(KEYS.draft, { version: 1 });
  const next = { content, version: current.version + 1, updatedAt: new Date().toISOString() };
  write(KEYS.draft, next);
  return next;
}
export function publish(user) {
  const draft = read(KEYS.draft);
  const published = { content: draft.content, version: draft.version, publishedAt: new Date().toISOString(), publishedBy: user };
  write(KEYS.published, published);
  const history = [{ id: makeId('v'), ...published, summary: stats(draft.content) }, ...read(KEYS.history, [])].slice(0, MAX_VERSIONS);
  write(KEYS.history, history);
  return published;
}
export const getVersions = () => read(KEYS.history, []);
export function restoreVersion(id) {
  const v = read(KEYS.history, []).find((x) => x.id === id);
  if (!v) return null;
  return saveDraft(v.content);
}

/* ---------- Medios (imágenes reducidas, guardadas como data URL) ---------- */
export const getMedia = () => read(KEYS.media, []);
export function addMedia(item) {
  const list = getMedia();
  if (list.length >= MAX_MEDIA) {
    const err = new Error(`Máximo ${MAX_MEDIA} imágenes en la demo.`);
    err.code = 'limit';
    throw err;
  }
  write(KEYS.media, [item, ...list]);
}
export const renameMedia = (id, name) => write(KEYS.media, getMedia().map((m) => (m.id === id ? { ...m, name } : m)));
export const deleteMedia = (id) => write(KEYS.media, getMedia().filter((m) => m.id !== id));

/* Reduce la imagen a 900 px y la pasa a JPEG para que entre en localStorage. */
export function fileToDataUrl(file, maxWidth = 900) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const scale = Math.min(1, maxWidth / img.width);
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve({ dataUrl: canvas.toDataURL('image/jpeg', 0.8), width: canvas.width, height: canvas.height });
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('No se pudo leer la imagen.'));
    };
    img.src = url;
  });
}

/* ---------- Reset ---------- */
export function clearLocalData() {
  Object.values(KEYS).forEach((k) => localStorage.removeItem(PREFIX + k));
}
