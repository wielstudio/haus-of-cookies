import { useEffect, useState } from 'react';
import { PROMO_BANNER } from '../data/hausData';
import XmasIcon from './XmasIcon';

const ROTATE_MS = 3000;

/* Decoración navideña (prueba: todos los íconos; después elegimos cuáles quedan). */
const LEFT = ['tree', 'star', 'snowflake-a', 'candy-cane', 'ornament', 'gift', 'santa-hat'];
const RIGHT = ['stocking', 'bell', 'gingerbread', 'holly', 'snowflake-b', 'sparkle', 'snowflake-c'];

/* Banner navideño debajo del nav. No es sticky: se va con el scroll. Rota las promos cada 3 s. */
export default function PromoBanner() {
  const [open, setOpen] = useState(() => sessionStorage.getItem('hoc-banner-closed') !== '1');
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!open || paused || PROMO_BANNER.length < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % PROMO_BANNER.length), ROTATE_MS);
    return () => clearInterval(id);
  }, [open, paused]);

  if (!open) return null;

  const close = () => {
    sessionStorage.setItem('hoc-banner-closed', '1');
    setOpen(false);
  };

  return (
    <div
      className="promo-banner"
      role="region"
      aria-label="Promoción navideña"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="promo-deco promo-deco-left">
        {LEFT.map((n) => (
          <XmasIcon key={n} name={n} size={34} />
        ))}
      </div>
      <p className="promo-text" key={index} aria-live="polite">
        {PROMO_BANNER[index]}
      </p>
      <div className="promo-deco promo-deco-right">
        {RIGHT.map((n) => (
          <XmasIcon key={n} name={n} size={34} />
        ))}
      </div>
      <button type="button" className="promo-close" aria-label="Cerrar promoción" onClick={close}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
          <path d="M5 5l14 14M19 5L5 19" />
        </svg>
      </button>
    </div>
  );
}
