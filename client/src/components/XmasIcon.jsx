import { XMAS_ICONS } from '../data/xmasIcons';

/* Ícono navideño a color (viewBox 64x64). `name` = clave de XMAS_ICONS. */
export default function XmasIcon({ name, size = 32, className = '', style }) {
  return (
    <svg
      className={`xmas-icon ${className}`.trim()}
      style={style}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: XMAS_ICONS[name] }}
    />
  );
}
