import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { LINKS } from '../data/hausData';

const EXIT_MS = 240;

/* Botón que abre el menú en PDF dentro de un visor (iframe de Google Drive) sin salir del sitio. */
export default function PdfButton({ className = 'btn btn-primary', label = 'Ver menú en PDF' }) {
  const [mounted, setMounted] = useState(false); // en el DOM
  const [shown, setShown] = useState(false); // con la transición de entrada aplicada

  const open = () => {
    setMounted(true);
    requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
  };
  const close = () => {
    setShown(false);
    setTimeout(() => setMounted(false), EXIT_MS);
  };

  useEffect(() => {
    if (!mounted) return undefined;
    const onKey = (e) => e.key === 'Escape' && close();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [mounted]);

  const viewUrl = LINKS.menuPdf.replace('/preview', '/view');

  return (
    <>
      <button type="button" className={className} onClick={open}>
        {label}
      </button>

      {mounted &&
        createPortal(
          <div className={`pdf-overlay ${shown ? 'is-shown' : ''}`} onClick={close}>
            <div
              className="pdf-modal"
              role="dialog"
              aria-modal="true"
              aria-label="Menú en PDF"
              onClick={(e) => e.stopPropagation()}
            >
              <header className="pdf-head">
                <strong>Menú Haus of Cookies</strong>
                <div className="pdf-head-actions">
                  <a href={viewUrl} target="_blank" rel="noopener noreferrer" className="pdf-open">
                    Abrir en pestaña nueva
                  </a>
                  <button type="button" className="pdf-close" aria-label="Cerrar" onClick={close}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
                      <path d="M5 5l14 14M19 5L5 19" />
                    </svg>
                  </button>
                </div>
              </header>
              <iframe title="Menú Haus of Cookies en PDF" src={LINKS.menuPdf} allow="autoplay" />
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
