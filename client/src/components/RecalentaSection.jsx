import { Link } from 'react-router-dom';
import { RECALENTA_STEPS } from '../data/hausData';
import { useSiteContent } from '../content/siteContent';
import WhatsAppLabel from './WhatsAppLabel';
import { useT } from '../i18n/I18nProvider';

export default function RecalentaSection() {
  const { LINKS } = useSiteContent();
  const t = useT();
  return (
    <section id="recalenta" className="recalenta-section">
      <div className="container">
        <div className="recalenta-intro reveal">
          <span className="eyebrow">{t("Recalentá")}</span>
          <h1 className="section-title">{t("¿Cómo puedo recalentar mis cookies?")}</h1>
        </div>

        <div className="recalenta-grid">
          {RECALENTA_STEPS.map((item) => (
            <article key={item.step} className="recalenta-card reveal">
              <span className="recalenta-num" aria-hidden="true">
                {item.step}
              </span>
              <h3 className="recalenta-title">{t(item.title)}</h3>
              {item.paragraphs.map((text, idx) => (
                <p key={idx}>{t(text)}</p>
              ))}
            </article>
          ))}
        </div>

        <div className="recalenta-cta reveal">
          <Link to="/menu" className="btn btn-primary">
            {t("Ver menú y precios")}
          </Link>
          <a href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-cream">
            <WhatsAppLabel>{t("Pedí tus Cookies")}</WhatsAppLabel>
          </a>
        </div>
      </div>
    </section>
  );
}
