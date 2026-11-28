import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { HEADER_RATING_SLIDES, REVIEW_SUMMARY } from '../data/reviewsData';
import { PlatformLogo, StarIcon } from './Icons';

const ROTATE_MS = 3200;

export default function HeaderRatingPill() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches || paused) return;

    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % HEADER_RATING_SLIDES.length);
    }, ROTATE_MS);

    return () => window.clearInterval(id);
  }, [paused]);

  const current = HEADER_RATING_SLIDES[index];

  return (
    <Link
      to="/#resenas"
      className="rating-pill"
      aria-label={`Calificación promedio ${REVIEW_SUMMARY.averageExact} estrellas en ${REVIEW_SUMMARY.totalCount} opiniones. Ver reseñas`}
      title={`Ver ${REVIEW_SUMMARY.totalCount} reseñas en Google Maps, Rappi y PedidosYa`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <span key={current.id} className="rating-pill-slide">
        <span className="rating-pill-icon" aria-hidden="true">
          <PlatformLogo platform={current.platform} size={15} />
        </span>
        <strong className="rating-pill-score">
          {current.rating}
          <StarIcon size={12} className="rating-pill-star" />
        </strong>
        <span className="rating-pill-text">
          {current.platform === 'total' ? current.label : `${current.label} · ${current.detail}`}
        </span>
      </span>
    </Link>
  );
}
