import { Link } from 'react-router-dom';
import { LOCATION } from '../data/hausData';
import { useSiteContent, ordered } from '../content/siteContent';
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
import WhatsAppLabel from './WhatsAppLabel';
import { useT } from '../i18n/I18nProvider';
import { getExternalLinkProps } from '../utils/appDeepLink';

export default function Footer() {
  const { LINKS, MOCK_LINKS, NAV_ITEMS, WHATSAPP_OFF, WHATSAPP_PHONE, UI } = useSiteContent();
  const t = useT();
  return (
    <footer className="site-footer">
      <span className="footer-watermark" aria-hidden="true">
        HAUS OF COOKIES
      </span>

      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-brand-lockup">
              <img src="/images/logo-haus.svg" alt="Haus of Cookies" className="footer-monogram" loading="lazy" decoding="async" />
              <CookieChipSvg size={38} className="footer-cookie-svg" />
            </div>
            <p>
              {t("Cocinadas en el día, decoradas en el momento, listas para vos")}{' '}
              <CookieIcon className="inline-icon" />
            </p>
            <div>
              <a
                href={LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-cream"
              >
                <WhatsAppLabel>{t("Pedí tus Cookies")}</WhatsAppLabel>
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h3>{t("Navegación")}</h3>
            <ul className="footer-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link to={item.href} data-ui={`nav.${item.id}`}>{t(item.label)}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3>{t("Canales y Redes")}</h3>
            <ul className="footer-links">
              {ordered(UI, 'footer.channels', [
                { id: 'whatsapp', link: 'whatsapp', href: LINKS.whatsapp, icon: <WhatsAppIcon size={18} />, text: `WhatsApp ${WHATSAPP_PHONE}${WHATSAPP_OFF ? ` · ${WHATSAPP_OFF}` : ''}` },
                { id: 'pedidosya', link: 'pedidosYa', href: LINKS.pedidosYa, icon: <PedidosYaIcon size={18} />, text: 'PedidosYa' },
                { id: 'mercadopago', link: 'mercadoPago', href: LINKS.mercadoPago, icon: <MercadoPagoIcon size={18} />, text: 'Mercado Pago' },
                { id: 'instagram', link: 'instagram', href: LINKS.instagram, icon: <InstagramIcon size={18} />, text: 'Instagram (@hausofcookies.ar)' },
                { id: 'tiktok', link: 'tiktok', href: MOCK_LINKS.tiktok, mock: !MOCK_LINKS.tiktok || MOCK_LINKS.tiktok === '#', icon: <TikTokIcon size={18} />, text: 'TikTok' },
                { id: 'promos', internal: LINKS.promos, icon: <PromosIcon size={18} />, text: 'Promos' },
                { id: 'giftcard', link: 'giftCard', href: MOCK_LINKS.giftCard, mock: !MOCK_LINKS.giftCard || MOCK_LINKS.giftCard === '#', icon: <GiftCardIcon size={18} />, text: 'Gift Card' },
                { id: 'pdf', link: 'menuPdf', href: LINKS.menuPdf, icon: <CookieIcon size={18} />, text: t('Menú Precios (PDF)') },
              ]).map((c) => (
                <li key={c.id}>
                  {c.internal ? (
                    <Link to={c.internal} data-ui={`footer.channels.${c.id}`}>
                      {c.icon}
                      {c.text}
                    </Link>
                  ) : (
                    <a
                      {...(c.mock ? { href: c.href, onClick: (e) => e.preventDefault(), title: t('Próximamente') } : getExternalLinkProps(c.href))}
                      data-ui={`footer.channels.${c.id}`}
                      data-link={c.link}
                    >
                      {c.icon}
                      {c.text}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Haus of Cookies</span>
          <span>{LOCATION.street}, {LOCATION.barrio}, {LOCATION.city}, Argentina</span>
          {ordered(UI, 'footer.bottom', [{ id: 'agents' }]).map((c) => (
            <a key={c.id} href={LINKS.llms} target="_blank" rel="noopener" className="footer-llms" type="text/plain" data-ui={`footer.bottom.${c.id}`} data-link="llms">
              {t('Agents')}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
