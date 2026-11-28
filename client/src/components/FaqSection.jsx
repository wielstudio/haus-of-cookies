import { useState } from 'react';
import { useSiteContent } from '../content/siteContent';
import { useT } from '../i18n/I18nProvider';

export default function FaqSection() {
  const { LINKS } = useSiteContent();
  const t = useT();
  const { FAQS } = useSiteContent();
  const [openId, setOpenId] = useState(FAQS[0]?.id);

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="preguntas-frecuentes" className="faq-section">
      <div className="container faq-layout">
        <div className="reveal">
          <span className="eyebrow">{t("Preguntas Frecuentes")}</span>
          <h2 className="section-title">{t("Todo lo que necesitás saber antes de pedir")}</h2>
          <p style={{ marginTop: '1rem', maxWidth: '38ch' }}>
            {t("¿Tenés alguna otra consulta? Escribinos directo por WhatsApp y te respondemos al toque.")}
          </p>
          <div style={{ marginTop: '1.5rem' }}>
            <a
              href={LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              {t("Consultar por WhatsApp")}
            </a>
          </div>
        </div>

        <div className="faq-list reveal">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            const panelId = `faq-panel-${faq.id}`;
            const btnId = `faq-btn-${faq.id}`;

            return (
              <div key={faq.id} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                <button
                  id={btnId}
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggle(faq.id)}
                >
                  <span>{t(faq.question)}</span>
                  <span className="faq-icon" aria-hidden="true">
                    +
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className="faq-panel"
                >
                  <div className="faq-panel-inner">
                    <p>{t(faq.answer)}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
