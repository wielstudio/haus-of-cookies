import { useEffect, useMemo, useState, Fragment } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useSiteContent } from '../content/siteContent';
import { CrumbsSvg, FrostingSwirlSvg } from './BrandDecor';
import { CoffeeIcon, CookieIcon, PromosIcon } from './Icons';
import PdfButton from './PdfButton';
import QrButton from './QrModal';
import WhatsAppLabel from './WhatsAppLabel';
import CookieDetailModal from './CookieDetailModal';
import CartStepper from './CartStepper';
import { useT } from '../i18n/I18nProvider';
import { getExternalLinkProps } from '../utils/appDeepLink';


export default function CookieMenu() {
  const { LINKS } = useSiteContent();
  const t = useT();
  const { MENU_CATEGORIES } = useSiteContent();
  const VALID_TABS = new Set(['all', 'promos', ...MENU_CATEGORIES.map((c) => c.id)]);
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('cat');
  const [activeTab, setActiveTab] = useState(
    initialCat && VALID_TABS.has(initialCat) ? initialCat : 'all'
  );
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [sort, setSort] = useState('default'); // default | asc (menor a mayor) | desc (mayor a menor)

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

  // Orden por precio: dentro de cada categoría (y de cada subtítulo, como Cafetería / Bebidas)
  const priceOf = (item) => Number(String(item.price).replace(/\D/g, '')) || 0;
  const sortedCategories =
    sort === 'default'
      ? visibleCategories
      : visibleCategories.map((cat) => {
          const groups = [...new Set(cat.items.map((i) => i.group || ''))];
          const items = cat.items
            .map((item, idx) => ({ item, idx }))
            .sort(
              (a, b) =>
                groups.indexOf(a.item.group || '') - groups.indexOf(b.item.group || '') ||
                (sort === 'asc' ? priceOf(a.item) - priceOf(b.item) : priceOf(b.item) - priceOf(a.item)) ||
                a.idx - b.idx
            )
            .map(({ item }) => item);
          return { ...cat, items };
        });

  return (
    <section id="nuestras-cookies" className="menu-section">
      <div className="container">
        <div className="menu-header reveal reveal-up">
          <div className="menu-header-title">
            <span className="eyebrow">{t("Menú Noviembre 2026")}</span>
            <h1 className="section-title">{t("Nuestras Cookies y Carta")}</h1>
            <p className="menu-header-lead">
              {t("Tocá cualquier producto para ver detalles o sumalo directo a tu pedido con +.")}
            </p>
          </div>

          <div className="menu-header-actions" aria-label={t("Cartas en PDF y código QR")}>
            <PdfButton className="menu-util-btn menu-util-btn--primary" label="Ver PDF" />
            <PdfButton className="menu-util-btn" label="Full Menu" docId="full" />
            <PdfButton className="menu-util-btn" label="Menú V3" docId="v3" />
            <QrButton className="menu-util-btn" label="Ver QR" />
          </div>
        </div>

        <div className="menu-toolbar reveal reveal-up">
          <div className="menu-filters" role="group" aria-label={t("Filtrar categorías del menú")}>
            <button
              type="button"
              className="filter-btn"
              aria-pressed={activeTab === 'all'}
              onClick={() => selectTab('all')}
            >
              {t("Todo el Menú")}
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
                {cat.id === 'cafes-bebidas' ? <CoffeeIcon size={15} /> : <CookieIcon size={15} />}
                {t(cat.title)}
              </button>
            ))}
          </div>

          <div className="menu-sort" role="group" aria-label={t('Ordenar por precio')}>
            <span className="menu-sort-label">{t('Precio:')}</span>
            <div className="menu-sort-track">
              {[
                ['default', 'Menú'],
                ['asc', 'Menor'],
                ['desc', 'Mayor'],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className="menu-sort-btn"
                  aria-pressed={sort === id}
                  onClick={() => setSort(id)}
                >
                  {id === 'asc' && <span aria-hidden="true">↑ </span>}
                  {id === 'desc' && <span aria-hidden="true">↓ </span>}
                  {t(label)}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="menu-savings-banner reveal reveal-up" role="note">
          <PromosIcon size={18} className="menu-savings-icon" />
          <p>
            <strong>{t("Precios directos de mostrador y WhatsApp:")}</strong> {t("pidiendo directo al local ahorrás hasta un")} <strong>{t("30% de comisión")}</strong> {t("frente a las apps de delivery.")}
          </p>
          <a
            href={LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="menu-savings-cta"
          >
            {t("Pedir directo →")}
          </a>
        </div>

        <div className="menu-categories-stack">
          {sortedCategories.map((cat) => (
            <MenuCategoryBlock
              key={cat.id}
              cat={cat}
              whatsappUrl={LINKS.whatsapp}
              onSelect={(item) => setSelectedProduct({ item, category: cat })}
              t={t}
            />
          ))}
        </div>

        <div id="menu" className="menu-docs-bar reveal reveal-up">
          <div className="menu-docs-copy">
            <CrumbsSvg />
            <div>
              <h3 className="menu-docs-title">{t("Cartas completas en PDF y PedidosYa")}</h3>
              <p>{t("Descargá la lista completa o hacé tu pedido por tu canal favorito.")}</p>
            </div>
          </div>

          <div className="menu-docs-links">
            <PdfButton className="doc-link" label="Full Menu — Haus of Cookies (Nuevo diseño).pdf" docId="full" />
            <PdfButton className="doc-link" label="Menú V3 — réplica exacta del original.pdf" docId="v3" />
            <PdfButton className="doc-link" label="Menú Haus Of Cookies Noviembre 2026 precios.pdf" />
            <a
              href={LINKS.menuWeb}
              target="_blank"
              rel="noopener noreferrer"
              className="doc-link"
            >
              {t("Menú Bebidas y Café Noviembre.pdf")}
            </a>
            <a
              {...getExternalLinkProps(LINKS.pedidosYa)}
              className="doc-link"
            >
              {t("Pedir en PedidosYa")}
            </a>
          </div>
        </div>
      </div>

      <CookieDetailModal
        item={selectedProduct?.item}
        category={selectedProduct?.category}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
}

const SHOWCASE_INTERVAL_MS = 3000;

function MenuCategoryBlock({ cat, whatsappUrl, onSelect, t }) {
  const photoItems = useMemo(() => cat.items.filter((i) => i.image), [cat.items]);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [autoIndex, setAutoIndex] = useState(0);

  // Si no hay hover, rota entre las fotos de productos de la categoría cada 3 s
  useEffect(() => {
    if (hoveredItem || photoItems.length <= 1) return undefined;
    const id = setInterval(() => {
      setAutoIndex((i) => (i + 1) % photoItems.length);
    }, SHOWCASE_INTERVAL_MS);
    return () => clearInterval(id);
  }, [hoveredItem, photoItems.length]);

  const activeItem = photoItems.length > 0 ? hoveredItem || photoItems[autoIndex % photoItems.length] : null;
  const hasPhoto = Boolean(activeItem || cat.image);
  const previewSrc = activeItem ? activeItem.image : cat.image;
  const previewAlt = activeItem ? t(activeItem.name) : t(cat.imageAlt);

  return (
    <section className="menu-category-block" aria-labelledby={`cat-${cat.id}`}>
      <div className="menu-category-head">
        <div>
          <h3 id={`cat-${cat.id}`} className="menu-category-title">
            {t(cat.title)}
          </h3>
          <p className="menu-category-sub">{t(cat.subtitle)}</p>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="menu-cat-cta"
        >
          <WhatsAppLabel>{t("Pedir por WhatsApp →")}</WhatsAppLabel>
        </a>
      </div>

      <div className={`menu-category-body ${hasPhoto ? 'has-photo' : ''}`}>
        {hasPhoto && (
          <div
            className={`menu-category-photo ${activeItem ? 'is-interactive' : ''}`}
            onClick={() => activeItem && onSelect(activeItem)}
            role={activeItem ? 'button' : undefined}
            tabIndex={activeItem ? 0 : undefined}
            onKeyDown={(e) => {
              if (activeItem && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                onSelect(activeItem);
              }
            }}
            aria-label={activeItem ? `${t(activeItem.name)} — ${activeItem.price}` : undefined}
          >
            <img
              key={previewSrc}
              src={previewSrc}
              alt={previewAlt}
              className="menu-photo-img"
              loading="lazy"
              style={!activeItem ? { objectPosition: cat.imagePosition || '50% 50%' } : undefined}
            />
            {activeItem && (
              <div className="menu-photo-overlay">
                <span className="menu-photo-price">{activeItem.price}</span>
                <strong className="menu-photo-name">{t(activeItem.name)}</strong>
              </div>
            )}
          </div>
        )}

        <ul className="menu-list" onMouseLeave={() => setHoveredItem(null)}>
          {cat.items.map((item, idx) => {
            const prevGroup = idx > 0 ? cat.items[idx - 1].group : undefined;
            const showGroup = item.group && item.group !== prevGroup;
            const isActivePreview = activeItem && (activeItem.id || activeItem.name) === (item.id || item.name);
            return (
              <Fragment key={item.id || item.name}>
                {showGroup && (
                  <li className="menu-subgroup" aria-hidden="false">
                    <h4>{t(item.group)}</h4>
                  </li>
                )}
                <li
                  className={`menu-row is-clickable ${item.image ? 'has-thumb' : ''} ${isActivePreview ? 'is-previewing' : ''}`}
                  onClick={() => onSelect(item)}
                  onMouseEnter={() => {
                    if (item.image) setHoveredItem(item);
                  }}
                >
                  <div className="menu-row-left">
                    {item.image && (
                      <div className="menu-row-thumb">
                        <img src={item.image} alt={t(item.name)} loading="lazy" />
                      </div>
                    )}
                    <div className="menu-row-info">
                      <div className="menu-row-title-wrap">
                        <span className="menu-row-name">{t(item.name)}</span>
                        {item.meta && <span className="menu-row-meta">{t(item.meta)}</span>}
                      </div>
                      {item.description && (
                        <p className="menu-row-desc">{t(item.description)}</p>
                      )}
                    </div>
                  </div>

                  <div className="menu-row-right">
                    <span className="menu-row-price">{item.price}</span>
                    <CartStepper item={item} category={cat} />
                  </div>
                </li>
              </Fragment>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
