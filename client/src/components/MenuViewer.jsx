import { useSiteContent } from '../content/siteContent';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useMenuViewer } from './MenuViewerContext';
import QrButton from './QrModal';
import { useT } from '../i18n/I18nProvider';

const ZOOMS = [1, 1.25, 1.5, 2, 3];
const PAD = 24; // margen interno del escenario (px)

/* Visor de menú tipo lector de PDF: pantalla completa debajo del nav del sitio, con índice a la izquierda. */
export default function MenuViewer() {
  const { MENU_DOCS } = useSiteContent();
  const t = useT();
  const { isOpen, doc, page, close, setDoc, setPage } = useMenuViewer();
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);
  const [zoomIdx, setZoomIdx] = useState(0);
  const [stage, setStage] = useState({ w: 0, h: 0 });
  const [top, setTop] = useState(72);
  const stageRef = useRef(null);
  const lastDoc = useRef(null);
  if (doc) lastDoc.current = doc; // mantiene el contenido mientras dura la animación de salida
  const shownDoc = doc || lastDoc.current;

  // montaje con transición de entrada / salida
  useEffect(() => {
    if (isOpen) {
      setMounted(true);
      const id = requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
      return () => cancelAnimationFrame(id);
    }
    setShown(false);
    const t = setTimeout(() => setMounted(false), 220);
    return () => clearTimeout(t);
  }, [isOpen]);

  // el visor empieza justo debajo del nav (que sigue visible)
  useLayoutEffect(() => {
    if (!mounted) return undefined;
    const header = document.querySelector('.site-header');
    if (!header) return undefined;
    const measure = () => setTop(Math.round(header.getBoundingClientRect().bottom));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(header);
    return () => ro.disconnect();
  }, [mounted]);

  // tamaño del escenario para calcular el "ajustar a pantalla"
  useLayoutEffect(() => {
    if (!mounted || !stageRef.current) return undefined;
    const el = stageRef.current;
    const measure = () => setStage({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [mounted, shownDoc?.id]);

  const total = shownDoc?.pages.length ?? 0;
  const go = (n) => {
    setPage(Math.min(total - 1, Math.max(0, n)));
    setZoomIdx(0);
    stageRef.current?.scrollTo({ top: 0, left: 0 });
  };
  const zoom = (d) => setZoomIdx((z) => Math.min(ZOOMS.length - 1, Math.max(0, z + d)));

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.target.closest?.('input, textarea')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight' || e.key === 'PageDown') go(page + 1);
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(page - 1);
      else if (e.key === '+' || e.key === '=') zoom(1);
      else if (e.key === '-') zoom(-1);
      else if (e.key === '0') setZoomIdx(0);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, page, total, close]);

  // precarga la página siguiente
  useEffect(() => {
    if (!isOpen || !doc || page >= total - 1) return;
    const img = new Image();
    img.src = doc.pages[page + 1].src;
  }, [isOpen, doc, page, total]);

  if (!mounted || !shownDoc) return null;
  const current = shownDoc.pages[Math.min(page, total - 1)];
  const ratio = current.width / current.height;
  const fitW = Math.max(120, Math.min(stage.w - PAD * 2, (stage.h - PAD * 2) * ratio));
  const imgW = Math.round(fitW * ZOOMS[zoomIdx]);

  return (
    <div className={`mview ${shown ? 'is-shown' : ''}`} style={{ top }} role="dialog" aria-modal="false" aria-label={t(shownDoc.title)}>
      <aside className="mview-index" aria-label={t("Índice del menú")}>
        <p className="mview-index-title">{t("Índice")}</p>

        <div className="mview-docs" role="group" aria-label={t("Elegir menú")}>
          {MENU_DOCS.map((d) => (
            <button key={d.id} type="button" className={`mview-doc ${d.id === shownDoc.id ? 'is-active' : ''}`} aria-pressed={d.id === shownDoc.id} onClick={() => setDoc(d.id)}>
              {t(d.navLabel)}
            </button>
          ))}
        </div>

        <ol className="mview-pages">
          {shownDoc.pages.map((p, i) => (
            <li key={p.src}>
              <button type="button" className={`mview-index-item ${i === page ? 'is-active' : ''}`} aria-current={i === page ? 'page' : undefined} onClick={() => go(i)}>
                <img src={p.src} alt="" loading="lazy" decoding="async" />
                <span className="mview-index-num">{i + 1}</span>
                <span className="mview-index-label">{t(p.label)}</span>
              </button>
            </li>
          ))}
        </ol>
      </aside>

      <section className="mview-main">
        <div className="mview-toolbar">
          <div className="mview-title">
            <strong>{t(shownDoc.title)}</strong>
            <span>
              {t(current.label)} · {t('página {n} de {total}', { n: page + 1, total })}
            </span>
          </div>

          <div className="mview-controls">
            <button type="button" className="mview-ico" aria-label={t("Página anterior")} disabled={page === 0} onClick={() => go(page - 1)}>
              ‹
            </button>
            <button type="button" className="mview-ico" aria-label={t("Página siguiente")} disabled={page === total - 1} onClick={() => go(page + 1)}>
              ›
            </button>
            <span className="mview-sep" aria-hidden="true" />
            <button type="button" className="mview-ico" aria-label={t("Alejar")} disabled={zoomIdx === 0} onClick={() => zoom(-1)}>
              −
            </button>
            <button type="button" className="mview-zoom" aria-label={t("Ajustar a la pantalla")} onClick={() => setZoomIdx(0)}>
              {zoomIdx === 0 ? t('Ajustar') : `${Math.round(ZOOMS[zoomIdx] * 100)}%`}
            </button>
            <button type="button" className="mview-ico" aria-label={t("Acercar")} disabled={zoomIdx === ZOOMS.length - 1} onClick={() => zoom(1)}>
              +
            </button>
          </div>

          <div className="mview-actions">
            <a href={shownDoc.pdfUrl} download={shownDoc.downloadName} className="mv-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3v12M7 11l5 5 5-5M5 20h14" />
              </svg>
              <span>{t("Descargar PDF")}</span>
            </a>
            <QrButton className="mv-btn" label="QR" />
            <a href={shownDoc.pdfUrl} target="_blank" rel="noopener noreferrer" className="mv-btn mv-btn-ghost">
              <span>{t("Abrir PDF")}</span>
            </a>
          </div>
        </div>

        <div className="mview-stage" ref={stageRef}>
          <img key={current.src} className="mview-page" src={current.src} width={imgW} height={Math.round(imgW / ratio)} style={{ width: imgW }} alt={`${t(shownDoc.title)}, ${t(current.label)}`} draggable={false} />
        </div>
      </section>
    </div>
  );
}
