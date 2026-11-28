import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { LINKS, HERO_IMAGES, HERO_INTERVAL_MS } from '../data/hausData';
import { SparkleStarSvg } from './BrandDecor';
import { CookieIcon } from './Icons';

export default function Hero() {
  const bgRef = useRef(null);
  const [active, setActive] = useState(0);
  const [reached, setReached] = useState(0); // foto más lejana mostrada hasta ahora

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setActive((i) => (i + 1) % HERO_IMAGES.length), HERO_INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    setReached((r) => Math.max(r, active));
  }, [active]);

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
            Cocinadas en el día, decoradas en el momento, listas para vos <CookieIcon className="inline-icon" />
          </p>

          <div className="hero-ctas">
            <a
              href={LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-cream"
            >
              Pedí tus Cookies
            </a>
            <Link to="/menu" className="btn btn-outline">
              Ver Menú y Precios
            </Link>
          </div>
        </div>
      </div>

      <a href="#identidad" className="hero-scroll" aria-label="Deslizar hacia abajo">
        <span>Descubrí más</span>
        <span className="hero-scroll-dot" aria-hidden="true" />
      </a>
    </section>
  );
}
