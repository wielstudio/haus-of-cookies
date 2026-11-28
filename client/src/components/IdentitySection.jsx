import { LINKS } from '../data/hausData';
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
            También podés pedir por WhatsApp o encontrarnos en PedidosYa.
          </p>

          <div className="identity-channels">
            <a
              href={LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="channel-pill"
            >
              WhatsApp
            </a>
            <a
              href={LINKS.pedidosYa}
              target="_blank"
              rel="noopener noreferrer"
              className="channel-pill"
            >
              <img src="/images/icon-pedidosya.png" alt="" />
              PedidosYa
            </a>
            <a
              href={LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="channel-pill"
            >
              @hausofcookies.ar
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
