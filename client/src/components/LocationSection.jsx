import { LOCATION } from '../data/hausData';
import { useSiteContent, ordered } from '../content/siteContent';
import {
  InstagramIcon,
  MercadoPagoIcon,
  PedidosYaIcon,
  PinIcon,
  RappiMonoIcon,
  WhatsAppIcon,
} from './Icons';
import WhatsAppLabel from './WhatsAppLabel';
import { useT } from '../i18n/I18nProvider';
import { getExternalLinkProps } from '../utils/appDeepLink';

export default function LocationSection() {
  const { LINKS, UI } = useSiteContent();
  const t = useT();
  return (
    <section id="ubicacion" className="location-section">
      <div className="container">
        <div className="location-grid">
          <div className="location-info reveal">
            <div>
              <span className="eyebrow">{t("Visitanos o pedí")}</span>
              <h2 className="section-title">{t("¿Dónde estamos?")}</h2>
              <p style={{ marginTop: '0.85rem' }}>
                {t("Encontranos en el mapa, hacé tu pedido por WhatsApp, PedidosYa, Rappi o Mercado Pago, y seguinos en Instagram para ver los horneados del día.")}
              </p>
              <p className="location-address">
                <PinIcon size={22} />
                <span>
                  <strong>
                    {LOCATION.street}, {LOCATION.barrio}, {LOCATION.city}
                  </strong>
                  {t(LOCATION.reference)}
                </span>
              </p>
            </div>

            <div className="location-actions">
              {ordered(UI, 'location.cards', [
                { id: 'whatsapp', link: 'whatsapp', href: LINKS.whatsapp, icon: <WhatsAppIcon size={22} />, text: <WhatsAppLabel>{t("Pedí tus Cookies por WhatsApp")}</WhatsAppLabel> },
                { id: 'pedidosya', link: 'pedidosYa', href: LINKS.pedidosYa, icon: <PedidosYaIcon size={22} />, text: t("Pedir por PedidosYa") },
                { id: 'rappi', link: 'rappi', href: LINKS.rappi, icon: <RappiMonoIcon size={22} />, text: t("Pedir por Rappi") },
                { id: 'mercadopago', link: 'mercadoPago', href: LINKS.mercadoPago, icon: <MercadoPagoIcon size={22} />, text: t("Pedir por Mercado Pago") },
                { id: 'instagram', link: 'instagram', href: LINKS.instagram, icon: <InstagramIcon size={22} />, text: 'Instagram @hausofcookies.ar' },
                { id: 'maps', link: 'mapDirect', href: LINKS.mapDirect, icon: <PinIcon size={22} />, text: t("Abrir ubicación en Google Maps") },
              ]).map((c) => (
                <a key={c.id} {...getExternalLinkProps(c.href)} className="contact-card-link" data-ui={`location.cards.${c.id}`} data-link={c.link}>
                  <span className="contact-card-label">
                    {c.icon}
                    {c.text}
                  </span>
                  <span aria-hidden="true">→</span>
                </a>
              ))}
            </div>
          </div>

          <div className="map-frame reveal">
            <iframe
              title={t("Mapa de ubicación de Haus of Cookies")}
              src={LINKS.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
