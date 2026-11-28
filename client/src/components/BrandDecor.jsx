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
  return (
    <svg
      className={`brand-svg svg-badge-spin ${className}`}
      width="112"
      height="112"
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <path
          id="baked-circle-path"
          d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
        />
      </defs>
      <circle cx="60" cy="60" r="56" fill="#FDF6EA" stroke="#3A2116" strokeWidth="2" />
      <text
        fill="#3A2116"
        fontSize="10.2"
        fontWeight="700"
        fontFamily="Poppins, sans-serif"
        letterSpacing="2.2"
      >
        <textPath href="#baked-circle-path" startOffset="0%">
          HORNEADO EN EL DÍA • HAUS OF COOKIES •
        </textPath>
      </text>
      <circle cx="60" cy="60" r="14" fill="#F8CAD9" />
      <circle cx="56" cy="57" r="2.2" fill="#3A2116" />
      <circle cx="64" cy="59" r="2" fill="#3A2116" />
      <circle cx="59" cy="65" r="2.2" fill="#3A2116" />
    </svg>
  );
}
