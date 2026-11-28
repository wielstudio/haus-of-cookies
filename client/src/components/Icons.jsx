/* Íconos SVG de la marca (24x24, heredan el color del texto con currentColor).
   Los mismos dibujos están como archivos sueltos en /public/icons/*.svg */
function Icon({ size = 24, className = '', title, children }) {
  return (
    <svg
      className={`icon ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : 'true'}
    >
      {children}
    </svg>
  );
}

export function CookieIcon(props) {
  return (
    <Icon {...props}>
      <><path fill="currentColor" fillRule="evenodd" d="M22 12A10 10 0 1 1 12 2a3.4 3.4 0 0 0 2.6 3.2A3.4 3.4 0 0 0 17.4 7.6 3.4 3.4 0 0 0 20 9.4 3.4 3.4 0 0 0 22 12ZM8.4 8.6a1.4 1.4 0 1 0 0 .01ZM12.6 13.4a1.6 1.6 0 1 0 0 .01ZM7.6 14.8a1.2 1.2 0 1 0 0 .01ZM16.2 17a1.3 1.3 0 1 0 0 .01Z"/></>
    </Icon>
  );
}

export function CoffeeIcon(props) {
  return (
    <Icon {...props}>
      <><g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z"/><path d="M17 11.5h1.2a2.6 2.6 0 0 1 0 5.2H16.6"/><path d="M8 3.5c-.9 1-.9 2 0 3M12 3.5c-.9 1-.9 2 0 3"/></g></>
    </Icon>
  );
}

export function InstagramIcon(props) {
  return (
    <Icon {...props}>
      <><g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="5.2"/><circle cx="12" cy="12" r="4.2"/></g><circle cx="17.4" cy="6.6" r="1.25" fill="currentColor"/></>
    </Icon>
  );
}

export function TikTokIcon(props) {
  return (
    <Icon {...props}>
      <><path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M14.2 3v11.2a3.7 3.7 0 1 1-3.7-3.7M14.2 3c.3 2.7 2.2 4.6 5.1 4.8"/></>
    </Icon>
  );
}

export function GiftCardIcon(props) {
  return (
    <Icon {...props}>
      <><g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><rect x="2.5" y="6.5" width="19" height="14" rx="2.5"/><path d="M12 6.5v14M2.5 12h19"/><path d="M12 6.5C10.4 3 6.6 3.4 7 5.4c.3 1.6 3.2 1.1 5 1.1ZM12 6.5C13.6 3 17.4 3.4 17 5.4c-.3 1.6-3.2 1.1-5 1.1Z"/></g></>
    </Icon>
  );
}

export function PromosIcon(props) {
  return (
    <Icon {...props}>
      <><g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 5.2c0-.9.8-1.7 1.7-1.7h6.2c.5 0 1 .2 1.4.6l7.1 7.1a2 2 0 0 1 0 2.8l-5.7 5.7a2 2 0 0 1-2.8 0l-7.1-7.1a2 2 0 0 1-.6-1.4Z"/><circle cx="8" cy="8" r="1.2" fill="currentColor" stroke="none"/><path d="M10.4 15.2l4.6-4.6"/></g><circle cx="10.8" cy="10.9" r="1" fill="currentColor"/><circle cx="14.6" cy="14.7" r="1" fill="currentColor"/></>
    </Icon>
  );
}

/* Logos de Mercado Pago y PedidosYa: por defecto MONOCROMOS (toman el color del texto, como el resto
   de los íconos). `colored` muestra el logo con sus colores de marca (se usa en las reseñas por plataforma). */
function BrandMark({ src, size, className, colored }) {
  if (colored) {
    return <img className={`icon ${className}`.trim()} src={src} loading="lazy" decoding="async" width={size} height={size} alt="" />;
  }
  return (
    <span
      className={`icon mono-icon ${className}`.trim()}
      style={{ '--mono-src': `url(${src})`, width: size, height: size }}
      aria-hidden="true"
    />
  );
}

export function MercadoPagoIcon({ size = 24, className = '', colored = false }) {
  return <BrandMark src="/icons/mercadopago.svg" size={size} className={className} colored={colored} />;
}

export function PedidosYaIcon({ size = 24, className = '', colored = false }) {
  return <BrandMark src="/icons/pedidosya.svg" size={size} className={className} colored={colored} />;
}

/* Rappi monocromo (toma el color del texto, como el resto de los íconos de los botones) */
export function RappiMonoIcon({ size = 24, className = '' }) {
  return <BrandMark src="/icons/rappi-mark.svg" size={size} className={className} colored={false} />;
}

export function SnowflakeIcon(props) {
  return (
    <Icon {...props}>
      <path stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M12 2.5v19M3.8 7.2l16.4 9.6M3.8 16.8L20.2 7.2M12 5.8l-2.2-2.2M12 5.8l2.2-2.2M12 18.2l-2.2 2.2M12 18.2l2.2 2.2" />
    </Icon>
  );
}

export function ChatIcon(props) {
  return (
    <Icon {...props}>
      <path stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-4.6 4v-4H6.5A2.5 2.5 0 0 1 4 13.5Z" />
      <circle cx="8.8" cy="9.5" r="1.1" fill="currentColor" />
      <circle cx="12" cy="9.5" r="1.1" fill="currentColor" />
      <circle cx="15.2" cy="9.5" r="1.1" fill="currentColor" />
    </Icon>
  );
}

export function ArrowUpIcon(props) {
  return (
    <Icon {...props}>
      <path stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" d="M12 19.5V5M5.5 11.5 12 5l6.5 6.5" />
    </Icon>
  );
}

export function SendIcon(props) {
  return (
    <Icon {...props}>
      <path fill="currentColor" d="M3.4 3.6a1 1 0 0 1 1.1-.2l16 8a1 1 0 0 1 0 1.8l-16 8a1 1 0 0 1-1.4-1.1L4.6 13l8.4-1-8.4-1-1.5-7.1a1 1 0 0 1 .3-.3Z" />
    </Icon>
  );
}

export function WhatsAppIcon(props) {
  return (
    <Icon {...props}>
      <path fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3Z" />
      <path fill="currentColor" d="M9 7.8c-.4.4-.7 1-.5 1.8.5 2.4 2.6 4.8 5.2 5.6.8.3 1.4 0 1.8-.5l.4-.9a.5.5 0 0 0-.2-.6l-1.5-.8a.5.5 0 0 0-.6.1l-.5.6a4.6 4.6 0 0 1-2-2 .5.5 0 0 1 0-.5l.5-.6a.5.5 0 0 0 0-.6L10 7.8a.5.5 0 0 0-.6 0Z" />
    </Icon>
  );
}

export function StarIcon({ size = 16, filled = true, className = '' }) {
  return (
    <svg
      className={`icon ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={filled ? '0' : '2'}
      aria-hidden="true"
    >
      <path d="M12 2.4l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.3l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.4z" />
    </svg>
  );
}

/* Logo multicolor de Google (para Google Maps / reseñas) */
export function GoogleMapsIcon({ size = 18, className = '' }) {
  return (
    <svg
      className={`icon ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

/* Logo de Rappi (badge naranja coral con bigote blanco) */
export function RappiIcon({ size = 18, className = '' }) {
  return (
    <svg
      className={`icon ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <rect width="24" height="24" rx="6" fill="#FF441F" />
      <path
        fill="#FFFFFF"
        d="M12 10.6c-1.15-1.45-3.25-1.85-4.7-.7-.95.75-1.15 1.95-.45 2.75.65.75 1.85.85 2.8.35.9-.45 1.65-1.2 2.35-1.75.7.55 1.45 1.3 2.35 1.75.95.5 2.15.4 2.8-.35.7-.8.5-2-.45-2.75-1.45-1.15-3.55-.75-4.7.7zm0 3.05c-1.55 1.15-3.85 1.8-6.1.95-.4-.15-.75.25-.55.65.9 1.75 3.15 2.65 5.25 1.75.55-.25 1.05-.6 1.4-.95.35.35.85.7 1.4.95 2.1.9 4.35 0 5.25-1.75.2-.4-.15-.8-.55-.65-2.25.85-4.55.2-6.1-.95z"
      />
    </svg>
  );
}

export function PlatformLogo({ platform, size = 16, className = '' }) {
  if (platform === 'google') return <GoogleMapsIcon size={size} className={className} />;
  if (platform === 'rappi') return <RappiIcon size={size} className={className} />;
  if (platform === 'pedidosya') return <PedidosYaIcon size={size} className={className} colored />;
  return <StarIcon size={size} className={className} />;
}

export function PinIcon(props) {
  return (
    <Icon {...props}>
      <path fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.4" fill="currentColor" />
    </Icon>
  );
}

export function QrIcon(props) {
  return (
    <Icon {...props}>
      <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round">
        <rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1" />
        <rect x="14" y="3.5" width="6.5" height="6.5" rx="1" />
        <rect x="3.5" y="14" width="6.5" height="6.5" rx="1" />
      </g>
      <g fill="currentColor">
        <rect x="5.7" y="5.7" width="2.1" height="2.1" />
        <rect x="16.2" y="5.7" width="2.1" height="2.1" />
        <rect x="5.7" y="16.2" width="2.1" height="2.1" />
        <rect x="14" y="14" width="2.4" height="2.4" />
        <rect x="18.1" y="14" width="2.4" height="2.4" />
        <rect x="14" y="18.1" width="2.4" height="2.4" />
        <rect x="18.1" y="18.1" width="2.4" height="2.4" />
      </g>
    </Icon>
  );
}
