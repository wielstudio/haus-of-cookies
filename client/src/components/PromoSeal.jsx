import { useT } from '../i18n/I18nProvider';

/* Cucarda (sello festoneado) de las cards de promos: texto grande + texto chico, p. ej. "30%" / "OFF".
   Los colores salen de la card (--seal-bg / --seal-fg, ver .promo-tone-* en index.css). */
const SCALLOP = (() => {
  const pts = [];
  for (let i = 0; i <= 160; i += 1) {
    const a = (i / 160) * Math.PI * 2;
    const r = 46 + 3.4 * Math.sin(a * 16);
    pts.push(`${(50 + r * Math.cos(a)).toFixed(2)} ${(50 + r * Math.sin(a)).toFixed(2)}`);
  }
  return `M${pts.join('L')}Z`;
})();

export default function PromoSeal({ big, small }) {
  const t = useT();
  if (!big && !small) return null;
  const b = t(big || '');
  const s = t(small || '');
  const size = b.length <= 3 ? 30 : b.length <= 5 ? 22 : b.length <= 7 ? 16 : 13;
  return (
    <svg className="promo-seal" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <path className="promo-seal-bg" d={SCALLOP} />
      <circle className="promo-seal-ring" cx="50" cy="50" r="37" />
      <text className="promo-seal-big" x="50" y={s ? 54 : 58} textAnchor="middle" fontSize={size}>
        {b}
      </text>
      {s && (
        <text className="promo-seal-small" x="50" y="70" textAnchor="middle" fontSize="11">
          {s}
        </text>
      )}
    </svg>
  );
}
