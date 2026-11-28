import { Fragment, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { HERO_INTERVAL_MS } from '../data/hausData';
import { useSiteContent, ordered } from '../content/siteContent';
import { SparkleStarSvg } from './BrandDecor';
import { CookieIcon } from './Icons';
import WhatsAppLabel from './WhatsAppLabel';
import { useT } from '../i18n/I18nProvider';

export default function Hero() {
  const { LINKS, UI } = useSiteContent();
  const t = useT();
  const { HERO_IMAGES } = useSiteContent();
  const bgRef = useRef(null);
  const [active, setActive] = useState(0);
  const [reached, setReached] = useState(0); // foto más lejana mostrada hasta ahora

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setActive((i) => (i + 1) % HERO_IMAGES.length), HERO_INTERVAL_MS);
    return () => clearInterval(id);
  }, [HERO_IMAGES.length]);

  useEffect(() => {
    setReached((r) => Math.max(r, active));
  }, [active]);

  /* La galleta de "Descubrí más" desaparece apenas se hace scroll */
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScrollCue = () => setScrolled(window.scrollY > 40);
    onScrollCue();
    window.addEventListener('scroll', onScrollCue, { passive: true });
    return () => window.removeEventListener('scroll', onScrollCue);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 900px)').matches;
    if (prefersReduced || !isDesktop) return;

    const onScroll = () => {
      if (!bgRef.current) return;
      const offset = Math.min(window.scrollY * 0.2, 96);
      bgRef.current.style.transform = `translate3d(0, ${offset}px, 0)`;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section id="inicio" className="hero">
      <div className="hero-bg" ref={bgRef} aria-hidden="true">
        {HERO_IMAGES.slice(0, Math.min(HERO_IMAGES.length, reached + 2)).map((src, i) => (
          <img
            key={src}
            src={src}
            alt=""
            className={i === active ? 'is-active' : ''}
            fetchPriority={i === 0 ? 'high' : 'low'}
            decoding="async"
          />
        ))}
      </div>
      <div className="hero-overlay" aria-hidden="true" />

      <div className="hero-content">
        <div className="hero-brand-stage">
          <SparkleStarSvg className="hero-sparkle hero-sparkle-1" size={26} color="#F6DFA4" />
          <SparkleStarSvg className="hero-sparkle hero-sparkle-2" size={20} color="#F8CAD9" />
          <h1 className="hero-logo-wrap">
            <img
              src="/images/logo-haus.svg"
              alt="Haus of Cookies"
              className="hero-logo"
            />
          </h1>
        </div>

        <div className="hero-copy-block">
          <p className="hero-tagline">
            {t("Cocinadas en el día, decoradas en el momento, listas para vos")} <CookieIcon className="inline-icon" />
          </p>

          <div className="hero-ctas">
            {ordered(UI, 'hero.ctas', [
              {
                id: 'order',
                node: (
                  <a href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-cream" data-ui="hero.ctas.order" data-link="whatsapp">
                    <WhatsAppLabel>{t("Pedí tus Cookies")}</WhatsAppLabel>
                  </a>
                ),
              },
              {
                id: 'menu',
                node: (
                  <Link to="/menu" className="btn btn-outline" data-ui="hero.ctas.menu">
                    {t("Ver Menú y Precios")}
                  </Link>
                ),
              },
            ]).map((x) => (
              <Fragment key={x.id}>{x.node}</Fragment>
            ))}
          </div>
        </div>
      </div>

      <a href="#identidad" className={`hero-scroll ${scrolled ? 'is-hidden' : ''}`} aria-label={t("Deslizar hacia abajo")}>
        <span>{t("Descubrí más")}</span>
        <span className="hero-scroll-cookie" aria-hidden="true">
          <svg viewBox="0 0 120 120" width="120" height="120" className="hero-scroll-cookie-svg">
            <circle cx="60" cy="60" r="56" fill="#D99A52" />
            <circle cx="60" cy="60" r="56" fill="none" stroke="#B8763A" strokeWidth="4" />
            <circle cx="60" cy="60" r="47" fill="none" stroke="#F0BE7E" strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" opacity=".7" />
            <g fill="#4A2214">
              <path d="M30 34l11-4 6 9-9 8-9-5z" />
              <path d="M70 22l11 3 2 11-10 4-7-8z" />
              <path d="M88 52l10 5-2 11-11 1-4-9z" />
              <path d="M52 56l10 2 3 10-8 6-9-5z" />
              <path d="M24 66l9-3 6 7-5 8-9-2z" />
              <path d="M76 82l9 1 3 9-8 5-8-5z" />
              <path d="M44 88l8 2 1 8-7 4-6-5z" />
              <path d="M62 36l6 3-1 7-7 1-3-6z" />
            </g>
            <g fill="#F0BE7E">
              <circle cx="40" cy="52" r="2.2" /><circle cx="96" cy="38" r="2.2" /><circle cx="64" cy="104" r="2.2" />
              <circle cx="16" cy="48" r="2" /><circle cx="84" cy="66" r="2" /><circle cx="30" cy="96" r="2" />
            </g>
          </svg>
        </span>
      </a>
    </section>
  );
}
