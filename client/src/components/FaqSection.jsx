import { useState } from 'react';
import { FAQS, LINKS } from '../data/hausData';

export default function FaqSection() {
  const [openId, setOpenId] = useState(FAQS[0].id);

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="preguntas-frecuentes" className="faq-section">
      <div className="container faq-layout">
        <div className="reveal">
          <span className="eyebrow">Preguntas Frecuentes</span>
          <h2 className="section-title">Todo lo que necesitás saber antes de pedir</h2>
          <p style={{ marginTop: '1rem', maxWidth: '38ch' }}>
            ¿Tenés alguna otra consulta? Escribinos directo por WhatsApp y te respondemos al toque.
          </p>
          <div style={{ marginTop: '1.5rem' }}>
            <a
              href={LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Consultar por WhatsApp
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
                  <span>{faq.question}</span>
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
                    <p>{faq.answer}</p>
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
