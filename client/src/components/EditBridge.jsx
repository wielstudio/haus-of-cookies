import { useEffect, useRef } from 'react';
import { useI18n } from '../i18n/I18nProvider';
import { getSiteContent } from '../content/siteContent';
import en from '../i18n/en';

/* Puente con el editor visual del panel (/admin). Solo se monta dentro del iframe de edición (?preview=local&edit=1).
   - Al hacer clic en un texto o una foto NO navega: le avisa al panel qué se tocó (postMessage, mismo origen).
   - El panel puede cambiar el idioma que se ve en el iframe o hacer scroll a una sección. */
const SECTION_BY_ID = { promos: 'promos', inicio: 'hero', identidad: 'identity', 'menu-resumen': 'menu', resenas: 'reviews', 'preguntas-frecuentes': 'faq', horarios: 'hours', ubicacion: 'location' };

const clean = (s) => (s || '').replace(/\s+/g, ' ').trim();

const EN_KEYS = Object.keys(en);

/* Texto que se ve ahora para cada clave (con las ediciones del panel) -> clave */
function keyFor(text, lang) {
  const { texts } = getSiteContent();
  for (const k of EN_KEYS) {
    const shown = lang === 'en' ? texts.en[k] ?? en[k] : texts.es[k] ?? k;
    if (shown === text) return k;
  }
  return null;
}

export default function EditBridge() {
  const { setLang, lang } = useI18n();
  const langRef = useRef(lang);
  langRef.current = lang;
  const editing = useRef(null);

  /* Edición en el lugar: el texto se vuelve editable; Enter o salir del campo guarda, Esc cancela. */
  function startEdit(el, key) {
    if (editing.current?.el === el) return;
    editing.current?.finish(true);
    const nodes = [...el.childNodes]; // se guardan para devolverlos a React intactos
    const before = clean(el.innerText);
    el.setAttribute('contenteditable', 'plaintext-only');
    el.setAttribute('spellcheck', 'false');
    el.focus();
    const sel = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(el);
    sel.removeAllRanges();
    sel.addRange(range);

    const finish = (commit) => {
      if (!editing.current || editing.current.el !== el) return;
      editing.current = null;
      const value = clean(el.innerText);
      el.removeAttribute('contenteditable');
      el.removeAttribute('spellcheck');
      el.replaceChildren(...nodes); // React vuelve a pintar el valor nuevo sobre sus propios nodos
      el.removeEventListener('keydown', onKey);
      el.removeEventListener('keyup', onKeyUp);
      el.removeEventListener('blur', onBlur);
      if (commit && value && value !== before) {
        window.parent.postMessage({ type: 'hoc-edit', key, lang: langRef.current, value }, window.location.origin);
      }
    };
    const onKey = (e) => {
      e.stopPropagation();
      if (e.key === 'Enter') {
        e.preventDefault();
        finish(true);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        finish(false);
      }
    };
    const onKeyUp = (e) => {
      e.stopPropagation();
      if (e.key === ' ') e.preventDefault(); // evita que la barra espaciadora "apriete" un botón
    };
    const onBlur = () => finish(true);
    el.addEventListener('keydown', onKey);
    el.addEventListener('keyup', onKeyUp);
    el.addEventListener('blur', onBlur);
    editing.current = { el, finish };
  }

  useEffect(() => {
    document.documentElement.classList.add('hoc-editing');

    const onClick = (e) => {
      const target = e.target instanceof Element ? e.target : null;
      if (!target || target.closest('.lang-toggle')) return;
      if (editing.current?.el.contains(target)) return; // clic dentro del texto que se está editando: mover el cursor
      e.preventDefault();
      e.stopPropagation();
      // textos candidatos: el elemento tocado y hasta 3 ancestros (el panel elige el que conoce)
      const texts = [];
      let el = target;
      for (let i = 0; i < 4 && el && el !== document.body; i += 1, el = el.parentElement) {
        const text = clean(el.innerText || el.textContent);
        if (text && !texts.includes(text) && text.length < 900) texts.push(text);
      }
      const direct = target.tagName === 'IMG' ? target : null;
      const near = direct || target.closest('.hero, .identity-media, .featured-slide-media, .menu-category-photo, .menu-row-thumb')?.querySelector('img.is-active, img');
      // texto editable en el lugar: el elemento tocado (o hasta 3 ancestros) cuyo texto es una frase conocida
      if (!direct) {
        let node = target;
        for (let i = 0; i < 4 && node && node !== document.body; i += 1, node = node.parentElement) {
          const key = keyFor(clean(node.innerText || node.textContent), langRef.current);
          if (key) {
            startEdit(node, key);
            break;
          }
        }
      }
      const block = target.closest('[data-section]')?.getAttribute('data-section') || SECTION_BY_ID[target.closest('section[id]')?.id] || null;
      window.parent.postMessage({ type: 'hoc-click', texts, img: direct ? direct.getAttribute('src') : null, imgNear: near ? near.getAttribute('src') : null, section: block, ui: target.closest('[data-ui]')?.getAttribute('data-ui') || null, link: target.closest('[data-link]')?.getAttribute('data-link') || null }, window.location.origin);
    };
    document.addEventListener('click', onClick, true);

    const onMessage = (e) => {
      if (e.origin !== window.location.origin) return;
      if (e.data?.type === 'hoc-lang') setLang(e.data.lang === 'en' ? 'en' : 'es');
      if (e.data?.type === 'hoc-scroll') document.querySelector(`[data-section="${e.data.section}"]`)?.firstElementChild?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    window.addEventListener('message', onMessage);
    window.parent.postMessage({ type: 'hoc-ready' }, window.location.origin);

    return () => {
      editing.current?.finish(false);
      document.documentElement.classList.remove('hoc-editing');
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('message', onMessage);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setLang]);

  return null;
}
