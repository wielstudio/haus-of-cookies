import { LINKS, MOCK_LINKS } from '../data/hausData';
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from './Icons';
import { BakedDailyBadgeSvg, SparkleStarSvg } from './BrandDecor';

export default function IdentitySection() {
  return (
    <section id="identidad" className="identity-section">
      <div className="container identity-grid">
        <div className="identity-copy reveal reveal-left">
          <span className="eyebrow">
            <SparkleStarSvg size={16} color="#B8446C" />
            Haus of Cookies • Artesanales
          </span>
          <h2 className="identity-headline">
            Cocinadas en el día, <em>decoradas en el momento</em>, listas para vos.
          </h2>
          <p className="identity-lead">
            Elegí tus favoritas del catálogo, pedilas calentitas o pasá a retirarlas.
            También podés pedir por WhatsApp, PedidosYa o Mercado Pago.
          </p>

          <div className="identity-channels">
            <a
              href={LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="channel-pill"
              aria-label="WhatsApp"
              title="WhatsApp"
            >
              <WhatsAppIcon size={28} />
            </a>
            <a
              href={LINKS.pedidosYa}
              target="_blank"
              rel="noopener noreferrer"
              className="channel-pill"
              aria-label="PedidosYa"
              title="PedidosYa"
            >
              <span className="mono-icon" style={{ '--mono-src': 'url(/icons/pedidosya.svg)' }} aria-hidden="true" />
            </a>
            <a
              href={LINKS.mercadoPago}
              target="_blank"
              rel="noopener noreferrer"
              className="channel-pill"
              aria-label="Mercado Pago"
              title="Mercado Pago"
            >
              <span className="mono-icon" style={{ '--mono-src': 'url(/icons/mercadopago.svg)' }} aria-hidden="true" />
            </a>
            <a
              href={LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="channel-pill"
              aria-label="Instagram @hausofcookies.ar"
              title="@hausofcookies.ar"
            >
              <InstagramIcon size={28} />
            </a>
            <a
              href={MOCK_LINKS.tiktok}
              onClick={(e) => e.preventDefault()}
              className="channel-pill"
              aria-label="TikTok (próximamente)"
              title="TikTok (próximamente)"
            >
              <TikTokIcon size={28} />
            </a>
          </div>
        </div>

        <div className="identity-media reveal reveal-right">
          <div className="identity-photo-frame">
            <img
              src="/images/plate-cookies.jpg"
              alt="Cookies artesanales Haus of Cookies servidas en plato rosa"
              loading="lazy"
              style={{ objectPosition: '50% 45%' }}
            />
          </div>
          <div className="identity-sticker" aria-hidden="true">
            <BakedDailyBadgeSvg />
          </div>
        </div>
      </div>
    </section>
  );
}
