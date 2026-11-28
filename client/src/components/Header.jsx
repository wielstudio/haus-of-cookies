import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSiteContent } from '../content/siteContent';
import { useMenuViewer } from './MenuViewerContext';
import { useCart } from '../context/CartContext';
import { useOpenStatus } from '../utils/openStatus';
import OrderMenu, { OrderItems } from './OrderMenu';
import LangToggle from './LangToggle';
import logoRaw from '../assets/logo-haus.svg?raw';
import plateRaw from '../assets/logo-plate.svg?raw';
import { useT } from '../i18n/I18nProvider';

/* Logo en línea (no <img>) para poder cambiar el color de las letras y mostrar la placa amarilla en hover. */
const PLATE = plateRaw.match(/<svg[^>]*>([\s\S]*)<\/svg>/)[1]; // silueta rellena (sin agujeros) detrás del texto
const NAV_LOGO = logoRaw
  .replace('<g>', '<g class="logo-letters">')
  .replace('<g filter="url(#sh)"', `${PLATE}<g filter="url(#sh)"`);

export default function Header() {
  const { NAV_ITEMS, MENU_DOCS } = useSiteContent();
  const t = useT();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const status = useOpenStatus();
  const viewer = useMenuViewer();
  const { pathname } = useLocation();
  // arriba de todo en la home el nav es transparente (sobre la foto); al hacer scroll toma el color de marca
  const overHero = pathname === '/' && !scrolled && !viewer.isOpen;
  const { totalCount, openCart } = useCart();

  useEffect(() => {
    // El banner de promos va arriba del nav: el nav empieza justo debajo y sube a medida que se hace scroll.
    const root = document.documentElement;
    const place = () => {
      const bannerH = document.querySelector('.promo-banner')?.offsetHeight || 0;
      root.style.setProperty('--header-top', `${Math.max(0, bannerH - window.scrollY)}px`);
    };
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
      place();
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', place);
    const mo = new MutationObserver(place); // el banner aparece, rota o se cierra
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', place);
      mo.disconnect();
      root.style.removeProperty('--header-top');
    };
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
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${overHero ? 'is-over-hero' : ''}`}>
        <div className="container header-inner">
          <Link to="/" className="header-logo" onClick={() => { viewer.close(); setMenuOpen(false); }} aria-label={t("Haus of Cookies - Inicio")}>
            <span className="header-logo-svg" dangerouslySetInnerHTML={{ __html: NAV_LOGO }} />
          </Link>

          <nav className={`header-nav ${viewer.isOpen ? 'is-viewer' : ''}`} aria-label={viewer.isOpen ? t("Menús") : t("Navegación principal")}>
            {viewer.isOpen ? (
              <>
                {MENU_DOCS.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    className={`header-nav-btn ${viewer.doc?.id === d.id ? 'is-active' : ''}`}
                    aria-pressed={viewer.doc?.id === d.id}
                    onClick={() => viewer.setDoc(d.id)}
                  >
                    {t(d.navLabel)}
                  </button>
                ))}
                <button type="button" className="header-nav-btn header-nav-close" onClick={viewer.close}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" aria-hidden="true">
                    <path d="M5 5l14 14M19 5L5 19" />
                  </svg>
                  {t("Cerrar menú")}
                </button>
              </>
            ) : (
              NAV_ITEMS.map((item) => (
                <Link key={item.href} to={item.href} data-ui={`nav.${item.id}`}>
                  {t(item.label)}
                </Link>
              ))
            )}
          </nav>

          <div className="header-actions">

            <Link
              to="/#horarios"
              className={`open-pill ${status.open ? 'is-open' : 'is-closed'}`}
              aria-label={`${status.label}. ${status.open ? status.slot : status.detail}. ${t("Ver horarios")}`}
              title={t("Ver horarios")}
            >
              <span className="open-dot" aria-hidden="true" />
              <strong>{status.label}</strong>
              <span className="open-slot">{status.open ? status.slot : status.detail}</span>
            </Link>

            <LangToggle />

            <OrderMenu />

            <button
              type="button"
              className={`cart-trigger ${totalCount > 0 ? 'has-items' : ''}`}
              aria-label={totalCount > 0 ? `Abrir carrito (${totalCount} productos)` : 'Abrir carrito'}
              title="Ver carrito"
              onClick={openCart}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="9" cy="20" r="1.5" />
                <circle cx="18" cy="20" r="1.5" />
                <path d="M2.5 4h2.8l2.2 11a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.5L22 8H6.2" />
              </svg>
              {totalCount > 0 && <span className="cart-trigger-badge">{totalCount}</span>}
            </button>

            <button
              type="button"
              className="menu-toggle"
              aria-label={t("Abrir menú de navegación")}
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
        aria-label={t("Menú móvil")}
      >
        <div className="mobile-drawer-top">
          <img src="/images/logo-haus.svg" alt="Haus of Cookies" loading="lazy" decoding="async" />
          <button
            type="button"
            className="drawer-close"
            aria-label={t("Cerrar menú")}
            onClick={() => setMenuOpen(false)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </div>

        <nav className="mobile-drawer-links" aria-label={t("Navegación móvil")}>
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} to={item.href} data-ui={`nav.${item.id}`} onClick={() => setMenuOpen(false)}>
              {t(item.label)}
            </Link>
          ))}
        </nav>

        <div className="mobile-drawer-footer">
          <LangToggle className="lang-toggle--drawer" />
          <div className="drawer-order">
            <OrderItems onSelect={() => setMenuOpen(false)} />
          </div>
        </div>
      </div>
    </>
  );
}
