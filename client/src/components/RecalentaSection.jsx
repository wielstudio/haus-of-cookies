import { RECALENTA_STEPS } from '../data/hausData';

export default function RecalentaSection() {
  return (
    <section id="recalenta" className="recalenta-section">
      <div className="container">
        <div className="recalenta-intro reveal">
          <span className="eyebrow">Recalentá</span>
          <h2 className="section-title">¿Cómo puedo recalentar mis cookies?</h2>
        </div>

        <div className="recalenta-grid">
          {RECALENTA_STEPS.map((item) => (
            <article key={item.step} className="recalenta-card reveal">
              <span className="recalenta-num" aria-hidden="true">
                {item.step}
              </span>
              <h3 className="recalenta-title">{item.title}</h3>
              {item.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
