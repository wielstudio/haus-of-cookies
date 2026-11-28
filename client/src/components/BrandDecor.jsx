export function CookieChipSvg({ className = '', size = 44 }) {
  return (
    <svg
      className={`brand-svg svg-cookie-spin ${className}`}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="27" fill="#E6B87D" stroke="#3A2116" strokeWidth="2.5" />
      <circle cx="22" cy="22" r="3.8" fill="#3A2116" />
      <circle cx="40" cy="20" r="3.2" fill="#3A2116" />
      <circle cx="28" cy="36" r="4.2" fill="#3A2116" />
      <circle cx="43" cy="38" r="3.5" fill="#3A2116" />
      <circle cx="20" cy="44" r="2.8" fill="#3A2116" />
    </svg>
  );
}

export function SparkleStarSvg({ className = '', size = 26, color = '#F6DFA4' }) {
  return (
    <svg
      className={`brand-svg svg-sparkle ${className}`}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M16 2C17.2 10.2 21.8 14.8 30 16C21.8 17.2 17.2 21.8 16 30C14.8 21.8 10.2 17.2 2 16C10.2 14.8 14.8 10.2 16 2Z"
        fill={color}
      />
    </svg>
  );
}

export function FrostingSwirlSvg({ className = '', color = '#B8446C' }) {
  return (
    <svg
      className={`brand-svg svg-swirl ${className}`}
      width="120"
      height="20"
      viewBox="0 0 120 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        className="svg-swirl-path"
        d="M3 12C15 3 27 3 39 11C51 19 63 19 75 10C87 2 99 2 117 11"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CrumbsSvg({ className = '' }) {
  return (
    <svg
      className={`brand-svg svg-crumbs ${className}`}
      width="48"
      height="32"
      viewBox="0 0 48 32"
      fill="none"
      aria-hidden="true"
    >
      <circle className="crumb-1" cx="10" cy="18" r="3" fill="#B66832" />
      <circle className="crumb-2" cx="25" cy="9" r="2.2" fill="#3A2116" />
      <circle className="crumb-3" cx="38" cy="21" r="3.4" fill="#B8446C" />
    </svg>
  );
}

export function BakedDailyBadgeSvg({ className = '' }) {
  /* Anillo de texto: radio 46,5 -> circunferencia ~292. textLength ajusta el texto para que dé
     EXACTAMENTE una vuelta (antes era más largo que el círculo y se superponía). */
  const ring = 'M 60,60 m -46.5,0 a 46.5,46.5 0 1,1 93,0 a 46.5,46.5 0 1,1 -93,0';
  const ink = '#3A2116';
  const disc = '#F8CAD9';

  return (
    <svg
      className={`brand-svg ${className}`}
      width="136"
      height="136"
      viewBox="0 0 120 120"
      fill="none"
      role="img"
      aria-label="Horneado en el día, Haus of Cookies"
    >
      <defs>
        <path id="baked-ring-path" d={ring} />
      </defs>

      {/* medallón */}
      <circle cx="60" cy="60" r="58" fill="#FDF6EA" stroke={ink} strokeWidth="2.2" />
      <circle cx="60" cy="60" r="36.5" fill={disc} stroke={ink} strokeWidth="1.8" />

      <g className="badge-ring">
        <text
          fill={ink}
          fontSize="8.4"
          fontWeight="800"
          fontFamily="Poppins, sans-serif"
          dominantBaseline="middle"
        >
          <textPath href="#baked-ring-path" startOffset="0" textLength="289" lengthAdjust="spacing">
            HORNEADO EN EL DÍA • HAUS OF COOKIES •
          </textPath>
        </text>
      </g>

      {/* galleta: masa dorada, chips de chocolate, trozos de chocolate blanco y un mordisco */}
      <g transform="translate(60 61)">
        <ellipse cx="1.5" cy="25.5" rx="19" ry="3" fill={ink} opacity="0.14" />
        <circle r="25" fill="#E3AC66" stroke={ink} strokeWidth="2" />
        <path d="M-16 -12 A21 21 0 0 1 -2 -21" stroke="#F4D49E" strokeWidth="2.6" strokeLinecap="round" opacity="0.85" />
        <path d="M14 18 A21 21 0 0 1 -4 22" stroke="#C98A45" strokeWidth="2.2" strokeLinecap="round" opacity="0.8" />

        {/* mordisco (círculos del color del fondo, con borde para marcar el corte) */}
        <circle cx="19.5" cy="-16" r="8" fill={disc} stroke={ink} strokeWidth="2" />
        <circle cx="10" cy="-24.5" r="5.4" fill={disc} stroke={ink} strokeWidth="2" />
        <circle cx="25" cy="-4" r="5.6" fill={disc} stroke={ink} strokeWidth="2" />
        <circle cx="19.5" cy="-16" r="6.2" fill={disc} />
        <circle cx="10" cy="-24.5" r="3.8" fill={disc} />
        <circle cx="25" cy="-4" r="4" fill={disc} />

        {/* chips de chocolate */}
        <g fill={ink}>
          <ellipse cx="-10" cy="-8" rx="4.6" ry="3.4" transform="rotate(-24 -10 -8)" />
          <ellipse cx="3" cy="-3" rx="4" ry="3" transform="rotate(18 3 -3)" />
          <ellipse cx="-13" cy="7" rx="4.2" ry="3.1" transform="rotate(12 -13 7)" />
          <ellipse cx="7" cy="11" rx="4.8" ry="3.4" transform="rotate(-16 7 11)" />
          <ellipse cx="-3" cy="17" rx="3.4" ry="2.6" transform="rotate(26 -3 17)" />
          <ellipse cx="15" cy="3" rx="3.2" ry="2.5" transform="rotate(-8 15 3)" />
        </g>
        {/* trozos de chocolate blanco */}
        <g fill="#FDEFB4" stroke={ink} strokeWidth="1.1" strokeLinejoin="round">
          <rect x="-6" y="-17" width="6.4" height="5.2" rx="1.2" transform="rotate(-14 -3 -14)" />
          <rect x="-2.5" y="5" width="6" height="4.8" rx="1.2" transform="rotate(20 0 7)" />
          <rect x="-21" y="-1" width="5.6" height="4.6" rx="1.2" transform="rotate(-20 -18 1)" />
        </g>
      </g>
    </svg>
  );
}
