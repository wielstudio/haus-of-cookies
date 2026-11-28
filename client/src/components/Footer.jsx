import { LINKS, NAV_ITEMS } from '../data/hausData';
import { CookieChipSvg } from './BrandDecor';

export default function Footer() {
  return (
    <footer className="site-footer">
      <span className="footer-watermark" aria-hidden="true">
        HAUS OF COOKIES
      </span>

      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-brand-lockup">
              <img src="/images/logo-hoc.jpg" alt="HOC - Haus of Cookies" className="footer-monogram" />
              <div>
                <p className="footer-brand-name">Haus of Cookies</p>
                <p className="footer-brand-sub">Cookies artesanales</p>
              </div>
              <CookieChipSvg size={38} className="footer-cookie-svg" />
            </div>
            <p>Cocinadas en el día, decoradas en el momento, listas para vos 🍪</p>
            <div>
              <a
                href={LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-cream"
              >
                Pedí tus Cookies
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h3>Navegación</h3>
            <ul className="footer-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3>Canales y Redes</h3>
            <ul className="footer-links">
              <li>
                <a href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer">
                  WhatsApp Catálogo
                </a>
              </li>
              <li>
                <a href={LINKS.pedidosYa} target="_blank" rel="noopener noreferrer">
                  PedidosYa
                </a>
              </li>
              <li>
                <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer">
                  Instagram (@hausofcookies.ar)
                </a>
              </li>
              <li>
                <a href={LINKS.menuPdf} target="_blank" rel="noopener noreferrer">
                  Menú Precios (PDF)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Haus of Cookies</span>
          <span>Buenos Aires, Argentina</span>
        </div>
      </div>
    </footer>
  );
}
