import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, FileText, GripVertical, ImagePlus, Plus, RotateCcw, Trash2, Upload } from 'lucide-react';
import { EmptyState, ICON, Switch, TextField, useToast } from '../ui';
import * as store from '../adminStore';
import { MENU_DOCS as ORIGINAL_DOCS } from '../../data/hausData';
import { resolveSrc } from '../../content/siteContent';
import { moveInList, useDragReorder } from '../useDragReorder';

const PDF_LIMIT = 2 * 1024 * 1024; // la demo guarda todo en el navegador: PDFs grandes mejor por enlace

const readAsDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = () => reject(new Error('No se pudo leer el archivo.'));
    r.readAsDataURL(file);
  });

/* Menús en PDF / imagen (Menú original, Full Menu V2, Menú V3): nombre, páginas, orden y PDF descargable.
   Cada página es una imagen: para cambiar un precio se sube la imagen nueva de esa página. */
export default function MenuDocsPanel({ content: raw, update }) {
  const content = { ...raw, menuDocs: raw.menuDocs || [] }; // por si el borrador es anterior a este panel
  const toast = useToast();
  const [docId, setDocId] = useState(content.menuDocs[0]?.id);
  const doc = content.menuDocs.find((d) => d.id === docId) || content.menuDocs[0];
  const pageInput = useRef(null);
  const pdfInput = useRef(null);
  const [target, setTarget] = useState(null); // id de página a reemplazar (null = agregar)
  const [busy, setBusy] = useState(false);
  const [pageIdx, setPageIdx] = useState(0);
  const [lang, setLang] = useState('es'); // versión que se edita: es | en

  const patchDoc = (patch) => update((c) => ({ ...c, menuDocs: c.menuDocs.map((d) => (d.id === doc.id ? { ...d, ...patch } : d)) }));
  const pagesKey = lang === 'en' ? 'pagesEn' : 'pages';
  const pdfKey = lang === 'en' ? 'pdfUrlEn' : 'pdfUrl';
  const pages = doc?.[pagesKey] || [];
  const pdfValue = doc?.[pdfKey] || '';
  const patchPage = (id, patch) => patchDoc({ [pagesKey]: pages.map((p) => (p.id === id ? { ...p, ...patch } : p)) });
  const drag = useDragReorder((from, to) => patchDoc({ [pagesKey]: moveInList(pages, from, to) }));

  if (!doc) return <EmptyState icon={FileText} title="No hay menús." />;

  async function onPageFile(e) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) return toast('error', 'Archivo no válido', 'Subí una imagen (JPG, PNG o WebP).');
    setBusy(true);
    try {
      const { dataUrl, width, height } = await store.fileToDataUrl(file, 1400);
      const item = { id: store.makeId('img'), name: file.name.replace(/\.[^.]+$/, ''), dataUrl, width, height, addedAt: new Date().toISOString() };
      store.addMedia(item);
      if (target) patchPage(target, { src: `local:${item.id}`, width, height });
      else patchDoc({ [pagesKey]: [...pages, { id: store.makeId('pg'), src: `local:${item.id}`, label: `Página ${pages.length + 1}`, width, height }] });
      toast('success', target ? 'Página reemplazada' : 'Página agregada');
    } catch (err) {
      toast('error', 'No se pudo subir', err.message);
    } finally {
      setBusy(false);
    }
    return undefined;
  }

  async function onPdfFile(e) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (file.type !== 'application/pdf') return toast('error', 'Archivo no válido', 'Subí un archivo PDF.');
    if (file.size > PDF_LIMIT) return toast('error', 'PDF demasiado grande', 'En la demo el máximo es 2 MB. Subilo a la nube y pegá el enlace abajo.');
    setBusy(true);
    try {
      const dataUrl = await readAsDataUrl(file);
      const item = { id: store.makeId('pdf'), kind: 'pdf', name: file.name, dataUrl, size: file.size, addedAt: new Date().toISOString() };
      store.addMedia(item);
      patchDoc({ [pdfKey]: `local:${item.id}`, [lang === 'en' ? 'pdfNameEn' : 'pdfName']: file.name });
      toast('success', 'PDF cargado', file.name);
    } catch (err) {
      toast('error', 'No se pudo subir', err.message);
    } finally {
      setBusy(false);
    }
    return undefined;
  }

  const original = ORIGINAL_DOCS.find((d) => d.id === doc.id);
  const restore = () => {
    if (!original || !window.confirm(`¿Volver “${doc.navLabel}” al contenido original? Se pierden las páginas y el PDF que cargaste.`)) return;
    patchDoc({ ...structuredClone(original), visible: true, pages: original.pages.map((pg) => ({ ...pg, id: store.makeId('pg') })), pagesEn: (original.pagesEn || []).map((pg) => ({ ...pg, id: store.makeId('pg') })), pdfUrlEn: original.pdfUrlEn || '' });
  };
  const usingUploadedPdf = String(pdfValue).startsWith('local:');

  const current = pages[Math.min(pageIdx, pages.length - 1)];

  return (
    <div className="adm-editor">
    <div className="adm-panel adm-editor-side" style={{ position: 'static', maxHeight: 'none', overflow: 'visible' }}>
      <p className="adm-lead">
        Los menús que se abren en el visor de pantalla completa (“Ver menú en PDF”, Full Menu, Menú V3). Cada página es una imagen: para cambiar un precio, reemplazá la imagen de esa página.
      </p>

      <div className="adm-segmented" role="group" aria-label="Menú">
        {content.menuDocs.map((d) => (
          <button key={d.id} type="button" aria-pressed={d.id === doc.id} onClick={() => setDocId(d.id)}>
            {d.navLabel}
          </button>
        ))}
      </div>

      <section className="adm-card">
        <div className="adm-row-between">
          <h2 className="adm-h3">Datos del menú</h2>
          <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className={doc.visible === false ? 'adm-dimmed' : ''}>Visible en el sitio</span>
            <Switch checked={doc.visible !== false} onChange={(v) => patchDoc({ visible: v })} label={`Mostrar ${doc.navLabel}`} />
          </span>
        </div>
        <div className="adm-grid-2">
          <TextField label="Nombre en el botón" value={doc.navLabel} onChange={(v) => patchDoc({ navLabel: v })} max={30} />
          <TextField label="Título del visor" value={doc.title} onChange={(v) => patchDoc({ title: v })} max={70} />
        </div>
        <TextField label="Nombre del archivo al descargar" value={doc.downloadName} onChange={(v) => patchDoc({ downloadName: v })} max={80} hint="Termina en .pdf" />
        {original && (
          <button type="button" className="adm-btn adm-btn-ghost adm-btn-sm" style={{ justifySelf: 'start' }} onClick={restore}>
            <RotateCcw {...ICON} /> Volver al contenido original
          </button>
        )}
      </section>

      <div className="adm-segmented" role="group" aria-label="Versión del menú que se edita">
        <button type="button" aria-pressed={lang === 'es'} onClick={() => { setLang('es'); setPageIdx(0); }}>
          Versión en español
        </button>
        <button type="button" aria-pressed={lang === 'en'} onClick={() => { setLang('en'); setPageIdx(0); }}>
          Versión en inglés
        </button>
      </div>
      {lang === 'en' && (
        <p className="adm-hint">
          Estas páginas y este PDF se muestran cuando el visitante elige inglés. {pages.length === 0 ? 'Todavía no hay: se muestra la versión en español.' : ''}
        </p>
      )}

      <section className="adm-card">
        <h2 className="adm-h3">PDF descargable{lang === 'en' ? ' (inglés)' : ''}</h2>
        <p className="adm-hint">Es el archivo que se descarga o abre desde los botones “Descargar PDF” y “Abrir PDF” del visor.</p>
        <input ref={pdfInput} type="file" accept="application/pdf" hidden onChange={onPdfFile} />
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          <button type="button" className="adm-btn adm-btn-secondary" disabled={busy} onClick={() => pdfInput.current?.click()}>
            <Upload {...ICON} /> Subir un PDF (máx. 2 MB)
          </button>
          {usingUploadedPdf && <span className="adm-chip adm-chip-live">Usando el PDF que subiste{(lang === 'en' ? doc.pdfNameEn : doc.pdfName) ? `: ${lang === 'en' ? doc.pdfNameEn : doc.pdfName}` : ''}</span>}
        </div>
        <TextField
          label="O pegar el enlace del PDF"
          value={usingUploadedPdf ? '' : pdfValue}
          onChange={(v) => patchDoc({ [pdfKey]: v })}
          placeholder="https://… o /menu/mi-menu.pdf"
          hint="Para PDFs pesados: subilo a la nube (Drive, etc.) y pegá el enlace."
        />
      </section>

      <section className="adm-card">
        <div className="adm-row-between">
          <h2 className="adm-h3">Páginas{lang === 'en' ? ' en inglés' : ''} ({pages.length})</h2>
          <button
            type="button"
            className="adm-btn adm-btn-primary adm-btn-sm"
            disabled={busy}
            onClick={() => {
              setTarget(null);
              pageInput.current?.click();
            }}
          >
            <Plus {...ICON} /> Agregar página
          </button>
        </div>
        <input ref={pageInput} type="file" accept="image/*" hidden onChange={onPageFile} />
        <p className="adm-hint">Arrastrá para reordenar. Usá imágenes del mismo tamaño que las originales para que se vean bien.</p>
        <ol className="adm-sort-list">
          {pages.map((pg, i) => (
            <li key={pg.id} className={`adm-sort-row ${drag.cls(i)}`} style={{ alignItems: 'center', gap: 10, padding: 8 }} {...drag.rowProps(i)}>
              <span className="adm-drag-handle" role="img" aria-label="Arrastrar para reordenar" style={{ width: 24, border: 0 }} {...drag.handleProps(i)}>
                <GripVertical {...ICON} />
              </span>
              <button type="button" onClick={() => setPageIdx(i)} aria-label={`Ver ${pg.label} en la vista previa`} style={{ padding: 0, border: 0, background: 'none', cursor: 'pointer' }}>
                <img src={resolveSrc(pg.src)} alt="" width="64" height="48" style={{ objectFit: 'cover', borderRadius: 8, background: '#eee', outline: i === pageIdx ? '2px solid var(--accent)' : 'none' }} />
              </button>
              <input className="adm-input" aria-label={`Nombre de la página ${i + 1}`} value={pg.label} maxLength={30} onChange={(e) => patchPage(pg.id, { label: e.target.value })} style={{ flex: 1, minWidth: 0 }} />
              <button
                type="button"
                className="adm-btn adm-btn-secondary adm-btn-sm"
                disabled={busy}
                onClick={() => {
                  setTarget(pg.id);
                  pageInput.current?.click();
                }}
              >
                <ImagePlus {...ICON} /> Reemplazar
              </button>
              <button
                type="button"
                className="adm-icon-btn"
                aria-label={`Quitar la página ${pg.label}`}
                disabled={lang === 'es' && pages.length <= 1}
                onClick={() => patchDoc({ [pagesKey]: pages.filter((x) => x.id !== pg.id) })}
              >
                <Trash2 {...ICON} />
              </button>
            </li>
          ))}
        </ol>
      </section>
    </div>

    <div className="adm-editor-preview" style={{ position: 'sticky', top: 'calc(var(--adm-trial-h) + 80px)', alignSelf: 'start' }}>
      <div className="adm-toolbar">
        <strong>Vista previa</strong>
        <span className="adm-muted">Así se ve en el visor del sitio</span>
      </div>
      <div className="adm-card" style={{ padding: 0, overflow: 'hidden', background: '#2a1a13' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '10px 14px', background: '#3a2116', color: '#fdf6ea' }}>
          <span style={{ minWidth: 0 }}>
            <strong style={{ display: 'block', fontSize: 14, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{doc.title}</strong>
            <span style={{ fontSize: 12, opacity: 0.8 }}>
              {current ? `${current.label} · página ${Math.min(pageIdx, pages.length - 1) + 1} de ${pages.length}` : 'Sin páginas'}
            </span>
          </span>
          <span style={{ display: 'flex', gap: 6 }}>
            <button type="button" className="adm-icon-btn" style={{ color: 'inherit' }} aria-label="Página anterior" disabled={pageIdx <= 0} onClick={() => setPageIdx((i) => Math.max(0, i - 1))}>
              <ChevronLeft {...ICON} />
            </button>
            <button type="button" className="adm-icon-btn" style={{ color: 'inherit' }} aria-label="Página siguiente" disabled={pageIdx >= pages.length - 1} onClick={() => setPageIdx((i) => Math.min(pages.length - 1, i + 1))}>
              <ChevronRight {...ICON} />
            </button>
          </span>
        </div>
        <div style={{ display: 'grid', placeItems: 'center', padding: 16, maxHeight: 'calc(100vh - 360px)', minHeight: 320, overflow: 'auto' }}>
          {current ? (
            <img src={resolveSrc(current.src)} alt={`${doc.title}, ${current.label}`} style={{ maxWidth: '100%', maxHeight: 'calc(100vh - 400px)', objectFit: 'contain', borderRadius: 6, boxShadow: '0 6px 24px rgba(0,0,0,0.4)' }} />
          ) : (
            <span style={{ color: '#fdf6ea' }}>Agregá una página para verla acá.</span>
          )}
        </div>
        <div style={{ display: 'flex', gap: 8, padding: '10px 14px', overflowX: 'auto', background: '#3a2116' }}>
          {pages.map((pg, i) => (
            <button
              key={pg.id}
              type="button"
              onClick={() => setPageIdx(i)}
              aria-label={`Ver ${pg.label}`}
              aria-current={i === pageIdx ? 'true' : undefined}
              style={{ flex: 'none', padding: 0, border: i === pageIdx ? '2px solid #f6dfa4' : '2px solid transparent', borderRadius: 6, background: 'none', cursor: 'pointer', opacity: i === pageIdx ? 1 : 0.65 }}
            >
              <img src={resolveSrc(pg.src)} alt="" width="48" height="64" style={{ display: 'block', objectFit: 'cover', borderRadius: 4 }} />
            </button>
          ))}
        </div>
      </div>
      <p className="adm-hint">
        {doc.visible === false ? 'Este menú está oculto: no aparece en el sitio.' : 'PDF: '}
        {doc.visible !== false && (String(pdfValue).startsWith('local:') ? 'archivo subido' : pdfValue || 'sin PDF')}
      </p>
    </div>
    </div>
  );
}
