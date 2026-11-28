import { useCallback, useEffect, useRef, useState } from 'react';
import { useSiteContent } from '../content/siteContent';
import { useT } from '../i18n/I18nProvider';
import { SparkleStarSvg } from './BrandDecor';
import PromoModal, { PROMO_THEMES } from './PromoModal';
import XmasIcon from './XmasIcon';

const AUTOPLAY_MS = 5500;

/* Tono de color de cada card (por promo; las promos nuevas rotan entre estos). */
const TONES = { 'whatsapp-30': 'butter', 'box-navidad': 'rose', 'gift-card': 'pink', 'pedidos-fiestas': 'choco', 'edicion-navidad': 'cream' };
const FALLBACK_TONES = ['butter', 'pink', 'rose', 'cream', 'choco'];

/* Copos que caen en las cards navideñas (posición, tamaño, demora y duración distintos). */
const SNOW = [
  { icon: 'snowflake-a', left: '8%', size: 18, delay: '0s', dur: '7s' },
  { icon: 'snowflake-b', left: '28%', size: 14, delay: '2.2s', dur: '8.5s' },
  { icon: 'snowflake-c', left: '52%', size: 20, delay: '1s', dur: '9s' },
  { icon: 'snowflake-a', left: '72%', size: 12, delay: '3.4s', dur: '7.5s' },
  { icon: 'snowflake-b', left: '90%', size: 16, delay: '4.4s', dur: '8s' },
];

/* Animación SVG de las promos sin tema navideño (por ejemplo "30% OFF por WhatsApp"): burbujas de chat, destellos y migas. */
function PlainDecor() {
  return (
    <>
      <svg className="promo-fx promo-fx-bubble" viewBox="0 0 64 64" width="54" height="54" aria-hidden="true" focusable="false">
        <path d="M10 14a8 8 0 0 1 8-8h28a8 8 0 0 1 8 8v20a8 8 0 0 1-8 8H30l-12 10V42h0a8 8 0 0 1-8-8V14z" fill="#fff" stroke="#3a2116" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="22" cy="24" r="3" fill="#b8446c" />
        <circle cx="32" cy="24" r="3" fill="#b8446c" />
        <circle cx="42" cy="24" r="3" fill="#b8446c" />
      </svg>
      <svg className="promo-fx promo-fx-percent" viewBox="0 0 64 64" width="58" height="58" aria-hidden="true" focusable="false">
        <circle cx="32" cy="32" r="28" fill="#b8446c" stroke="#3a2116" strokeWidth="3" />
        <text x="32" y="40" textAnchor="middle" fontSize="22" fontWeight="800" fill="#fffaf2" fontFamily="Poppins, sans-serif">
          %
        </text>
      </svg>
      <SparkleStarSvg className="promo-fx promo-fx-spark1" size={22} color="#b8446c" />
      <SparkleStarSvg className="promo-fx promo-fx-spark2" size={16} color="#3a2116" />
    </>
  );
}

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

        {theme ? (
          <>
            <XmasIcon name={theme.topLeft} size={46} className="promo-fx promo-fx-a" />
            <XmasIcon name={theme.topRight} size={42} className="promo-fx promo-fx-b" />
            <XmasIcon name={theme.hero} size={58} className="promo-fx promo-fx-hero" />
            <XmasIcon name={theme.cornerLeft} size={24} className="promo-fx promo-fx-c" />
            <XmasIcon name={theme.cornerRight} size={22} className="promo-fx promo-fx-d" />
            <span className="promo-snow" aria-hidden="true">
              {SNOW.map((s, i) => (
                <XmasIcon key={i} name={s.icon} size={s.size} className="promo-flake" style={{ left: s.left, animationDelay: s.delay, animationDuration: s.dur }} />
              ))}
            </span>
          </>
        ) : (
          <PlainDecor />
        )}
      </div>

      <div className="promo-card-body">
        {(theme?.badge || promo.eyebrow) && <span className="promo-card-badge">{t(theme?.badge || promo.eyebrow)}</span>}
        <h3 className="promo-card-title">{t(promo.title)}</h3>
        <p className="promo-card-text">{t(promo.description)}</p>
        <div className="promo-card-foot">
          <button type="button" className="btn btn-primary promo-card-cta" aria-haspopup="dialog" onClick={() => onOpen(promo)}>
            {t('Ver promo')} →
          </button>
          {theme && (
            <span className="promo-card-icons" aria-hidden="true">
              {theme.footerIcons.map((n) => (
                <XmasIcon key={n} name={n} size={22} />
              ))}
            </span>
          )}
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
  const pausedRef = useRef(false);
  const [active, setActive] = useState(0);
  const [detail, setDetail] = useState(null);

  const goTo = useCallback((i) => {
    const track = trackRef.current;
    const card = track?.children[i];
    if (!track || !card) return;
    track.scrollTo({ left: card.offsetLeft - track.offsetLeft - 4, behavior: 'smooth' });
  }, []);

  // marca como activa la card más cercana al borde izquierdo
  const onScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    let best = 0;
    let dist = Infinity;
    [...track.children].forEach((c, i) => {
      const d = Math.abs(c.offsetLeft - track.offsetLeft - track.scrollLeft);
      if (d < dist) {
        dist = d;
        best = i;
      }
    });
    setActive(best);
  }, []);

  useEffect(() => {
    if (PROMOS.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => {
      if (pausedRef.current || detail) return;
      const track = trackRef.current;
      if (!track) return;
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
      goTo(atEnd ? 0 : Math.min(PROMOS.length - 1, active + 1));
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [PROMOS.length, active, detail, goTo]);

  if (PROMOS.length === 0) return null;

  return (
    <section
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
      <div className="container">
        <div className="promos-head">
          <div>
            <span className="eyebrow">{t('Promos')}</span>
            <h2 className="section-title">{t('Promos para disfrutar más')}</h2>
          </div>
          {PROMOS.length > 1 && (
            <div className="carousel-controls">
              <button type="button" className="carousel-btn" aria-label={t('Promo anterior')} onClick={() => goTo(Math.max(0, active - 1))}>
                ←
              </button>
              <button type="button" className="carousel-btn" aria-label={t('Promo siguiente')} onClick={() => goTo(Math.min(PROMOS.length - 1, active + 1))}>
                →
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
          {PROMOS.map((p, i) => (
            <button key={p.id} type="button" className={i === active ? 'is-active' : ''} aria-label={`${t('Promo')} ${i + 1}`} aria-current={i === active ? 'true' : undefined} onClick={() => goTo(i)} />
          ))}
        </div>
      )}

      {detail && <PromoModal promo={detail} onClose={() => setDetail(null)} />}
    </section>
  );
}
