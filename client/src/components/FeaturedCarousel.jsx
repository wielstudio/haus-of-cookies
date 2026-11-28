import { useCallback, useEffect, useRef, useState } from 'react';
import { LINKS, PRODUCTS } from '../data/hausData';

const FEATURED_COOKIES = PRODUCTS.filter((p) => p.featured);

export default function FeaturedCarousel() {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const dragState = useRef({ isDown: false, startX: 0, scrollLeft: 0, moved: false });

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    const ratio = maxScroll > 0 ? el.scrollLeft / maxScroll : 0;
    setProgress(Math.min(1, Math.max(0, ratio)));

    const cards = el.querySelectorAll('[data-slide]');
    if (!cards.length) return;
    let closest = 0;
    let minDiff = Infinity;
    cards.forEach((card, idx) => {
      const diff = Math.abs(card.offsetLeft - el.scrollLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closest = idx;
      }
    });
    setActiveIndex(closest);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState]);

  const scrollToSlide = (index) => {
    const el = trackRef.current;
    if (!el) return;
    const cards = el.querySelectorAll('[data-slide]');
    const clamped = Math.max(0, Math.min(cards.length - 1, index));
    const target = cards[clamped];
    if (!target) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({
      left: target.offsetLeft,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  const onPointerDown = (e) => {
    if (e.pointerType === 'touch') return;
    const el = trackRef.current;
    if (!el) return;
    dragState.current = {
      isDown: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
    el.classList.add('is-dragging');
  };

  const onPointerMove = (e) => {
    if (!dragState.current.isDown || !trackRef.current) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 6) dragState.current.moved = true;
    trackRef.current.scrollLeft = dragState.current.scrollLeft - dx;
  };

  const onPointerUp = () => {
    dragState.current.isDown = false;
    trackRef.current?.classList.remove('is-dragging');
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollToSlide(activeIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollToSlide(activeIndex - 1);
    }
  };

  return (
    <section
      id="destacadas"
      className="carousel-section"
      aria-roledescription="carrusel"
      aria-label="Cookies destacadas"
      onKeyDown={onKeyDown}
    >
      <div className="container">
        <div className="carousel-header reveal reveal-up">
          <div>
            <span className="eyebrow">Favoritas del día</span>
            <h2 className="section-title">Cookies Destacadas</h2>
          </div>

          <div className="carousel-controls">
            <button
              type="button"
              className="carousel-btn"
              aria-label="Ver cookie anterior"
              onClick={() => scrollToSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
            >
              ←
            </button>
            <button
              type="button"
              className="carousel-btn"
              aria-label="Ver siguiente cookie"
              onClick={() => scrollToSlide(activeIndex + 1)}
              disabled={activeIndex >= FEATURED_COOKIES.length - 1}
            >
              →
            </button>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        className="carousel-track featured-track"
        tabIndex={0}
        role="region"
        aria-label="Deslizar cookies destacadas"
        onScroll={updateScrollState}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        {FEATURED_COOKIES.map((cookie) => (
          <article
            key={cookie.id}
            data-slide
            data-tone={cookie.tone}
            className="featured-slide"
          >
            <a
              href={LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={`featured-slide-media is-${cookie.aspect}`}
              onClick={(e) => {
                if (dragState.current.moved) e.preventDefault();
              }}
              aria-label={`Pedir ${cookie.name} por WhatsApp`}
            >
              <img
                src={cookie.image}
                alt={cookie.name}
                loading="lazy"
                draggable={false}
                style={{ objectPosition: cookie.objectPosition }}
              />
            </a>

            <div className="featured-slide-body">
              <div className="cookie-meta-row">
                <span className="cookie-cat">{cookie.category}</span>
                {cookie.weight && <span className="cookie-weight-pill">{cookie.weight}</span>}
              </div>

              <h3 className="cookie-title">{cookie.name}</h3>
              {cookie.description && <p className="cookie-desc">{cookie.description}</p>}

              <div className="cookie-actions">
                <a
                  href={LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cookie-cta"
                >
                  Pedí tus Cookies →
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="container">
        <div className="carousel-footer">
          <div className="carousel-progress" aria-hidden="true">
            <span
              className="carousel-progress-fill"
              style={{ width: `${Math.max(18, progress * 100)}%` }}
            />
          </div>

          <div className="carousel-dots" role="tablist" aria-label="Seleccionar cookie destacada">
            {FEATURED_COOKIES.map((cookie, idx) => (
              <button
                key={cookie.id}
                type="button"
                role="tab"
                aria-selected={activeIndex === idx}
                aria-label={`Ir a ${cookie.name}`}
                className={`carousel-dot ${activeIndex === idx ? 'is-active' : ''}`}
                onClick={() => scrollToSlide(idx)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
