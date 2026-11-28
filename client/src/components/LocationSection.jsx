import { LINKS, LOCATION } from '../data/hausData';
import { PinIcon } from './Icons';

export default function LocationSection() {
  return (
    <section id="ubicacion" className="location-section">
      <div className="container">
        <div className="location-grid">
          <div className="location-info reveal">
            <div>
              <span className="eyebrow">Visitanos o pedí</span>
              <h2 className="section-title">¿Dónde estamos?</h2>
              <p style={{ marginTop: '0.85rem' }}>
                Encontranos en el mapa, hacé tu pedido por WhatsApp, PedidosYa o Mercado Pago, y seguinos en
                Instagram para ver los horneados del día.
              </p>
              <p className="location-address">
                <PinIcon size={22} />
                <span>
                  <strong>
                    {LOCATION.barrio}, {LOCATION.city}
                  </strong>
                  {LOCATION.reference}
                </span>
              </p>
            </div>

            <div className="location-actions">
              <a
                href={LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card-link"
              >
                <span>Pedí tus Cookies por WhatsApp</span>
                <span aria-hidden="true">→</span>
              </a>

              <a
                href={LINKS.pedidosYa}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card-link"
              >
                <span>Pedir por PedidosYa</span>
                <span aria-hidden="true">→</span>
              </a>

              <a
                href={LINKS.mercadoPago}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card-link"
              >
                <span>Pedir por Mercado Pago</span>
                <span aria-hidden="true">→</span>
              </a>

              <a
                href={LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card-link"
              >
                <span>Instagram @hausofcookies.ar</span>
                <span aria-hidden="true">→</span>
              </a>

              <a
                href={LINKS.mapDirect}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card-link"
              >
                <span>Abrir ubicación en Google Maps</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <div className="map-frame reveal">
            <iframe
              title="Mapa de ubicación de Haus of Cookies"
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
