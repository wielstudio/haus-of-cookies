import { InstagramIcon, TikTokIcon, WhatsAppIcon } from './Icons';
import RatingsStrip from './RatingsStrip';
import { useSiteContent, ordered } from '../content/siteContent';
import IdentityGallery from './IdentityGallery';
import { SparkleStarSvg } from './BrandDecor';
import { useT } from '../i18n/I18nProvider';
import { getExternalLinkProps } from '../utils/appDeepLink';

export default function IdentitySection() {
  const { LINKS, MOCK_LINKS, UI } = useSiteContent();
  const t = useT();
  const { components } = useSiteContent();
  return (
    <section id="identidad" className="identity-section">
      <div className="container identity-grid">
        <div className="identity-copy reveal reveal-left">
          <span className="eyebrow">
            <SparkleStarSvg size={16} color="#B8446C" />
            {t("Haus of Cookies • Artesanales")}
          </span>
          <h2 className="identity-headline">
            {t("Cocinadas en el día,")} <em>{t("decoradas en el momento")}</em>{t(", listas para vos.")}
          </h2>
          <p className="identity-lead">
            {t("Elegí tus favoritas del catálogo, pedilas calentitas o pasá a retirarlas. También podés pedir por WhatsApp, PedidosYa, Rappi o Mercado Pago.")}
          </p>

          <div className="identity-channels">
            {ordered(UI, 'identity.channels', [
              { id: 'whatsapp', link: 'whatsapp', href: LINKS.whatsapp, label: 'WhatsApp', title: 'WhatsApp', icon: <WhatsAppIcon size={28} /> },
              { id: 'pedidosya', link: 'pedidosYa', href: LINKS.pedidosYa, label: 'PedidosYa', title: 'PedidosYa', icon: <span className="mono-icon" style={{ '--mono-src': 'url(/icons/pedidosya.svg)' }} aria-hidden="true" /> },
              { id: 'rappi', link: 'rappi', href: LINKS.rappi, label: 'Rappi', title: 'Rappi', icon: <span className="mono-icon" style={{ '--mono-src': 'url(/icons/rappi-mark.svg)' }} aria-hidden="true" /> },
              { id: 'mercadopago', link: 'mercadoPago', href: LINKS.mercadoPago, label: 'Mercado Pago', title: 'Mercado Pago', icon: <span className="mono-icon" style={{ '--mono-src': 'url(/icons/mercadopago.svg)' }} aria-hidden="true" /> },
              { id: 'instagram', link: 'instagram', href: LINKS.instagram, label: 'Instagram @hausofcookies.ar', title: '@hausofcookies.ar', icon: <InstagramIcon size={28} /> },
              { id: 'tiktok', link: 'tiktok', href: MOCK_LINKS.tiktok, mock: !MOCK_LINKS.tiktok || MOCK_LINKS.tiktok === '#', label: 'TikTok', title: 'TikTok', icon: <TikTokIcon size={28} /> },
            ]).map((c) => (
              <a
                key={c.id}
                {...(c.mock ? { href: c.href, onClick: (e) => e.preventDefault() } : getExternalLinkProps(c.href))}
                className="channel-pill"
                aria-label={c.mock ? `${c.label} (${t('próximamente')})` : c.label}
                title={c.mock ? `${c.label} (${t('próximamente')})` : c.title}
                data-ui={`identity.channels.${c.id}`}
                data-link={c.link}
              >
                {c.icon}
              </a>
            ))}
          </div>

          {components.ratings && <RatingsStrip />}
        </div>

        <IdentityGallery />
      </div>
    </section>
  );
}
