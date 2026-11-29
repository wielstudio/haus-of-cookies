/* Flecha de carrusel dibujada en SVG: botón festoneado (como una galleta / etiqueta de pastelería) con una flecha
   curva dibujada a mano. `dir` = 'prev' | 'next'. Va dentro de un <button className="carousel-btn carousel-btn--svg">.
   Solo tiene animación al pasar el mouse (hover). */
const SCALLOP = (() => {
  const cx = 30;
  const cy = 30;
  const pts = [];
  for (let i = 0; i <= 120; i += 1) {
    const a = (i / 120) * Math.PI * 2;
    const r = 25.2 + 2.1 * Math.sin(a * 12);
    pts.push(`${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`);
  }
  return `M${pts.join('L')}Z`;
})();

export default function CarouselArrow({ dir = 'next' }) {
  return (
    <svg className={`carousel-arrow is-${dir}`} viewBox="0 0 60 60" width="100%" height="100%" aria-hidden="true" focusable="false">
      <g className="ca-body">
        <path className="ca-bg" d={SCALLOP} />
        <circle className="ca-ring" cx="30" cy="30" r="19.5" />
      </g>
      <g className="ca-arrow" transform={dir === 'prev' ? 'translate(60 0) scale(-1 1)' : undefined}>
        <g className="ca-glyph">
          <path d="M16 32.5c7-5.2 15-5.6 24.5-1" />
          <path d="M34 22.8l8.2 8.4-9.2 6.4" />
        </g>
        <circle className="ca-dot" cx="14.2" cy="40" r="1.7" />
      </g>
    </svg>
  );
}
