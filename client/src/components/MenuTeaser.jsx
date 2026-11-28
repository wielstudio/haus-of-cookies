import { Link } from 'react-router-dom';
import { useSiteContent } from '../content/siteContent';
import PdfButton from './PdfButton';
import QrButton from './QrModal';
import { useT } from '../i18n/I18nProvider';

const minPrice = (cat) => {
  const nums = cat.items.map((i) => Number(String(i.price).replace(/\D/g, ''))).filter(Boolean);
  return nums.length ? Math.min(...nums) : null;
};

/* Resumen del menú para el home: el menú completo vive en /menu. */
export default function MenuTeaser() {
  const t = useT();
  const { MENU_CATEGORIES } = useSiteContent();
  return (
    <section id="menu-resumen" className="menu-teaser">
      <div className="container">
        <div className="menu-teaser-head reveal">
          <span className="eyebrow">{t("Menú Noviembre 2026")}</span>
          <h2 className="section-title">{t("Todo el menú, con precios")}</h2>
          <p>
            {t("Clásicas, rellenas, deluxe, brookie, combos y bebidas. Mirá cada categoría o abrí la carta completa en PDF.")}
          </p>
          <div className="menu-teaser-actions">
            <Link to="/menu" className="btn btn-cream">
              {t("Ver menú completo →")}
            </Link>
            <PdfButton className="btn btn-outline" label="Full Menu" docId="full" />
            <PdfButton className="btn btn-outline" label="Menú V3" docId="v3" />
            <PdfButton className="btn btn-outline" label={t("Ver menú en PDF")} />
            <QrButton className="btn btn-outline" label={t("Ver QR")} />
          </div>
        </div>

        <ul className="menu-teaser-grid reveal">
          {MENU_CATEGORIES.map((cat) => {
            const from = minPrice(cat);
            return (
              <li key={cat.id}>
                <Link to="/menu" className="menu-teaser-card">
                  <strong>{t(cat.title)}</strong>
                  <span>
                    {t('{n} opciones', { n: cat.items.length })}{from ? ` · ${t('desde')} $${from}` : ''}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
