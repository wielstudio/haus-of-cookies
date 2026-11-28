import { Link } from 'react-router-dom';
import { LINKS, RECALENTA_STEPS } from '../data/hausData';

export default function RecalentaSection() {
  return (
    <section id="recalenta" className="recalenta-section">
      <div className="container">
        <div className="recalenta-intro reveal">
          <span className="eyebrow">Recalentá</span>
          <h1 className="section-title">¿Cómo puedo recalentar mis cookies?</h1>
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

        <div className="recalenta-cta reveal">
          <Link to="/menu" className="btn btn-primary">
            Ver menú y precios
          </Link>
          <a href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-cream">
            Pedí tus Cookies
          </a>
        </div>
      </div>
    </section>
  );
}
