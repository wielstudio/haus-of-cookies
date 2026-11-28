import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { HEADER_RATING_SLIDES, REVIEW_SUMMARY } from '../data/reviewsData';
import { StarIcon } from './Icons';
import { useT } from '../i18n/I18nProvider';

const ROTATE_MS = 3200;

/* Logos monocromos (máscara): toman el color del texto, marrón oscuro */
const LOGO_SRC = {
  google: '/icons/google-g.svg',
  rappi: '/icons/rappi-mark.svg',
  pedidosya: '/icons/pedidosya.svg',
};

/* Franja de calificaciones: una plataforma por vez, cambia sola. */
export default function RatingsStrip() {
  const t = useT();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % HEADER_RATING_SLIDES.length), ROTATE_MS);
    return () => clearInterval(id);
  }, [paused]);

  const tr = (s) => {
    const m = s.match(/^(\d+) opiniones$/);
    return m ? t('{n} opiniones', { n: m[1] }) : t(s);
  };
  const slide = HEADER_RATING_SLIDES[index];
  const src = LOGO_SRC[slide.platform];

  return (
    <Link
      to="/#resenas"
      className="ratings-strip"
      aria-label={t('Calificación promedio {avg} en {count} opiniones. Ver reseñas', { avg: REVIEW_SUMMARY.averageExact, count: REVIEW_SUMMARY.totalCount })}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <span key={slide.id} className="ratings-slide">
        <span className="ratings-logo" aria-hidden="true">
          {src ? (
            <span className="mono-icon" style={{ '--mono-src': `url(${src})`, width: 26, height: 26 }} />
          ) : (
            <StarIcon size={24} />
          )}
        </span>
        <span className="ratings-text">
          <strong>
            {slide.platform === 'total' ? t('Calificaciones') : tr(slide.label)}
            <span className="ratings-score">
              {slide.rating}
              <StarIcon size={13} />
            </span>
          </strong>
          <small>{tr(slide.platform === 'total' ? slide.label : slide.detail)}</small>
        </span>
      </span>
    </Link>
  );
}
