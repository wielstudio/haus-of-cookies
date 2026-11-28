import { useEffect, useRef } from 'react';
import { LINKS } from '../data/hausData';
import { SparkleStarSvg } from './BrandDecor';

export default function Hero() {
  const bgRef = useRef(null);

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
        <img src="/images/hero-cookies.jpg" alt="" fetchPriority="high" />
      </div>
      <div className="hero-overlay" aria-hidden="true" />

      <div className="hero-content">
        <div className="hero-brand-stage">
          <SparkleStarSvg className="hero-sparkle hero-sparkle-1" size={26} color="#F6DFA4" />
          <SparkleStarSvg className="hero-sparkle hero-sparkle-2" size={20} color="#F8CAD9" />
          <h1 className="hero-logo-wrap">
            <img
              src="/images/logo-haus.png"
              alt="Haus of Cookies"
              className="hero-logo"
            />
          </h1>
        </div>

        <div className="hero-copy-block">
          <p className="hero-tagline">
            Cocinadas en el día, decoradas en el momento, listas para vos 🍪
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
            <a href="#nuestras-cookies" className="btn btn-outline">
              Ver Menú y Precios
            </a>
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
