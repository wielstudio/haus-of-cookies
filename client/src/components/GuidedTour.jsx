import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useI18n } from '../i18n/I18nProvider';
import CookieMascot from './CookieMascot';

/* Recorrido guiado: la galleta del chat sale volando y le muestra al visitante, con subtítulos, cómo pedir:
   Menú -> agregar con "+" -> cambiar cantidades -> carrito (lista para WhatsApp) -> vaciar -> promos -> ubicación -> inicio.
   Todo se hace "de verdad" sobre la página (clics programáticos), pero el pedido real nunca se envía.
   El carrito del visitante se guarda al empezar y se restaura al terminar (o al salir). */

/* Duración aproximada en segundos (para el texto del botón: "Recorrido (1 min)"). */
export const TOUR_SECONDS = 80;
export const tourMinutes = () => Math.max(1, Math.round(TOUR_SECONDS / 60));

const TourContext = createContext({ start: () => {}, running: false });
export const useTour = () => useContext(TourContext);

class Cancelled extends Error {}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const isVisible = (el) => Boolean(el && el.offsetParent !== null && el.getBoundingClientRect().width > 0);

export function TourProvider({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { items, clearCart, replaceItems, closeCart } = useCart();
  const { t } = useI18n();

  const [running, setRunning] = useState(false);
  const [ui, setUi] = useState({ x: -200, y: -200, scale: 0.4, caption: '', ring: null, press: 0, step: 0, flying: false });

  const itemsRef = useRef(items);
  itemsRef.current = items;
  const pathRef = useRef(location.pathname);
  pathRef.current = location.pathname;
  const tRef = useRef(t);
  tRef.current = t;
  const runRef = useRef(null);

  const stop = useCallback(() => {
    if (runRef.current) runRef.current.cancelled = true;
  }, []);

  const start = useCallback(
    (fromRect) => {
      if (runRef.current && !runRef.current.cancelled) return;
      const run = { cancelled: false };
      runRef.current = run;
      const snapshot = itemsRef.current;
      setRunning(true);

      const check = () => {
        if (run.cancelled) throw new Cancelled();
      };
      const wait = async (ms) => {
        const end = Date.now() + ms;
        while (Date.now() < end) {
          check();
          await sleep(Math.min(80, end - Date.now()));
        }
        check();
      };
      const patch = (p) => setUi((u) => ({ ...u, ...p }));
      const waitFor = async (selector, ms = 7000) => {
        const end = Date.now() + ms;
        while (Date.now() < end) {
          check();
          const el = document.querySelector(selector);
          if (el) return el;
          await sleep(100);
        }
        return null;
      };
      const say = async (text, hold) => {
        const s = tRef.current(text);
        patch({ caption: s });
        await wait(hold ?? Math.min(6500, Math.max(2600, s.length * 62)));
      };
      const fly = async (el, opts = {}) => {
        if (!el) return;
        const { dx = -46, dy = -58, block = 'center' } = opts;
        const r0 = el.getBoundingClientRect();
        if (r0.top < 80 || r0.bottom > window.innerHeight - 140) {
          el.scrollIntoView({ behavior: 'smooth', block });
          await wait(750);
        }
        const r = el.getBoundingClientRect();
        patch({
          x: Math.min(window.innerWidth - 60, Math.max(60, r.left + r.width / 2 + dx)),
          y: Math.min(window.innerHeight - 180, Math.max(70, r.top + dy)),
          scale: 1,
          flying: true,
          ring: { top: r.top - 6, left: r.left - 6, width: r.width + 12, height: r.height + 12 },
        });
        await wait(1150);
      };
      const press = async (el) => {
        if (!el) return;
        patch({ press: Date.now() });
        await wait(420);
        el.click();
        await wait(380);
      };
      const clearRing = () => patch({ ring: null });
      let step = 0;
      const next = () => patch({ step: (step += 1) });

      const go = async () => {
        // -- preparación: sin pop-ups, en el inicio, con el carrito vacío (el del visitante se restaura al final) --
        sessionStorage.setItem('hoc-popup-seen', '1');
        document.querySelector('.popup-overlay .popup-later')?.click();
        document.querySelector('.popup-overlay .popup-close')?.click();
        clearCart();
        closeCart();
        if (pathRef.current !== '/') {
          navigate('/');
          await wait(900);
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
        await wait(500);

        // la galleta despega desde la burbuja del chat
        const fx = fromRect ? fromRect.left + fromRect.width / 2 : window.innerWidth - 90;
        const fy = fromRect ? fromRect.top + fromRect.height / 2 : window.innerHeight - 90;
        patch({ x: fx, y: fy, scale: 0.55, flying: false, caption: '', ring: null });
        await wait(250);
        patch({ flying: true, x: window.innerWidth * 0.55, y: window.innerHeight * 0.45, scale: 1.25 });
        next();
        await say('¡Hola! Soy Haus Bot. Te muestro cómo pedir, paso a paso.');

        // -- 1. Menú --
        const menuLink = document.querySelector('.header-nav [data-ui="nav.menu"]');
        if (isVisible(menuLink)) {
          next();
          await say('Primero, entrá al Menú.', 1600);
          await fly(menuLink, { dx: 0, dy: 54 });
          await press(menuLink);
        } else {
          navigate('/menu');
        }
        clearRing();
        await waitFor('.menu-category-block');
        await wait(900);

        // -- 2. Las galletas --
        next();
        const firstCat = document.querySelector('.menu-category-block');
        await fly(firstCat?.querySelector('.menu-category-title') || firstCat, { dx: 120, dy: -10 });
        await say('Acá están todas nuestras galletas, con foto, descripción y precio.');

        // -- 3. Agregar con + --
        next();
        const rows = [...document.querySelectorAll('.menu-row')];
        const addOf = (row) => row?.querySelector('.menu-add-btn');
        await say('Para agregar una, tocá el botón +.', 1500);
        await fly(addOf(rows[0]), { dx: -40, dy: -56 });
        await press(addOf(rows[0]));
        await say('Podés sumar todas las que quieras.', 1500);
        await fly(addOf(rows[2]), { dx: -40, dy: -56 });
        await press(addOf(rows[2]));
        await fly(addOf(rows[4]), { dx: -40, dy: -56 });
        await press(addOf(rows[4]));

        // -- 4. Cantidades --
        next();
        const stepperBtns = rows[0]?.querySelectorAll('.cart-stepper-btn');
        await say('Con + y − cambiás las cantidades.', 1700);
        if (stepperBtns?.length === 2) {
          await fly(stepperBtns[1], { dx: -30, dy: -56 });
          await press(rows[0].querySelectorAll('.cart-stepper-btn')[1]);
          await press(rows[0].querySelectorAll('.cart-stepper-btn')[1]);
          await fly(rows[0].querySelectorAll('.cart-stepper-btn')[0], { dx: -30, dy: -56 });
          await press(rows[0].querySelectorAll('.cart-stepper-btn')[0]);
        }
        await wait(500);

        // -- 5. Carrito y WhatsApp --
        next();
        const cartBtn = document.querySelector('.cart-trigger');
        await say('Mientras tanto, tu carrito se va llenando.', 1800);
        await fly(cartBtn, { dx: -10, dy: 60 });
        await press(cartBtn);
        clearRing();
        await waitFor('.cart-drawer');
        await wait(700);
        await say('Acá ves tu pedido y el total.', 1900);
        const submit = document.querySelector('.cart-submit-btn');
        await fly(submit, { dx: -90, dy: -70, block: 'end' });
        await say('Con un toque se arma la lista y nos la mandás por WhatsApp.', 4600);

        // -- 6. Vaciar --
        next();
        const clearBtn = document.querySelector('.cart-clear-btn');
        await say('¿Querés empezar de nuevo? Tocá Vaciar.', 1700);
        await fly(clearBtn, { dx: -50, dy: 40 });
        await press(clearBtn);
        clearRing();
        await waitFor('.cart-confirm');
        await say('Te pide confirmar antes de vaciarlo.', 2200);
        const yes = document.querySelector('.cart-confirm .btn-primary');
        await fly(yes, { dx: 50, dy: -56 });
        await press(yes);
        clearRing();
        await wait(500);
        await say('¡Carrito vacío! Ahora probalo vos.', 2300);
        const closeBtn = document.querySelector('.cart-close-btn');
        await fly(closeBtn, { dx: -40, dy: 50 });
        await press(closeBtn);
        closeCart();
        clearRing();
        await wait(600);

        // -- 7. Promos --
        next();
        navigate('/');
        await waitFor('#promos');
        await wait(500);
        const promos = document.getElementById('promos');
        promos?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        await wait(1000);
        await fly(promos?.querySelector('.section-title'), { dx: 280, dy: 10 });
        await say('Ahora mirá las promos vigentes.', 2300);
        const arrow = promos?.querySelector('.carousel-controls .carousel-btn:last-child');
        if (arrow) {
          await fly(arrow, { dx: -30, dy: -52 });
          await press(arrow);
          await wait(1100);
          await press(arrow);
        }
        clearRing();

        // -- 8. Ubicación --
        next();
        const locLink = document.querySelector('.header-nav [data-ui="nav.location"]');
        if (isVisible(locLink)) {
          await fly(locLink, { dx: 0, dy: 54 });
          await press(locLink);
        } else {
          navigate('/#ubicacion');
        }
        clearRing();
        const loc = await waitFor('#ubicacion');
        loc?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        await wait(1500);
        await fly(document.querySelector('.location-address') || loc, { dx: 200, dy: -30 });
        await say('Y acá nos encontrás: Sánchez de Bustamante 511, Almagro.', 5200);
        clearRing();

        // -- 9. Vuelta al inicio --
        next();
        navigate('/');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        await wait(900);
        patch({ x: window.innerWidth * 0.5, y: window.innerHeight * 0.45, scale: 1.25, flying: true });
        await say('¡Eso es todo! Volvemos al inicio. Cuando quieras, hacé tu pedido.', 4600);
        const fab = document.querySelector('.fab-chat');
        if (fab) {
          const r = fab.getBoundingClientRect();
          patch({ caption: '', x: r.left + r.width / 2, y: r.top + r.height / 2, scale: 0.4 });
          await wait(1100);
        }
      };

      go()
        .catch((e) => {
          if (!(e instanceof Cancelled)) console.error('[recorrido]', e);
        })
        .finally(() => {
          // se devuelve el carrito original del visitante y se limpia todo
          document.querySelector('.cart-confirm-overlay')?.click();
          closeCart();
          replaceItems(snapshot);
          setUi((u) => ({ ...u, caption: '', ring: null, flying: false }));
          setRunning(false);
          runRef.current = null;
        });
    },
    [navigate, clearCart, closeCart, replaceItems]
  );

  // Esc sale del recorrido; mientras corre se bloquea el scroll manual
  useEffect(() => {
    if (!running) return undefined;
    const onKey = (e) => e.key === 'Escape' && stop();
    const block = (e) => e.preventDefault();
    window.addEventListener('keydown', onKey);
    window.addEventListener('wheel', block, { passive: false });
    window.addEventListener('touchmove', block, { passive: false });
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('wheel', block);
      window.removeEventListener('touchmove', block);
    };
  }, [running, stop]);

  const value = useMemo(() => ({ start, running }), [start, running]);

  return (
    <TourContext.Provider value={value}>
      {children}
      {running &&
        createPortal(
          <div className="tour-layer" role="dialog" aria-label={t('Recorrido guiado')}>
            <div className="tour-block" />
            {ui.ring && <div key={ui.press} className={`tour-ring ${ui.press ? 'is-press' : ''}`} style={ui.ring} />}
            <div className={`tour-cookie ${ui.flying ? 'is-flying' : ''}`} style={{ transform: `translate(${ui.x - 48}px, ${ui.y - 48}px) scale(${ui.scale})` }} aria-hidden="true">
              <svg className="tour-wing tour-wing-l" viewBox="0 0 40 40" width="46" height="46">
                <path d="M38 22C28 6 8 8 2 14c6 0 8 4 6 8 5-2 8 0 8 4 4-1 8 1 7 6 6-2 12-4 15-10z" fill="#fff" stroke="#e7b6c3" strokeWidth="2" strokeLinejoin="round" />
              </svg>
              <svg className="tour-wing tour-wing-r" viewBox="0 0 40 40" width="46" height="46">
                <path d="M38 22C28 6 8 8 2 14c6 0 8 4 6 8 5-2 8 0 8 4 4-1 8 1 7 6 6-2 12-4 15-10z" fill="#fff" stroke="#e7b6c3" strokeWidth="2" strokeLinejoin="round" />
              </svg>
              <CookieMascot size={96} className="tour-mascot" />
            </div>
            <div className="tour-caption" role="status" aria-live="polite">
              {ui.caption && <p key={ui.caption}>{ui.caption}</p>}
              <div className="tour-progress" aria-hidden="true">
                {Array.from({ length: 10 }, (_, i) => (
                  <span key={i} className={i < ui.step ? 'is-done' : ''} />
                ))}
              </div>
            </div>
            <button type="button" className="tour-exit" onClick={stop}>
              {t('Salir del recorrido')} ✕
            </button>
          </div>,
          document.body
        )}
    </TourContext.Provider>
  );
}
