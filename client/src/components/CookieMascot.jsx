/* Mascota del chat: una galleta kawaii (SVG). Parpadea y se mece suave; las animaciones se frenan si el sistema pide menos movimiento. */
export default function CookieMascot({ size = 42, className = '', thinking = false }) {
  return (
    <svg className={`cookie-mascot ${thinking ? 'is-thinking' : ''} ${className}`.trim()} width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      {/* cuerpo de la galleta */}
      <circle cx="32" cy="33" r="26" fill="#e3a65b" stroke="#a9652f" strokeWidth="3" />
      <circle cx="32" cy="33" r="21.5" fill="none" stroke="#f3c887" strokeWidth="1.8" strokeDasharray="2 5" strokeLinecap="round" opacity=".85" />
      {/* chispas de chocolate */}
      <g fill="#4a2214">
        <path d="M14 22l5-2 2.5 4.2-4.2 3.2-3.8-2.2z" />
        <path d="M44 14.5l5 1.2 1 4.6-4.4 1.4-2.8-3.4z" />
        <path d="M49.5 33l4.2 2-.6 4.6-4.6.4-1.4-3.8z" />
        <path d="M13.5 41.5l4.4 1 .8 4-3.8 1.6-2.6-3z" />
        <path d="M30 50.5l4.2.8.4 3.6-3.6 1.2-2.2-2.8z" />
      </g>
      {/* mejillas */}
      <ellipse cx="18.5" cy="37.5" rx="4.6" ry="3" fill="#f59ba4" opacity=".9" />
      <ellipse cx="45.5" cy="37.5" rx="4.6" ry="3" fill="#f59ba4" opacity=".9" />
      {/* ojos (parpadean) */}
      <g className="cookie-mascot-eyes" fill="#3a2116">
        <ellipse cx="24" cy="31" rx="3.3" ry="4.2" />
        <ellipse cx="40" cy="31" rx="3.3" ry="4.2" />
        <circle cx="25.1" cy="29.4" r="1.25" fill="#fff" />
        <circle cx="41.1" cy="29.4" r="1.25" fill="#fff" />
      </g>
      {/* boquita "w" */}
      <path d="M27.5 38.2q2.2 3.6 4.5.6 2.3 3 4.5-.6" fill="none" stroke="#3a2116" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      {/* puntitos de "pensando": solo se ven mientras el chat prepara la respuesta */}
      <g className="cookie-mascot-dots" fill="#fff" stroke="#a9652f" strokeWidth="1">
        <circle cx="9" cy="10" r="2.6" />
        <circle cx="16" cy="6" r="2.6" />
        <circle cx="23.5" cy="4.5" r="2.6" />
      </g>
      {/* destello */}
      <path className="cookie-mascot-spark" d="M54 9.5l1.4 3.4 3.4 1.4-3.4 1.4L54 19l-1.4-3.3-3.4-1.4 3.4-1.4z" fill="#fff6c9" stroke="#e8c96a" strokeWidth=".8" strokeLinejoin="round" />
    </svg>
  );
}
