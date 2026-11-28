import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { LINKS, NAV_ITEMS } from '../data/hausData';
import { useOpenStatus } from '../utils/openStatus';
import OrderMenu, { OrderItems } from './OrderMenu';
import HeaderRatingPill from './HeaderRatingPill';
import logoRaw from '../assets/logo-haus.svg?raw';
import plateRaw from '../assets/logo-plate.svg?raw';

/* Logo en línea (no <img>) para poder cambiar el color de las letras y mostrar la placa amarilla en hover. */
const PLATE = plateRaw.match(/<svg[^>]*>([\s\S]*)<\/svg>/)[1]; // silueta rellena (sin agujeros) detrás del texto
const NAV_LOGO = logoRaw
  .replace('<g>', '<g class="logo-letters">')
  .replace('<g filter="url(#sh)"', `${PLATE}<g filter="url(#sh)"`);

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const status = useOpenStatus();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container header-inner">
          <Link to="/" className="header-logo" aria-label="Haus of Cookies - Inicio">
            <span className="header-logo-svg" dangerouslySetInnerHTML={{ __html: NAV_LOGO }} />
          </Link>

          <nav className="header-nav" aria-label="Navegación principal">
            {NAV_ITEMS.map((item) => (
              <Link key={item.href} to={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <HeaderRatingPill />

            <Link
              to="/#horarios"
              className={`open-pill ${status.open ? 'is-open' : 'is-closed'}`}
              aria-label={`${status.label}. ${status.open ? status.slot : status.detail}. Ver horarios`}
              title="Ver horarios"
            >
              <span className="open-dot" aria-hidden="true" />
              <strong>{status.label}</strong>
              <span className="open-slot">{status.open ? status.slot : status.detail}</span>
            </Link>

            <OrderMenu />

            <button
              type="button"
              className="menu-toggle"
              aria-label="Abrir menú de navegación"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu-drawer"
              onClick={() => setMenuOpen(true)}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu-drawer"
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menú móvil"
      >
        <div className="mobile-drawer-top">
          <img src="/images/logo-haus.svg" alt="Haus of Cookies" loading="lazy" decoding="async" />
          <button
            type="button"
            className="drawer-close"
            aria-label="Cerrar menú"
            onClick={() => setMenuOpen(false)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </div>

        <nav className="mobile-drawer-links" aria-label="Navegación móvil">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} to={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mobile-drawer-footer">
          <div className="drawer-order">
            <OrderItems onSelect={() => setMenuOpen(false)} />
          </div>
        </div>
      </div>
    </>
  );
}
