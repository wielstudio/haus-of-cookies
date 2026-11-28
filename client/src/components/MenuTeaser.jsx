import { Link } from 'react-router-dom';
import { MENU_CATEGORIES } from '../data/hausData';
import PdfButton from './PdfButton';

const minPrice = (cat) => {
  const nums = cat.items.map((i) => Number(String(i.price).replace(/\D/g, ''))).filter(Boolean);
  return nums.length ? Math.min(...nums) : null;
};

/* Resumen del menú para el home: el menú completo vive en /menu. */
export default function MenuTeaser() {
  return (
    <section id="menu-resumen" className="menu-teaser">
      <div className="container">
        <div className="menu-teaser-head reveal">
          <span className="eyebrow">Menú Noviembre 2026</span>
          <h2 className="section-title">Todo el menú, con precios</h2>
          <p>
            Clásicas, rellenas, deluxe, brookie, combos y bebidas. Mirá cada categoría o abrí la
            carta completa en PDF.
          </p>
          <div className="menu-teaser-actions">
            <Link to="/menu" className="btn btn-cream">
              Ver menú completo →
            </Link>
            <PdfButton className="btn btn-outline" label="Ver menú en PDF" />
          </div>
        </div>

        <ul className="menu-teaser-grid reveal">
          {MENU_CATEGORIES.map((cat) => {
            const from = minPrice(cat);
            return (
              <li key={cat.id}>
                <Link to="/menu" className="menu-teaser-card">
                  <strong>{cat.title}</strong>
                  <span>
                    {cat.items.length} opciones{from ? ` · desde $${from}` : ''}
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
