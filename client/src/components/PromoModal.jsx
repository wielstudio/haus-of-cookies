import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import XmasIcon from './XmasIcon';
import { useT } from '../i18n/I18nProvider';

/* Combinación de íconos navideños del banner adaptada a cada promo */
export const PROMO_THEMES = {
  'box-navidad': {
    hero: 'gift',
    badge: '15% OFF · Edición Fiestas',
    topLeft: 'tree',
    topRight: 'candy-cane',
    cornerLeft: 'snowflake-a',
    cornerRight: 'sparkle',
    footerIcons: ['holly', 'gingerbread', 'star'],
  },
  'gift-card': {
    hero: 'stocking',
    badge: 'Regalo ideal · Navidad',
    topLeft: 'gift',
    topRight: 'star',
    cornerLeft: 'snowflake-b',
    cornerRight: 'sparkle',
    footerIcons: ['ornament', 'holly', 'candy-cane'],
  },
  'pedidos-fiestas': {
    hero: 'bell',
    badge: 'Cupos limitados · 24 y 31',
    topLeft: 'tree',
    topRight: 'ornament',
    cornerLeft: 'snowflake-c',
    cornerRight: 'star',
    footerIcons: ['santa-hat', 'gift', 'holly'],
  },
  'edicion-navidad': {
    hero: 'gingerbread',
    badge: 'Por tiempo limitado',
    topLeft: 'santa-hat',
    topRight: 'candy-cane',
    cornerLeft: 'snowflake-a',
    cornerRight: 'sparkle',
    footerIcons: ['tree', 'star', 'ornament'],
  },
};

const DEFAULT_THEME = PROMO_THEMES['box-navidad'];

/* Pop-up navideño con el detalle de una promo. Se usa desde el banner (clic) y como pop-up automático. */
export default function PromoModal({ promo, onClose }) {
  const t = useT();
  const closeRef = useRef(null);
  const theme = PROMO_THEMES[promo?.id] || DEFAULT_THEME;

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div
        className="popup-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="promo-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabecera festiva tipo toldo pastelero con festón */}
        <div className="popup-header">
          <button
            ref={closeRef}
            type="button"
            className="popup-close"
            aria-label={t("Cerrar")}
            onClick={onClose}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>

          <XmasIcon name={theme.topLeft} size={42} className="popup-hdr-icon popup-hdr-left" />
          <XmasIcon name={theme.topRight} size={40} className="popup-hdr-icon popup-hdr-right" />
          <XmasIcon name="sparkle" size={22} className="popup-hdr-sparkle popup-hdr-sparkle-1" />
          <XmasIcon name="star" size={18} className="popup-hdr-sparkle popup-hdr-sparkle-2" />

          <span className="popup-eyebrow">
            <XmasIcon name="holly" size={18} className="popup-eyebrow-icon" />
            <span>{t(promo.eyebrow)}</span>
          </span>
        </div>

        {/* Medallón central con ícono protagonista */}
        <div className="popup-medallion-wrap" aria-hidden="true">
          <div className="popup-medallion">
            <XmasIcon name={theme.hero} size={52} />
          </div>
        </div>

        {/* Cuerpo de la tarjeta */}
        <div className="popup-body">
          <XmasIcon name={theme.cornerLeft} size={30} className="popup-deco-corner popup-deco-left" />
          <XmasIcon name={theme.cornerRight} size={28} className="popup-deco-corner popup-deco-right" />

          <span className="popup-ribbon-badge">{t(theme.badge)}</span>

          <h2 id="promo-modal-title" className="popup-title">
            {t(promo.title)}
          </h2>

          <p className="popup-text">{t(promo.description)}</p>

          <div className="popup-divider" aria-hidden="true">
            <span className="popup-divider-line" />
            <div className="popup-divider-icons">
              {theme.footerIcons.map((iconName) => (
                <XmasIcon key={iconName} name={iconName} size={22} />
              ))}
            </div>
            <span className="popup-divider-line" />
          </div>

          <div className="popup-actions">
            {promo.to ? (
              <Link to={promo.to} className="btn btn-primary popup-cta" onClick={onClose}>
                {t(promo.cta)} →
              </Link>
            ) : (
              <a
                href={promo.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary popup-cta"
                onClick={onClose}
              >
                {t(promo.cta)} →
              </a>
            )}
            <button type="button" className="popup-later" onClick={onClose}>
              {t("Ahora no, gracias")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
