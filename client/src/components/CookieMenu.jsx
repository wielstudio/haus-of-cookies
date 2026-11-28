import { useState } from 'react';
import { LINKS, MENU_CATEGORIES } from '../data/hausData';
import { CrumbsSvg, FrostingSwirlSvg } from './BrandDecor';

export default function CookieMenu() {
  const [activeTab, setActiveTab] = useState('all');

  const visibleCategories =
    activeTab === 'all'
      ? MENU_CATEGORIES
      : MENU_CATEGORIES.filter((cat) => cat.id === activeTab);

  return (
    <section id="nuestras-cookies" className="menu-section">
      <div className="container">
        <div className="menu-header reveal reveal-up">
          <div>
            <span className="eyebrow">Menú Noviembre 2026</span>
            <h2 className="section-title">Nuestras Cookies &amp; Carta</h2>
            <FrostingSwirlSvg className="menu-swirl" />
          </div>

          <div className="menu-filters" role="group" aria-label="Filtrar categorías del menú">
            <button
              type="button"
              className="filter-btn"
              aria-pressed={activeTab === 'all'}
              onClick={() => setActiveTab('all')}
            >
              Todo el Menú
            </button>
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className="filter-btn"
                aria-pressed={activeTab === cat.id}
                onClick={() => setActiveTab(cat.id)}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        <div className="menu-categories-stack">
          {visibleCategories.map((cat) => (
            <section key={cat.id} className="menu-category-block" aria-labelledby={`cat-${cat.id}`}>
              <div className="menu-category-head">
                <div>
                  <h3 id={`cat-${cat.id}`} className="menu-category-title">
                    {cat.title}
                  </h3>
                  <p className="menu-category-sub">{cat.subtitle}</p>
                </div>

                <a
                  href={LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary menu-cat-cta"
                >
                  Pedir por WhatsApp →
                </a>
              </div>

              <div className={`menu-category-body ${cat.image ? 'has-photo' : ''}`}>
                {cat.image && (
                  <div className="menu-category-photo">
                    <img
                      src={cat.image}
                      alt={cat.imageAlt}
                      loading="lazy"
                      style={{ objectPosition: cat.imagePosition || '50% 50%' }}
                    />
                  </div>
                )}

                <ul className="menu-list">
                  {cat.items.map((item) => (
                    <li key={item.name} className="menu-row">
                      <div className="menu-row-info">
                        <div className="menu-row-title-wrap">
                          <span className="menu-row-name">{item.name}</span>
                          {item.meta && <span className="menu-row-meta">{item.meta}</span>}
                        </div>
                        {item.description && (
                          <p className="menu-row-desc">{item.description}</p>
                        )}
                      </div>
                      <span className="menu-row-price">{item.price}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ))}
        </div>

        <div id="menu" className="menu-docs-bar reveal reveal-up">
          <div className="menu-docs-copy">
            <CrumbsSvg />
            <div>
              <h3 className="menu-docs-title">Cartas completas en PDF y PedidosYa</h3>
              <p>Descargá la lista completa o hacé tu pedido por tu canal favorito.</p>
            </div>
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
