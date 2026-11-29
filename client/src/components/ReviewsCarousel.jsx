import { useCallback, useEffect, useRef, useState } from 'react';
import { REVIEW_PLATFORMS, REVIEW_SUMMARY, REVIEWS } from '../data/reviewsData';
import { PlatformLogo, StarIcon } from './Icons';
import { useT } from '../i18n/I18nProvider';
import CarouselArrow from './CarouselArrow';
import { getExternalLinkProps } from '../utils/appDeepLink';

const LOOP_REVIEWS = [...REVIEWS, ...REVIEWS];

function getInitials(name) {
  const parts = String(name || '').trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] || ''}${parts[1][0] || ''}`.toUpperCase();
}

/* Cada cuánto cambia sola la reseña, en milisegundos. 0 = no se mueve sola. */
const REVIEWS_INTERVAL_MS = 20000;

export default function ReviewsCarousel() {
  const t = useT();
  const viewportRef = useRef(null);
  const trackRef = useRef(null);

  const offsetRef = useRef(0);
  const halfWidthRef = useRef(0);
  const stepWidthRef = useRef(360);
  const rafRef = useRef(null);
  const lastTsRef = useRef(0);
  const pausedRef = useRef(false);
  const dragRef = useRef({ active: false, startX: 0, startOffset: 0, moved: false });

  const [isDragging, setIsDragging] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const applyTransform = useCallback((x) => {
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${x}px, 0, 0)`;
    }
  }, []);

  const wrapOffset = useCallback((x) => {
    const half = halfWidthRef.current;
    if (half <= 0) return x;
    let wrapped = x % half;
    if (wrapped > 0) wrapped -= half;
    return wrapped;
  }, []);

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const slides = track.querySelectorAll('[data-review-slide]');
    if (!slides.length) return;

    const secondSetStart = slides[REVIEWS.length];
    halfWidthRef.current = secondSetStart ? secondSetStart.offsetLeft : track.scrollWidth / 2;

    if (slides[1]) {
      stepWidthRef.current = slides[1].offsetLeft - slides[0].offsetLeft;
    }

    offsetRef.current = wrapOffset(offsetRef.current);
    applyTransform(offsetRef.current);
  }, [applyTransform, wrapOffset]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onMq = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', onMq);

    measure();
    const ro = new ResizeObserver(measure);
    if (viewportRef.current) ro.observe(viewportRef.current);
    window.addEventListener('resize', measure, { passive: true });

    return () => {
      mq.removeEventListener?.('change', onMq);
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [measure]);

  /* Mueve el carrusel una reseña. Al pasar el final de la primera copia se reubica sin transición
     (la segunda copia es idéntica), así el bucle no se nota. */
  const slide = useCallback(
    (direction) => {
      const track = trackRef.current;
      if (!track) return;
      const raw = offsetRef.current - direction * stepWidthRef.current;

      if (!reducedMotion) {
        track.style.transition = 'transform 650ms cubic-bezier(0.22, 1, 0.36, 1)';
      }
      offsetRef.current = raw;
      applyTransform(raw);

      window.setTimeout(
        () => {
          if (!trackRef.current) return;
          trackRef.current.style.transition = 'none';
          offsetRef.current = wrapOffset(offsetRef.current);
          applyTransform(offsetRef.current);
        },
        reducedMotion ? 0 : 680
      );
    },
    [applyTransform, reducedMotion, wrapOffset]
  );

  /* Cambia sola de reseña cada REVIEWS_INTERVAL_MS (0 = quieta). En pausa con el mouse encima o al arrastrar. */
  useEffect(() => {
    if (!REVIEWS_INTERVAL_MS) return undefined;
    const id = window.setInterval(() => {
      if (pausedRef.current || dragRef.current.active || document.hidden) return;
      slide(1);
    }, REVIEWS_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [slide]);

  const nudgeBy = (direction) => {
    pausedRef.current = true;
    slide(direction);
  };

  const onPointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if (trackRef.current) trackRef.current.style.transition = 'none';
    pausedRef.current = true;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startOffset: offsetRef.current,
      moved: false,
    };
    setIsDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 6) dragRef.current.moved = true;
    offsetRef.current = wrapOffset(dragRef.current.startOffset + dx);
    applyTransform(offsetRef.current);
  };

  const onPointerUp = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setIsDragging(false);
    pausedRef.current = false;
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      nudgeBy(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      nudgeBy(-1);
    }
  };

  return (
    <section
      id="resenas"
      className="reviews-section"
      aria-roledescription="carrusel"
      aria-label={t("Reseñas de clientes")}
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
      onFocusCapture={() => {
        pausedRef.current = true;
      }}
      onBlurCapture={() => {
        pausedRef.current = false;
      }}
      onKeyDown={onKeyDown}
    >
      <div className="container">
        <div className="reviews-header reveal reveal-up">
          <div>
            <h2 className="section-title">{t("Lo que dicen los que las probaron")}</h2>
          </div>

          <div className="carousel-controls">
            <button
              type="button"
              className="carousel-btn carousel-btn--svg"
              aria-label={t("Ver reseña anterior")}
              onClick={() => nudgeBy(-1)}
            >
              <CarouselArrow dir="prev" />
            </button>
            <button
              type="button"
              className="carousel-btn carousel-btn--svg"
              aria-label={t("Ver reseña siguiente")}
              onClick={() => nudgeBy(1)}
            >
              <CarouselArrow dir="next" />
            </button>
          </div>
        </div>

        <div className="reviews-summary-bar reveal reveal-up">
          <div className="reviews-total-card">
            <span className="reviews-total-score">{REVIEW_SUMMARY.averageExact}</span>
            <div className="reviews-total-meta">
              <div className="reviews-stars" aria-label={t('{a} de 5 estrellas', { a: REVIEW_SUMMARY.averageExact })}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <StarIcon key={n} size={14} filled />
                ))}
              </div>
              <span className="reviews-total-count">
                <strong>{t('{n} opiniones', { n: REVIEW_SUMMARY.totalCount })}</strong> {t('acumuladas')}
              </span>
            </div>
          </div>

          <div className="reviews-platforms-list">
            {Object.values(REVIEW_PLATFORMS).map((plat) => (
              <a
                key={plat.id}
                {...getExternalLinkProps(plat.url)}
                className="reviews-platform-chip"
                aria-label={t('{name}: {rating} estrellas en {count} opiniones', { name: plat.name, rating: plat.rating, count: plat.count })}
              >
                <PlatformLogo platform={plat.id} size={18} />
                <span className="reviews-platform-name">{plat.name}</span>
                <strong className="reviews-platform-rating">
                  {plat.rating.toFixed(1)}
                  <StarIcon size={12} className="reviews-inline-star" />
                </strong>
                <span className="reviews-platform-count">({plat.count})</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div
        ref={viewportRef}
        className={`slider-viewport reviews-viewport ${isDragging ? 'is-dragging' : ''}`}
        tabIndex={0}
        role="region"
        aria-label={t("Carrusel de reseñas de clientes")}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div ref={trackRef} className="slider-track reviews-track">
          {LOOP_REVIEWS.map((review, idx) => {
            const isClone = idx >= REVIEWS.length;
            const plat = REVIEW_PLATFORMS[review.platform];
            return (
              <article
                key={`${review.id}-${idx}`}
                data-review-slide
                aria-hidden={isClone ? 'true' : undefined}
                className="review-card"
              >
                <div className="review-card-top">
                  <div
                    className="reviews-stars"
                    aria-label={t('{a} de 5 estrellas', { a: review.stars })}
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <StarIcon key={n} size={15} filled={n <= review.stars} />
                    ))}
                  </div>

                  <span className={`review-source-badge is-${review.platform}`}>
                    <PlatformLogo platform={review.platform} size={15} />
                    <span>{plat.name}</span>
                  </span>
                </div>

                <p className="review-card-text">“{review.text}”</p>

                <div className="review-card-footer">
                  <span className="review-avatar" aria-hidden="true">
                    {getInitials(review.author)}
                  </span>
                  <div className="review-author-meta">
                    <strong className="review-author-name">{review.author}</strong>
                    <span className="review-date">{t(review.date)}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
