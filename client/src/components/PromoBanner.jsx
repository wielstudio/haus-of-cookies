import { useEffect, useState } from 'react';
import { useSiteContent } from '../content/siteContent';
import PromoModal from './PromoModal';
import XmasIcon from './XmasIcon';
import { useT } from '../i18n/I18nProvider';

const ROTATE_MS = 3000;

/* Decoración navideña del banner: solo el arbolito (izquierda) y la galleta de jengibre (derecha). */
const LEFT = ['tree'];
const RIGHT = ['gingerbread'];

/* Banner navideño debajo del nav. No es sticky. Rota las promos cada 3 s; al hacer clic en el texto
   se abre un pop-up con el detalle de la promo que se está mostrando. */
export default function PromoBanner() {
  const t = useT();
  const { PROMOS } = useSiteContent();
  const [open, setOpen] = useState(() => sessionStorage.getItem('hoc-banner-closed') !== '1');
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [detail, setDetail] = useState(null); // promo abierta en el pop-up

  useEffect(() => {
    if (!open || paused || detail || PROMOS.length < 2) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % PROMOS.length), ROTATE_MS);
    return () => clearInterval(id);
  }, [open, paused, detail]);

  const promo = PROMOS[index % Math.max(PROMOS.length, 1)];
  if (!open || !promo) return null;

  const close = () => {
    sessionStorage.setItem('hoc-banner-closed', '1');
    setOpen(false);
  };


  return (
    <>
      <div
        className="promo-banner"
        role="region"
        aria-label={t("Promoción navideña")}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="promo-deco promo-deco-left">
          {LEFT.map((n) => (
            <XmasIcon key={n} name={n} size={34} />
          ))}
        </div>
        <button
          type="button"
          className="promo-text"
          key={promo.id}
          aria-haspopup="dialog"
          aria-live="polite"
          title={t("Ver detalle de la promo")}
          onClick={() => setDetail(promo)}
        >
          {t(promo.banner)}
          <span className="promo-more" aria-hidden="true">
            {t("Ver más ›")}
          </span>
        </button>
        <div className="promo-deco promo-deco-right">
          {RIGHT.map((n) => (
            <XmasIcon key={n} name={n} size={34} />
          ))}
        </div>
        <button type="button" className="promo-close" aria-label={t("Cerrar promoción")} onClick={close}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>
      </div>

      {detail && <PromoModal promo={detail} onClose={() => setDetail(null)} />}
    </>
  );
}
