import { useCallback, useEffect, useRef, useState } from 'react';
import { useSiteContent } from '../content/siteContent';
import { useT } from '../i18n/I18nProvider';
import CarouselArrow from './CarouselArrow';
import PromoModal, { PROMO_THEMES } from './PromoModal';
import PromoSeal from './PromoSeal';
import XmasIcon from './XmasIcon';

const AUTOPLAY_MS = 5500;

/* Tono de color de cada card (por promo; las promos nuevas rotan entre estos). */
const TONES = { 'whatsapp-30': 'butter', 'box-navidad': 'rose', 'gift-card': 'pink', 'pedidos-fiestas': 'choco', 'edicion-navidad': 'cream' };
const FALLBACK_TONES = ['butter', 'pink', 'rose', 'cream', 'choco'];

function PromoCard({ promo, index, onOpen }) {
  const t = useT();
  const theme = PROMO_THEMES[promo.id];
  const tone = TONES[promo.id] || FALLBACK_TONES[index % FALLBACK_TONES.length];

  return (
    <article className={`promo-card promo-tone-${tone}`} data-ui={`promos.card.${promo.id}`}>
      <div className="promo-card-media">
        {promo.image && <img src={promo.image} alt="" loading="lazy" decoding="async" />}
        <svg className="promo-awning" viewBox="0 0 400 28" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path d="M0 0h400v14c-12.5 0-12.5 14-25 14s-12.5-14-25-14-12.5 14-25 14-12.5-14-25-14-12.5 14-25 14-12.5-14-25-14-12.5 14-25 14-12.5-14-25-14-12.5 14-25 14-12.5-14-25-14-12.5 14-25 14-12.5-14-25-14-12.5 14-25 14-12.5-14-25-14-12.5 14-25 14-12.5-14-25-14-12.5 14-25 14V0z" />
        </svg>

        {theme && (
          <>
            <XmasIcon name={theme.topLeft} size={44} className="promo-fx promo-fx-a" />
            <XmasIcon name={theme.hero} size={54} className="promo-fx promo-fx-hero" />
            <XmasIcon name={theme.cornerLeft} size={40} className="promo-fx promo-fx-c" />
          </>
        )}
        <PromoSeal big={promo.seal?.big} small={promo.seal?.small} />
      </div>
      <div className="promo-card-body">
        {(theme?.badge || promo.eyebrow) && <span className="promo-card-badge">{t(theme?.badge || promo.eyebrow)}</span>}
        <h3 className="promo-card-title">{t(promo.title)}</h3>
        <p className="promo-card-text">{t(promo.description)}</p>
        <div className="promo-card-foot">
          <button type="button" className="btn btn-primary promo-card-cta" aria-haspopup="dialog" onClick={() => onOpen(promo)}>
            {t('Ver promo')} →
          </button>
        </div>
      </div>
    </article>
  );
}

/* Carrusel de promos de la home: una card por promo activa (las del panel), con foto real y animaciones SVG.
   Desplazamiento con scroll-snap, flechas, puntos y avance automático (se frena al pasar el mouse). */
export default function PromoCarousel() {
  const t = useT();
  const { PROMOS } = useSiteContent();
  const trackRef = useRef(null);
  const sectionRef = useRef(null);
  const pausedRef = useRef(false);
  const [active, setActive] = useState(0);
  const [detail, setDetail] = useState(null);

  /* Paso de una card a la siguiente (ancho de card + gap). */
  const stride = useCallback(() => {
    const track = trackRef.current;
    const first = track?.children[0];
    const second = track?.children[1];
    if (!first) return 0;
    return second ? second.offsetLeft - first.offsetLeft : first.offsetWidth;
  }, []);

  const maxScroll = () => {
    const track = trackRef.current;
    return track ? track.scrollWidth - track.clientWidth : 0;
  };

  const goTo = useCallback((i) => {
    const track = trackRef.current;
    if (!track) return;
    const left = Math.max(0, Math.min(maxScroll(), i * stride()));
    track.scrollTo({ left, behavior: 'smooth' });
  }, [stride]);

  /* Cards visibles a la vez: 3 en escritorio (>=900px), 1 en mobile. Cada paso avanza una "página". */
  const perView = () => (window.matchMedia('(min-width: 900px)').matches ? 3 : 1);

  const step = useCallback((dir) => {
    const track = trackRef.current;
    if (!track) return;
    const s = stride();
    const target = Math.round(track.scrollLeft / s) + dir * perView();
    track.scrollTo({ left: Math.max(0, Math.min(maxScroll(), target * s)), behavior: 'smooth' });
  }, [stride]);

  // card activa según la posición de scroll (la última si llegó al final)
  const onScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const s = stride() || 1;
    const atEnd = track.scrollLeft >= maxScroll() - 4;
    setActive(atEnd ? track.children.length - 1 : Math.min(track.children.length - 1, Math.round(track.scrollLeft / s)));
  }, [stride]);

  useEffect(() => {
    if (PROMOS.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => {
      if (pausedRef.current || detail) return;
      const track = trackRef.current;
      if (!track) return;
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
      if (atEnd) goTo(0);
      else step(1);
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [PROMOS.length, detail, goTo, step]);

  // parallax del fondo: la foto se desplaza más lento que el scroll
  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = sec.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const offset = r.top + r.height / 2 - window.innerHeight / 2; // 0 = sección centrada en pantalla
      const max = r.height * 0.15; // margen disponible arriba y abajo de la foto
      sec.style.setProperty('--promos-shift', `${Math.max(-max, Math.min(max, offset * -0.25)).toFixed(1)}px`);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [PROMOS.length]);

  if (PROMOS.length === 0) return null;

  return (
    <section
      ref={sectionRef}
      id="promos"
      className="promos-section"
      aria-roledescription="carrusel"
      aria-label={t('Promos')}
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
    >
      <div className="promos-bg" aria-hidden="true" />
      <div className="container">
        <div className="promos-head">
          <div>
            <h2 className="section-title">{t('Promos')}</h2>
          </div>
          {PROMOS.length > 1 && (
            <div className="carousel-controls">
              <button type="button" className="carousel-btn carousel-btn--svg" aria-label={t('Promo anterior')} onClick={() => step(-1)}>
                <CarouselArrow dir="prev" />
              </button>
              <button type="button" className="carousel-btn carousel-btn--svg" aria-label={t('Promo siguiente')} onClick={() => step(1)}>
                <CarouselArrow dir="next" />
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="promos-track" ref={trackRef} onScroll={onScroll} tabIndex={0} role="region" aria-label={t('Carrusel de promos')}>
        {PROMOS.map((p, i) => (
          <PromoCard key={p.id} promo={p} index={i} onOpen={setDetail} />
        ))}
      </div>

      {PROMOS.length > 1 && (
        <div className="promos-dots" role="group" aria-label={t('Elegir promo')}>
          {Array.from({ length: Math.ceil(PROMOS.length / perView()) }, (_, i) => {
            const isActive = i === Math.floor(active / perView());
            return (
              <button key={i} type="button" className={isActive ? 'is-active' : ''} aria-label={`${t('Promo')} ${i + 1}`} aria-current={isActive ? 'true' : undefined} onClick={() => goTo(i * perView())} />
            );
          })}
        </div>
      )}

      {detail && <PromoModal promo={detail} onClose={() => setDetail(null)} />}
    </section>
  );
}
