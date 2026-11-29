import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSiteContent } from '../content/siteContent';
import CartStepper from './CartStepper';
import CarouselArrow from './CarouselArrow';
import { useT } from '../i18n/I18nProvider';


/* Tiempo que tarda el carrusel en dar una vuelta completa (antes 28 s): más alto = más lento. */
const LOOP_DURATION_MS = 60000;

export default function FeaturedCarousel() {
  const t = useT();
  const { FEATURED_COOKIES, MENU_CATEGORIES } = useSiteContent();
  const LOOP_ITEMS = useMemo(() => [...FEATURED_COOKIES, ...FEATURED_COOKIES], [FEATURED_COOKIES]);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);

  const offsetRef = useRef(0);
  const halfWidthRef = useRef(0);
  const stepWidthRef = useRef(360);
  const rafRef = useRef(null);
  const lastTsRef = useRef(0);
  const pausedRef = useRef(false);
  const hoverRef = useRef(false); // el mouse (o el foco) está sobre el carrusel: se frena mientras tanto
  const dragRef = useRef({ active: false, startX: 0, startOffset: 0, moved: false });
  const pointerIdRef = useRef(0);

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
    const slides = track.querySelectorAll('[data-slide]');
    if (!slides.length) return;

    const firstHalfCount = FEATURED_COOKIES.length;
    const secondSetStart = slides[firstHalfCount];
    if (secondSetStart) {
      halfWidthRef.current = secondSetStart.offsetLeft;
    } else {
      halfWidthRef.current = track.scrollWidth / 2;
    }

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

  // Continuous slow marquee loop (~56 seconds per full cycle)
  useEffect(() => {
    if (reducedMotion) return;

    const step = (ts) => {
      if (!lastTsRef.current) lastTsRef.current = ts;
      const dt = Math.min(48, ts - lastTsRef.current);
      lastTsRef.current = ts;

      if (!pausedRef.current && !hoverRef.current && !dragRef.current.active && halfWidthRef.current > 0) {
        const speedPxPerMs = halfWidthRef.current / LOOP_DURATION_MS;
        offsetRef.current = wrapOffset(offsetRef.current - speedPxPerMs * dt);
        applyTransform(offsetRef.current);
      }

      rafRef.current = window.requestAnimationFrame(step);
    };

    rafRef.current = window.requestAnimationFrame(step);
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      lastTsRef.current = 0;
    };
  }, [reducedMotion, applyTransform, wrapOffset]);

  const nudgeBy = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    pausedRef.current = true;
    const delta = direction * stepWidthRef.current;
    const target = wrapOffset(offsetRef.current - delta);

    if (!reducedMotion) {
      track.style.transition = 'transform 560ms cubic-bezier(0.22, 1, 0.36, 1)';
      window.setTimeout(() => {
        if (trackRef.current) trackRef.current.style.transition = 'none';
      }, 580);
    }

    offsetRef.current = target;
    applyTransform(target);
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
    pointerIdRef.current = e.pointerId;
  };

  const onPointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    if (!dragRef.current.moved && Math.abs(dx) > 6) {
      dragRef.current.moved = true;
      setIsDragging(true);
      e.currentTarget.setPointerCapture?.(pointerIdRef.current);
    }
    if (!dragRef.current.moved) return;
    offsetRef.current = wrapOffset(dragRef.current.startOffset + dx);
    applyTransform(offsetRef.current);
  };

  const onPointerUp = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setIsDragging(false);
    pausedRef.current = false;
    // el 'moved' se limpia después del clic que sigue al arrastre
    setTimeout(() => {
      dragRef.current.moved = false;
    }, 0);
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
      id="destacadas"
      className="carousel-section"
      aria-roledescription="carrusel"
      aria-label={t("Nuestras cookies")}
      onMouseEnter={() => {
        hoverRef.current = true;
      }}
      onMouseLeave={() => {
        hoverRef.current = false;
        pausedRef.current = false;
      }}
      onFocusCapture={() => {
        hoverRef.current = true;
      }}
      onBlurCapture={() => {
        hoverRef.current = false;
      }}
      onKeyDown={onKeyDown}
    >
      <div className="container">
        <div className="carousel-header reveal reveal-up">
          <div>
            <span className="eyebrow eyebrow--lower">{t("Recién salidas del horno")}</span>
            <h2 className="section-title">{t("Nuestras Cookies")}</h2>
          </div>

          <div className="carousel-controls">
            <button
              type="button"
              className="carousel-btn carousel-btn--svg"
              aria-label={t("Desplazar hacia atrás")}
              onClick={() => nudgeBy(-1)}
            >
              <CarouselArrow dir="prev" />
            </button>
            <button
              type="button"
              className="carousel-btn carousel-btn--svg"
              aria-label={t("Desplazar hacia adelante")}
              onClick={() => nudgeBy(1)}
            >
              <CarouselArrow dir="next" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={viewportRef}
        className={`slider-viewport ${isDragging ? 'is-dragging' : ''}`}
        tabIndex={0}
        role="region"
        aria-label={t("Carrusel continuo de cookies destacadas")}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div ref={trackRef} className="slider-track featured-track">
          {LOOP_ITEMS.map((cookie, idx) => {
            const isClone = idx >= FEATURED_COOKIES.length;
            // la cookie destacada es un producto del menú: "Pedir" lleva a su categoría y el + la agrega al carrito
            const category = MENU_CATEGORIES.find((c) => c.items.some((i) => i.name === cookie.name));
            const product = category?.items.find((i) => i.name === cookie.name);
            const menuTo = category ? `/menu?cat=${category.id}` : '/menu';
            return (
              <article
                key={`${cookie.id}-${idx}`}
                data-slide
                data-tone={cookie.tone}
                aria-hidden={isClone ? 'true' : undefined}
                className="featured-slide"
              >
                <Link
                  to={menuTo}
                  tabIndex={isClone ? -1 : undefined}
                  className={`featured-slide-media is-${cookie.aspect}`}
                  draggable={false}
                  onClick={(e) => {
                    if (dragRef.current.moved) e.preventDefault();
                  }}
                  aria-label={t('Ver {name} en el menú', { name: t(cookie.name) })}
                >
                  <img
                    src={cookie.image}
                    alt={isClone ? '' : t(cookie.name)}
                    loading="lazy"
                    draggable={false}
                    style={{ objectPosition: cookie.objectPosition }}
                  />
                </Link>

                <div className="featured-slide-body">
                  <div className="cookie-meta-row">
                    <span className="cookie-cat">{t(cookie.category)}</span>
                    <span className="cookie-price-pill">{cookie.price}</span>
                  </div>

                  <h3 className="cookie-title">{t(cookie.name)}</h3>
                  <p className="cookie-desc">
                    {t(cookie.description)}
                    {cookie.weight ? ` (${cookie.weight})` : ''}
                  </p>

                  <div className="cookie-actions">
                    {product && <CartStepper item={product} category={category} tabIndex={isClone ? -1 : undefined} />}
                    <Link
                      to={menuTo}
                      tabIndex={isClone ? -1 : undefined}
                      className="cookie-cta"
                      draggable={false}
                      aria-label={t('Ver {name} en el menú', { name: t(cookie.name) })}
                      onClick={(e) => {
                        if (dragRef.current.moved) e.preventDefault();
                      }}
                    >
                      {t("Pedir →")}
                    </Link>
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
