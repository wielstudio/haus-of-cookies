import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { LINKS, MENU_CATEGORIES } from '../data/hausData';
import { CrumbsSvg, FrostingSwirlSvg } from './BrandDecor';
import { PromosIcon } from './Icons';
import PdfButton from './PdfButton';

const VALID_TABS = new Set(['all', 'promos', ...MENU_CATEGORIES.map((c) => c.id)]);

export default function CookieMenu() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('cat');
  const [activeTab, setActiveTab] = useState(
    initialCat && VALID_TABS.has(initialCat) ? initialCat : 'all'
  );

  useEffect(() => {
    const paramCat = searchParams.get('cat');
    if (paramCat && VALID_TABS.has(paramCat)) {
      setActiveTab(paramCat);
    } else if (!paramCat) {
      setActiveTab('all');
    }
  }, [searchParams]);

  const selectTab = (tab) => {
    setActiveTab(tab);
    if (tab === 'all') {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ cat: tab }, { replace: true });
    }
  };

  const visibleCategories =
    activeTab === 'all'
      ? MENU_CATEGORIES
      : activeTab === 'promos'
        ? MENU_CATEGORIES.filter((cat) => cat.isPromo)
        : MENU_CATEGORIES.filter((cat) => cat.id === activeTab);

  return (
    <section id="nuestras-cookies" className="menu-section">
      <div className="container">
        <div className="menu-header reveal reveal-up">
          <div>
            <span className="eyebrow">Menú Noviembre 2026</span>
            <h1 className="section-title">Nuestras Cookies y Carta</h1>
            <FrostingSwirlSvg className="menu-swirl" />
            <div className="menu-header-actions">
              <PdfButton />
            </div>
          </div>

          <div className="menu-filters" role="group" aria-label="Filtrar categorías del menú">
            <button
              type="button"
              className="filter-btn"
              aria-pressed={activeTab === 'all'}
              onClick={() => selectTab('all')}
            >
              Todo el Menú
            </button>
            <button
              type="button"
              className="filter-btn filter-btn--promo"
              aria-pressed={activeTab === 'promos'}
              onClick={() => selectTab('promos')}
            >
              <PromosIcon size={15} />
              Promos
            </button>
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className="filter-btn"
                aria-pressed={activeTab === cat.id}
                onClick={() => selectTab(cat.id)}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        <div className="menu-savings-banner reveal reveal-up" role="note">
          <PromosIcon size={18} className="menu-savings-icon" />
          <p>
            <strong>Precios directos de mostrador y WhatsApp:</strong> pidiendo directo al local
            ahorrás hasta un <strong>30% de comisión</strong> frente a las apps de delivery.
          </p>
          <a
            href={LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="menu-savings-cta"
          >
            Pedir directo →
          </a>
        </div>

        <div className="menu-categories-stack">
          {visibleCategories.map((cat) => (
            <section
              key={cat.id}
              className="menu-category-block reveal reveal-up"
              aria-labelledby={`cat-${cat.id}`}
            >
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
                    <li key={item.name} className={`menu-row ${item.image ? 'has-thumb' : ''}`}>
                      <div className="menu-row-left">
                        {item.image && (
                          <div className="menu-row-thumb">
                            <img src={item.image} alt={item.name} loading="lazy" />
                          </div>
                        )}
                        <div className="menu-row-info">
                          <div className="menu-row-title-wrap">
                            <span className="menu-row-name">{item.name}</span>
                            {item.meta && <span className="menu-row-meta">{item.meta}</span>}
                          </div>
                          {item.description && (
                            <p className="menu-row-desc">{item.description}</p>
                          )}
                        </div>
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
            <PdfButton className="doc-link" label="Menú Haus Of Cookies Noviembre 2026 precios.pdf" />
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
