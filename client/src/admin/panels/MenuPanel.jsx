import { useState } from 'react';
import { Pencil, Plus, Trash2, UtensilsCrossed } from 'lucide-react';
import { Dialog, EmptyState, ICON, Switch, TextField } from '../ui';
import { makeId } from '../adminStore';
import { GripVertical } from 'lucide-react';
import { moveInList, useDragReorder } from '../useDragReorder';

const blankItem = () => ({ id: makeId('item'), name: '', description: '', meta: '', price: '$', visible: true });

export default function MenuPanel({ content, update }) {
  const [catId, setCatId] = useState(content.categories[0]?.id);
  const [editing, setEditing] = useState(null);
  const [isNew, setIsNew] = useState(false);
  const [error, setError] = useState('');
  const cat = content.categories.find((c) => c.id === catId) || content.categories[0];

  const patchCat = (patch) => update((c) => ({ ...c, categories: c.categories.map((x) => (x.id === cat.id ? { ...x, ...patch } : x)) }));
  const patchItems = (fn) => patchCat({ items: fn(cat.items) });
  const set = (key, value) => setEditing((i) => ({ ...i, [key]: value }));
  const drag = useDragReorder((from, to) => patchItems((items) => moveInList(items, from, to)));

  function save() {
    if (!editing.name.trim()) return setError('El producto necesita un nombre.');
    if (!/\d/.test(editing.price)) return setError('Ingresá un precio, por ejemplo $5500.');
    patchItems((items) => (isNew ? [...items, editing] : items.map((i) => (i.id === editing.id ? editing : i))));
    setEditing(null);
    return undefined;
  }

  const remove = (item) => {
    if (window.confirm(`¿Eliminar “${item.name}”?`)) patchItems((items) => items.filter((i) => i.id !== item.id));
  };

  if (!cat) return <EmptyState icon={UtensilsCrossed} title="No hay categorías." />;

  return (
    <div className="adm-panel">
      <p className="adm-lead">Editá productos, precios y descripciones de cada categoría del menú. Arrastrá para reordenar los productos. Podés ocultar uno sin borrarlo.</p>

      <div className="adm-segmented" role="group" aria-label="Categoría">
        {content.categories.map((c) => (
          <button key={c.id} type="button" aria-pressed={c.id === cat.id} onClick={() => setCatId(c.id)}>
            {c.title}
          </button>
        ))}
      </div>

      <section className="adm-card">
        <div className="adm-grid-2">
          <TextField label="Nombre de la categoría" value={cat.title} onChange={(v) => patchCat({ title: v })} max={60} />
          <TextField label="Subtítulo / resumen de precios" value={cat.subtitle} onChange={(v) => patchCat({ subtitle: v })} max={90} />
        </div>
      </section>

      <div className="adm-toolbar">
        <span className="adm-muted">{cat.items.length} productos</span>
        <button
          type="button"
          className="adm-btn adm-btn-primary"
          onClick={() => {
            setIsNew(true);
            setError('');
            setEditing(blankItem());
          }}
        >
          <Plus {...ICON} /> Nuevo producto
        </button>
      </div>

      <div className="adm-table-wrap">
        <table className="adm-table">
          <thead>
            <tr>
              <th scope="col">
                <span className="adm-sr">Orden</span>
              </th>
              <th scope="col">Visible</th>
              <th scope="col">Producto</th>
              <th scope="col">Precio</th>
              <th scope="col">
                <span className="adm-sr">Acciones</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {cat.items.map((item, i) => (
              <tr key={item.id} className={`${item.visible ? '' : 'adm-dimmed'} ${drag.cls(i)}`} {...drag.rowProps(i)}>
                <td style={{ width: 32 }}>
                  <span className="adm-drag-handle" role="img" aria-label="Arrastrar para reordenar" style={{ width: 24, border: 0 }} {...drag.handleProps(i)}>
                    <GripVertical {...ICON} />
                  </span>
                </td>
                <td>
                  <Switch checked={item.visible} onChange={(v) => patchItems((items) => items.map((i) => (i.id === item.id ? { ...i, visible: v } : i)))} label={`Mostrar ${item.name}`} />
                </td>
                <td>
                  <strong>{item.name}</strong>
                  {item.meta && <span className="adm-cell-sub"> · {item.meta}</span>}
                  {item.description && <span className="adm-cell-sub">{item.description}</span>}
                </td>
                <td className="adm-nowrap">
                  <input
                    className="adm-input"
                    style={{ width: 96 }}
                    aria-label={`Precio de ${item.name}`}
                    value={item.price}
                    onChange={(e) => patchItems((items) => items.map((i) => (i.id === item.id ? { ...i, price: e.target.value } : i)))}
                  />
                </td>
                <td className="adm-row-actions">
                  <button
                    type="button"
                    className="adm-icon-btn"
                    aria-label={`Editar ${item.name}`}
                    onClick={() => {
                      setIsNew(false);
                      setError('');
                      setEditing({ ...item });
                    }}
                  >
                    <Pencil {...ICON} />
                  </button>
                  <button type="button" className="adm-icon-btn" aria-label={`Eliminar ${item.name}`} onClick={() => remove(item)}>
                    <Trash2 {...ICON} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog
        open={Boolean(editing)}
        title={isNew ? 'Nuevo producto' : 'Editar producto'}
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
            <TextField label="Nombre" value={editing.name} onChange={(v) => set('name', v)} max={60} />
            <TextField label="Descripción" value={editing.description} onChange={(v) => set('description', v)} multiline rows={3} max={220} />
            <div className="adm-grid-2">
              <TextField label="Detalle (peso, tipo…)" value={editing.meta} onChange={(v) => set('meta', v)} max={40} placeholder="140/145gr" />
              <TextField label="Precio" value={editing.price} onChange={(v) => set('price', v)} max={14} />
            </div>
            <TextField label="Subtítulo del grupo (opcional)" value={editing.group || ''} onChange={(v) => set('group', v)} max={30} placeholder="Cafetería" hint="Los productos seguidos con el mismo subtítulo se agrupan bajo un título (por ejemplo Cafetería / Bebidas)." />
          </div>
        )}
      </Dialog>
    </div>
  );
}
