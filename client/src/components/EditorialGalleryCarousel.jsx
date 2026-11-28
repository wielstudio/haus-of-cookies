import { useCallback, useEffect, useRef, useState } from 'react';
import { EDITORIAL_GALLERY, LINKS } from '../data/hausData';

export default function EditorialGalleryCarousel() {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const dragState = useRef({ isDown: false, startX: 0, scrollLeft: 0 });

  const updateActive = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const slides = el.querySelectorAll('[data-gallery-slide]');
    let closest = 0;
    let minDiff = Infinity;
    slides.forEach((slide, idx) => {
      const diff = Math.abs(slide.offsetLeft - el.scrollLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closest = idx;
      }
    });
    setActiveIndex(closest);
  }, []);

  useEffect(() => {
    updateActive();
    window.addEventListener('resize', updateActive, { passive: true });
    return () => window.removeEventListener('resize', updateActive);
  }, [updateActive]);

  const scrollTo = (idx) => {
    const el = trackRef.current;
    if (!el) return;
    const slides = el.querySelectorAll('[data-gallery-slide]');
    const clamped = Math.max(0, Math.min(slides.length - 1, idx));
    const target = slides[clamped];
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
    dragState.current = { isDown: true, startX: e.clientX, scrollLeft: el.scrollLeft };
    el.classList.add('is-dragging');
  };

  const onPointerMove = (e) => {
    if (!dragState.current.isDown || !trackRef.current) return;
    const dx = e.clientX - dragState.current.startX;
    trackRef.current.scrollLeft = dragState.current.scrollLeft - dx;
  };

  const onPointerUp = () => {
    dragState.current.isDown = false;
    trackRef.current?.classList.remove('is-dragging');
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollTo(activeIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollTo(activeIndex - 1);
    }
  };

  return (
    <section
      className="editorial-carousel-section"
      aria-roledescription="carrusel"
      aria-label="Galería de cookies artesanales"
      onKeyDown={onKeyDown}
    >
      <div className="container">
        <div className="carousel-header reveal reveal-up">
          <div>
            <span className="eyebrow">@hausofcookies.ar</span>
            <h2 className="section-title">Recién salidas del horno</h2>
          </div>

          <div className="carousel-controls">
            <a
              href={LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary editorial-ig-btn"
            >
              Ver Instagram
            </a>
            <button
              type="button"
              className="carousel-btn"
              aria-label="Foto anterior"
              onClick={() => scrollTo(activeIndex - 1)}
              disabled={activeIndex === 0}
            >
              ←
            </button>
            <button
              type="button"
              className="carousel-btn"
              aria-label="Siguiente foto"
              onClick={() => scrollTo(activeIndex + 1)}
              disabled={activeIndex >= EDITORIAL_GALLERY.length - 1}
            >
              →
            </button>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        className="carousel-track editorial-track"
        tabIndex={0}
        role="region"
        aria-label="Deslizar galería de fotos"
        onScroll={updateActive}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        {EDITORIAL_GALLERY.map((item) => (
          <figure key={item.id} data-gallery-slide className={`editorial-slide is-${item.shape}`}>
            <img
              src={item.image}
              alt={item.alt}
              loading="lazy"
              draggable={false}
              style={{ objectPosition: item.objectPosition }}
            />
            <figcaption className="editorial-caption">{item.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
