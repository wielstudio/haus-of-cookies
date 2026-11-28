import { useRef, useState } from 'react';
import { Image as ImageIcon, Trash2, Upload } from 'lucide-react';
import { EmptyState, ICON, useToast } from '../ui';
import * as store from '../adminStore';

export default function MediaPanel() {
  const toast = useToast();
  const [items, setItems] = useState(() => store.getMedia().filter((m) => m.kind !== 'pdf'));
  const [busy, setBusy] = useState(false);
  const inputRef = useRef(null);

  async function onFiles(e) {
    const files = [...e.target.files];
    e.target.value = '';
    setBusy(true);
    for (const file of files) {
      if (!file.type.startsWith('image/')) {
        toast('error', 'Archivo no válido', `${file.name} no es una imagen.`);
        continue;
      }
      try {
        const { dataUrl, width, height } = await store.fileToDataUrl(file);
        store.addMedia({ id: store.makeId('img'), name: file.name.replace(/\.[^.]+$/, ''), dataUrl, width, height, addedAt: new Date().toISOString() });
        toast('success', 'Imagen subida', file.name);
      } catch (err) {
        toast('error', 'No se pudo subir', err.message);
      }
    }
    setItems(store.getMedia().filter((m) => m.kind !== 'pdf'));
    setBusy(false);
  }

  const rename = (id, name) => {
    store.renameMedia(id, name);
    setItems(store.getMedia().filter((m) => m.kind !== 'pdf'));
  };
  const remove = (m) => {
    if (!window.confirm(`¿Eliminar “${m.name}”?`)) return;
    store.deleteMedia(m.id);
    setItems(store.getMedia().filter((m) => m.kind !== 'pdf'));
  };

  return (
    <div className="adm-panel">
      <p className="adm-lead">
        Biblioteca de imágenes de la demo. Se reducen a 900 px y quedan guardadas en este navegador (máximo {store.MAX_MEDIA}).
      </p>
      <div className="adm-upload">
        <input ref={inputRef} type="file" accept="image/*" multiple hidden onChange={onFiles} />
        <button type="button" className="adm-btn adm-btn-primary" disabled={busy} onClick={() => inputRef.current?.click()}>
          <Upload {...ICON} /> {busy ? 'Subiendo…' : 'Subir imágenes'}
        </button>
      </div>

      {items.length === 0 ? (
        <EmptyState icon={ImageIcon} title="Todavía no subiste imágenes." />
      ) : (
        <ul className="adm-media-grid">
          {items.map((m) => (
            <li key={m.id} className="adm-media-item">
              <img src={m.dataUrl} alt={m.name} loading="lazy" />
              <div className="adm-media-meta">
                <input className="adm-input" aria-label="Nombre de la imagen" defaultValue={m.name} maxLength={60} onBlur={(e) => e.target.value !== m.name && rename(m.id, e.target.value)} />
                <span className="adm-cell-sub">
                  {m.width}×{m.height}
                </span>
                <button type="button" className="adm-icon-btn" aria-label={`Eliminar ${m.name}`} onClick={() => remove(m)}>
                  <Trash2 {...ICON} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
