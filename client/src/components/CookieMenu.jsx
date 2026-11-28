import { useState } from 'react';
import { LINKS, PRODUCTS } from '../data/hausData';

const CATEGORIES = ['Todas', 'Rellenas', 'Clásicas', 'Especiales'];

export default function CookieMenu() {
  const [activeCategory, setActiveCategory] = useState('Todas');

  const filtered =
    activeCategory === 'Todas'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <section id="nuestras-cookies" className="menu-section">
      <div className="container">
        <div className="menu-header reveal reveal-up">
          <div>
            <span className="eyebrow">Menú</span>
            <h2 className="section-title">Nuestras Cookies</h2>
          </div>

          <div className="menu-filters" role="group" aria-label="Filtrar cookies por categoría">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className="filter-btn"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="cookies-grid">
          {filtered.map((cookie, idx) => (
            <article
              key={cookie.id}
              data-tone={cookie.tone}
              style={{ '--stagger': `${Math.min(idx * 55, 220)}ms` }}
              className={`cookie-card ${
                activeCategory === 'Todas' && cookie.featured && idx < 3 ? 'is-featured' : ''
              }`}
            >
              <a
                href={LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={`cookie-media is-${cookie.aspect}`}
                aria-label={`Pedir ${cookie.name} por WhatsApp`}
              >
                <img
                  src={cookie.image}
                  alt={cookie.name}
                  loading="lazy"
                  style={{ objectPosition: cookie.objectPosition }}
                />
              </a>

              <div className="cookie-body">
                <div className="cookie-meta-row">
                  <span className="cookie-cat">{cookie.category}</span>
                  {cookie.weight && <span className="cookie-weight-pill">{cookie.weight}</span>}
                </div>

                <h3 className="cookie-title">{cookie.name}</h3>
                {cookie.description && <p className="cookie-desc">{cookie.description}</p>}

                <div className="cookie-actions">
                  <a
                    href={LINKS.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cookie-cta"
                  >
                    Pedí tus Cookies →
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div id="menu" className="menu-docs-bar reveal reveal-up">
          <div>
            <h3 className="menu-docs-title">Menú completo y precios</h3>
            <p>Consultá las cartas vigentes o hacé tu pedido directo.</p>
          </div>

          <div className="menu-docs-links">
            <a
              href={LINKS.menuPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="doc-link"
            >
              Menú Haus Of Cookies Noviembre 2026 precios.pdf
            </a>
            <a
              href={LINKS.menuWeb}
              target="_blank"
              rel="noopener noreferrer"
              className="doc-link"
            >
              Menú Bebidas y Café Noviembre.pdf
            </a>
            <a
              href={LINKS.pedidosYa}
              target="_blank"
              rel="noopener noreferrer"
              className="doc-link"
            >
              Pedir en PedidosYa
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
