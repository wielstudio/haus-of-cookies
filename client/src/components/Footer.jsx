import { Link } from 'react-router-dom';
import { LINKS, LOCATION, MOCK_LINKS, NAV_ITEMS } from '../data/hausData';
import { CookieChipSvg } from './BrandDecor';
import {
  CookieIcon,
  GiftCardIcon,
  InstagramIcon,
  MercadoPagoIcon,
  PedidosYaIcon,
  PromosIcon,
  TikTokIcon,
  WhatsAppIcon,
} from './Icons';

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
              <img src="/images/logo-circle.svg" alt="Haus of Cookies" className="footer-monogram" loading="lazy" decoding="async" />
              <div>
                <p className="footer-brand-name">Haus of Cookies</p>
                <p className="footer-brand-sub">Cookies artesanales</p>
              </div>
              <CookieChipSvg size={38} className="footer-cookie-svg" />
            </div>
            <p>
              Cocinadas en el día, decoradas en el momento, listas para vos{' '}
              <CookieIcon className="inline-icon" />
            </p>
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
                  <Link to={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3>Canales y Redes</h3>
            <ul className="footer-links">
              <li>
                <a href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon size={18} />
                  WhatsApp Catálogo
                </a>
              </li>
              <li>
                <a href={LINKS.pedidosYa} target="_blank" rel="noopener noreferrer">
                  <PedidosYaIcon size={18} />
                  PedidosYa
                </a>
              </li>
              <li>
                <a href={LINKS.mercadoPago} target="_blank" rel="noopener noreferrer">
                  <MercadoPagoIcon size={18} />
                  Mercado Pago
                </a>
              </li>
              <li>
                <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer">
                  <InstagramIcon size={18} />
                  Instagram (@hausofcookies.ar)
                </a>
              </li>
              <li>
                <a href={MOCK_LINKS.tiktok} onClick={(e) => e.preventDefault()} title="Próximamente">
                  <TikTokIcon size={18} />
                  TikTok
                </a>
              </li>
              <li>
                <Link to={LINKS.promos}>
                  <PromosIcon size={18} />
                  Promos
                </Link>
              </li>
              <li>
                <a href={MOCK_LINKS.giftCard} onClick={(e) => e.preventDefault()} title="Próximamente">
                  <GiftCardIcon size={18} />
                  Gift Card
                </a>
              </li>
              <li>
                <a href={LINKS.menuPdf} target="_blank" rel="noopener noreferrer">
                  <CookieIcon size={18} />
                  Menú Precios (PDF)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Haus of Cookies</span>
          <span>{LOCATION.barrio}, {LOCATION.city}, Argentina</span>
        </div>
      </div>
    </footer>
  );
}
