import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { MENU_URL } from '../data/hausData';
import { QrIcon } from './Icons';
import { useT } from '../i18n/I18nProvider';

const EXIT_MS = 240;

function download(href, filename) {
  const a = document.createElement('a');
  a.href = href;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

/* Ventana con el QR del menú: se ve en pantalla y se descarga como PNG (para imprimir/compartir) o SVG. */
export function QrModal({ onClose }) {
  const t = useT();
  const [shown, setShown] = useState(false);
  const [png, setPng] = useState('');
  const [svg, setSvg] = useState('');

  // el generador de QR se descarga recién al abrir este modal
  useEffect(() => {
    let cancelled = false;
    import('qrcode').then((mod) => {
      const QR = mod.default || mod;
      const colors = { dark: '#3A2116', light: '#FFFFFF' };
      QR.toDataURL(MENU_URL, { width: 1024, margin: 2, errorCorrectionLevel: 'M', color: colors }).then(
        (u) => !cancelled && setPng(u)
      );
      QR.toString(MENU_URL, { type: 'svg', margin: 2, errorCorrectionLevel: 'M', color: colors }).then(
        (x) => !cancelled && setSvg(x)
      );
    });
    requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
    return () => {
      cancelled = true;
    };
  }, []);

  const close = () => {
    setShown(false);
    setTimeout(onClose, EXIT_MS);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        close();
      }
    };
    document.addEventListener('keydown', onKey, true);
    return () => document.removeEventListener('keydown', onKey, true);
  }, []);

  const downloadSvg = () => {
    const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
    download(url, 'qr-menu-haus-of-cookies.svg');
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return createPortal(
    <div className={`qr-overlay ${shown ? 'is-shown' : ''}`} onClick={close}>
      <div className="qr-modal" role="dialog" aria-modal="true" aria-label={t("Código QR del menú")} onClick={(e) => e.stopPropagation()}>
        <button type="button" className="qr-close" aria-label={t("Cerrar")} onClick={close}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>
        <span className="popup-eyebrow">{t("Menú online")}</span>
        <h2 className="qr-title">{t("Escaneá y mirá el menú")}</h2>
        <div className="qr-card">
          {png ? <img src={png} alt={t("Código QR que abre el menú de Haus of Cookies")} width="260" height="260" /> : <div className="qr-loading" />}
        </div>
        <p className="qr-url">{MENU_URL.replace('https://', '')}</p>
        <div className="qr-actions">
          <button type="button" className="btn btn-primary" disabled={!png} onClick={() => download(png, 'qr-menu-haus-of-cookies.png')}>
            {t("Descargar PNG")}
          </button>
          <button type="button" className="btn btn-cream" disabled={!svg} onClick={downloadSvg}>
            {t("Descargar SVG")}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

/* Botón con ícono de QR que abre el modal. */
export default function QrButton({ className = 'btn btn-cream', label = 'Ver QR', iconOnly = false }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className={`${className} qr-trigger ${iconOnly ? 'is-icon-only' : ''}`.trim()}
        aria-label={t("Ver y descargar el código QR del menú")}
        title={t("Código QR del menú")}
        onClick={() => setOpen(true)}
      >
        <QrIcon size={20} />
        {!iconOnly && t(label)}
      </button>
      {open && <QrModal onClose={() => setOpen(false)} />}
    </>
  );
}
