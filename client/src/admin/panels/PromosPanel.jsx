import { useState } from 'react';
import { Copy, Megaphone, Pencil, Plus, Trash2 } from 'lucide-react';
import { Dialog, EmptyState, ICON, Switch, TextField } from '../ui';
import { makeId } from '../adminStore';
import ImagePicker from '../ImagePicker';
import { resolveSrc } from '../../content/siteContent';
import { GripVertical } from 'lucide-react';
import { moveInList, useDragReorder } from '../useDragReorder';

const blank = () => ({ id: makeId('promo'), active: true, eyebrow: '', banner: '', title: '', description: '', cta: 'Pedir por WhatsApp', link: '', seal: { big: '', small: '' } });

export default function PromosPanel({ content, update }) {
  const [editing, setEditing] = useState(null);
  const [isNew, setIsNew] = useState(false);
  const [error, setError] = useState('');
  const [picking, setPicking] = useState(false);

  const set = (key, value) => setEditing((p) => ({ ...p, [key]: value }));
  const drag = useDragReorder((from, to) => update((c) => ({ ...c, promos: moveInList(c.promos, from, to) })));

  function save() {
    if (!editing.title.trim() || !editing.banner.trim()) {
      setError('Completá el texto del banner y el título.');
      return;
    }
    update((c) => ({
      ...c,
      promos: isNew ? [...c.promos, editing] : c.promos.map((p) => (p.id === editing.id ? editing : p)),
    }));
    setEditing(null);
  }

  const toggle = (id, active) => update((c) => ({ ...c, promos: c.promos.map((p) => (p.id === id ? { ...p, active } : p)) }));
  const remove = (p) => {
    if (window.confirm(`¿Eliminar la promo “${p.banner}”?`)) update((c) => ({ ...c, promos: c.promos.filter((x) => x.id !== p.id) }));
  };
  const duplicate = (p) => update((c) => ({ ...c, promos: [...c.promos, { ...p, id: makeId('promo'), banner: `${p.banner} (copia)`, active: false }] }));
  const openNew = () => {
    setIsNew(true);
    setError('');
    setEditing(blank());
  };
  const openEdit = (p) => {
    setIsNew(false);
    setError('');
    setEditing({ ...p });
  };

  const active = content.promos.filter((p) => p.active).length;

  return (
    <div className="adm-panel">
      <p className="adm-lead">
        Arrastrá las filas para cambiar el orden en que rotan. Las promos activas rotan en el banner del sitio y se abren en un pop-up al hacer clic. Hay {active} activa{active === 1 ? '' : 's'} de {content.promos.length}.
      </p>
      <div className="adm-toolbar">
        <span />
        <button type="button" className="adm-btn adm-btn-primary" onClick={openNew}>
          <Plus {...ICON} /> Nueva promo
        </button>
      </div>

      {content.promos.length === 0 ? (
        <EmptyState icon={Megaphone} title="Todavía no hay promos." />
      ) : (
        <div className="adm-table-wrap">
          <table className="adm-table">
            <thead>
              <tr>
                <th scope="col">
                  <span className="adm-sr">Orden</span>
                </th>
                <th scope="col">Activa</th>
                <th scope="col">Banner</th>
                <th scope="col">Botón</th>
                <th scope="col">
                  <span className="adm-sr">Acciones</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {content.promos.map((p, i) => (
                <tr key={p.id} className={`${p.active ? '' : 'adm-dimmed'} ${drag.cls(i)}`} {...drag.rowProps(i)}>
                  <td style={{ width: 32 }}>
                    <span className="adm-drag-handle" role="img" aria-label="Arrastrar para reordenar" style={{ width: 24, border: 0 }} {...drag.handleProps(i)}>
                      <GripVertical {...ICON} />
                    </span>
                  </td>
                  <td>
                    <Switch checked={p.active} onChange={(v) => toggle(p.id, v)} label={`Activar ${p.banner}`} />
                  </td>
                  <td>
                    <strong>{p.banner}</strong>
                    <span className="adm-cell-sub">{p.eyebrow}</span>
                  </td>
                  <td className="adm-cell-sub">{p.cta}</td>
                  <td className="adm-row-actions">
                    <button type="button" className="adm-icon-btn" aria-label={`Editar ${p.banner}`} onClick={() => openEdit(p)}>
                      <Pencil {...ICON} />
                    </button>
                    <button type="button" className="adm-icon-btn" aria-label={`Duplicar ${p.banner}`} onClick={() => duplicate(p)}>
                      <Copy {...ICON} />
                    </button>
                    <button type="button" className="adm-icon-btn" aria-label={`Eliminar ${p.banner}`} onClick={() => remove(p)}>
                      <Trash2 {...ICON} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Dialog
        open={Boolean(editing)}
        wide
        title={isNew ? 'Nueva promo' : 'Editar promo'}
        onClose={() => setEditing(null)}
        footer={
          <>
            <button type="button" className="adm-btn adm-btn-secondary" onClick={() => setEditing(null)}>
              Cancelar
            </button>
            <button type="button" className="adm-btn adm-btn-primary" onClick={save}>
              Guardar
            </button>
          </>
        }
      >
        {editing && (
          <div className="adm-form">
            {error && (
              <p className="adm-field-error" role="alert">
                {error}
              </p>
            )}
            <TextField label="Texto del banner" value={editing.banner} onChange={(v) => set('banner', v)} max={90} hint="Frase corta que rota debajo del nav." />
            <TextField label="Etiqueta superior (pop-up)" value={editing.eyebrow} onChange={(v) => set('eyebrow', v)} max={40} />
            <TextField label="Título del pop-up" value={editing.title} onChange={(v) => set('title', v)} max={80} />
            <TextField label="Descripción" value={editing.description} onChange={(v) => set('description', v)} multiline rows={3} max={300} />
            <TextField label="Cucarda de la card: texto grande" value={editing.seal?.big || ''} onChange={(v) => set('seal', { ...editing.seal, big: v })} max={9} hint='Ej: "30%", "15%", "NAVIDAD". Vacío = sin cucarda.' />
            <TextField label="Cucarda de la card: texto chico" value={editing.seal?.small || ''} onChange={(v) => set('seal', { ...editing.seal, small: v })} max={18} hint='Ej: "OFF", "EDICIÓN LIMITADA".' />
            <div className="adm-field">
              <span className="adm-label">Foto de la card (carrusel de promos de la home)</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                {editing.image && <img src={resolveSrc(editing.image)} alt="" width="96" height="64" style={{ objectFit: 'cover', borderRadius: 10, background: '#eee' }} />}
                <button type="button" className="adm-btn adm-btn-secondary adm-btn-sm" onClick={() => setPicking(true)}>
                  Cambiar foto
                </button>
              </div>
            </div>
            <div className="adm-grid-2">
              <TextField label="Texto del botón" value={editing.cta} onChange={(v) => set('cta', v)} max={40} />
              <TextField label="Enlace" value={editing.link} onChange={(v) => set('link', v)} placeholder="https://… o /menu" />
            </div>
          </div>
        )}
      </Dialog>
      <ImagePicker open={picking} content={content} onClose={() => setPicking(false)} onPick={(src) => { set('image', src); setPicking(false); }} />
    </div>
  );
}
