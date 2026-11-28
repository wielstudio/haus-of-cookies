import { useEffect, useRef, useState } from 'react';
import { LINKS } from '../data/hausData';
import { CookieIcon, SnowflakeIcon } from './Icons';

const DELAY_MS = 3000;

/* Pop-up de promo navideña: aparece a los 3 s (una vez por sesión). Contenido MOCK. */
export default function PromoPopup() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef(null);

  useEffect(() => {
    if (sessionStorage.getItem('hoc-popup-seen') === '1') return;
    const t = setTimeout(() => setOpen(true), DELAY_MS);
    return () => clearTimeout(t);
  }, []);

  function close() {
    sessionStorage.setItem('hoc-popup-seen', '1');
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && close();
    document.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  if (!open) return null;

  return (
    <div className="popup-overlay" onClick={close}>
      <div
        className="popup-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="popup-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={closeRef} type="button" className="popup-close" aria-label="Cerrar" onClick={close}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>
        <SnowflakeIcon size={34} className="popup-flake popup-flake-1" />
        <SnowflakeIcon size={22} className="popup-flake popup-flake-2" />
        <SnowflakeIcon size={26} className="popup-flake popup-flake-3" />

        <span className="popup-eyebrow">Promo navideña</span>
        <h2 id="popup-title" className="popup-title">
          Navidad en Haus of Cookies <CookieIcon className="inline-icon" />
        </h2>
        <p className="popup-text">
          Armá tu box de 6 cookies y llevate <strong>15% OFF</strong>. Pedidos para el 24 y el 31
          hasta agotar stock.
        </p>
        <div className="popup-actions">
          <a
            href={LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            onClick={close}
          >
            Pedir mi box
          </a>
          <button type="button" className="popup-later" onClick={close}>
            Ahora no
          </button>
        </div>
      </div>
    </div>
  );
}
