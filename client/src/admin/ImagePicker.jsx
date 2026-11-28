import { useMemo, useRef, useState } from 'react';
import { Upload } from 'lucide-react';
import { Dialog, ICON, useToast } from './ui';
import * as store from './adminStore';
import { resolveSrc } from '../content/siteContent';

/* Elegir una foto: subir una nueva, usar una de la biblioteca del panel o reutilizar una que ya está en el sitio. */
export default function ImagePicker({ open, content, onClose, onPick }) {
  const toast = useToast();
  const inputRef = useRef(null);
  const [media, setMedia] = useState(() => store.getMedia().filter((m) => m.kind !== 'pdf'));
  const [busy, setBusy] = useState(false);

  const siteImages = useMemo(() => {
    const set = new Set();
    content.hero.forEach((h) => set.add(h.src));
    content.identity.forEach((i) => set.add(i.src));
    content.featured.forEach((f) => set.add(f.image));
    content.categories.forEach((c) => {
      if (c.image) set.add(c.image);
      c.items.forEach((i) => i.image && set.add(i.image));
    });
    return [...set].filter((s) => s && !s.startsWith('local:'));
  }, [content]);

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
        const { dataUrl, width, height } = await store.fileToDataUrl(file, 1400);
        const item = { id: store.makeId('img'), name: file.name.replace(/\.[^.]+$/, ''), dataUrl, width, height, addedAt: new Date().toISOString() };
        store.addMedia(item);
        setMedia(store.getMedia());
        onPick(`local:${item.id}`); // se usa enseguida
        return;
      } catch (err) {
        toast('error', 'No se pudo subir', err.message);
      } finally {
        setBusy(false);
      }
    }
    setBusy(false);
  }

  const tile = (src, label) => (
    <li key={src}>
      <button type="button" className="adm-media-pick" onClick={() => onPick(src)} style={{ border: '1px solid var(--adm-line)', borderRadius: 12, padding: 0, background: 'none', cursor: 'pointer', overflow: 'hidden', width: '100%' }}>
        <img src={resolveSrc(src, media)} alt={label} loading="lazy" style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', display: 'block' }} />
      </button>
    </li>
  );

  return (
    <Dialog open={open} wide title="Elegir una foto" onClose={onClose}>
      <div className="adm-form">
        <input ref={inputRef} type="file" accept="image/*" hidden onChange={onFiles} />
        <button type="button" className="adm-btn adm-btn-primary" style={{ justifySelf: 'start' }} disabled={busy} onClick={() => inputRef.current?.click()}>
          <Upload {...ICON} /> {busy ? 'Subiendo…' : 'Subir una foto nueva'}
        </button>

        {media.length > 0 && (
          <>
            <h3 className="adm-h3">Tu biblioteca</h3>
            <ul className="adm-media-grid adm-media-grid-pick">{media.map((m) => tile(`local:${m.id}`, m.name))}</ul>
          </>
        )}

        <h3 className="adm-h3">Fotos del sitio</h3>
        <ul className="adm-media-grid adm-media-grid-pick">{siteImages.map((s) => tile(s, 'Foto del sitio'))}</ul>
      </div>
    </Dialog>
  );
}
