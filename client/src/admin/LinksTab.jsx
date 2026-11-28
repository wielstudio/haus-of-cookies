import { useEffect, useRef } from 'react';
import { GripVertical, Link2 } from 'lucide-react';
import { ICON, Switch } from './ui';
import { LINK_DEFS, UI_GROUPS } from '../content/siteContent';
import { moveInList, useDragReorder } from './useDragReorder';

/* Pestaña "Botones y enlaces" del editor visual:
   - Enlaces del sitio: la URL a la que lleva cada canal (WhatsApp, Instagram, PedidosYa…). Se usa en todos los botones.
   - Grupos de botones: ordenar con arrastrar y soltar y mostrar u ocultar cada uno. */
const fullOrder = (ui, group) => {
  const order = ui.order[group.id] || [];
  const rank = (id) => (order.includes(id) ? order.indexOf(id) : 1000);
  return group.items
    .map((it, i) => ({ it, i }))
    .sort((a, b) => rank(a.it.id) - rank(b.it.id) || a.i - b.i)
    .map(({ it }) => it);
};

function Group({ group, ui, update, selUi, onLink }) {
  const items = fullOrder(ui, group);
  const drag = useDragReorder((from, to) =>
    update((c) => {
      const ids = moveInList(fullOrder(c.ui, group), from, to).map((x) => x.id);
      return { ...c, ui: { ...c.ui, order: { ...c.ui.order, [group.id]: ids } } };
    })
  );
  const setHidden = (id, hidden) =>
    update((c) => {
      const h = { ...c.ui.hidden };
      if (hidden) h[`${group.id}.${id}`] = true;
      else delete h[`${group.id}.${id}`];
      return { ...c, ui: { ...c.ui, hidden: h } };
    });
  return (
    <section className="adm-card">
      <h2 className="adm-h3">{group.label}</h2>
      <ol className="adm-sort-list">
        {items.map((it, i) => {
          const hidden = Boolean(ui.hidden[`${group.id}.${it.id}`]);
          const active = selUi === `${group.id}.${it.id}`;
          return (
            <li key={it.id} className={`adm-sort-row ${drag.cls(i)} ${active ? 'adm-sort-flash' : ''}`} style={{ alignItems: 'center' }} {...drag.rowProps(i)}>
              <span className="adm-drag-handle" aria-label={`Arrastrar ${it.label}`} role="img" {...drag.handleProps(i)}>
                <GripVertical {...ICON} />
              </span>
              <span className={`adm-sort-text ${hidden ? 'adm-dimmed' : ''}`} style={{ flex: 1, padding: '8px 10px', minWidth: 0 }}>
                <strong>{it.label}</strong>
              </span>
              {it.link && (
                <button type="button" className="adm-icon-btn" aria-label={`Editar enlace de ${it.label}`} title="Editar enlace" onClick={() => onLink(it.link)}>
                  <Link2 {...ICON} />
                </button>
              )}
              <span style={{ padding: '0 8px' }}>
                <Switch checked={!hidden} onChange={(v) => setHidden(it.id, !v)} label={`Mostrar ${it.label}`} />
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export default function LinksTab({ content, update, selLink, selUi, onLink }) {
  const refs = useRef({});
  useEffect(() => {
    if (selLink && refs.current[selLink]) {
      refs.current[selLink].scrollIntoView({ block: 'center', behavior: 'smooth' });
      refs.current[selLink].focus();
    }
  }, [selLink]);

  return (
    <>
      <section className="adm-card">
        <h2 className="adm-h3">Enlaces del sitio</h2>
        <p className="adm-hint">Hacé clic en un botón del sitio para ir directo a su enlace. Cada enlace se usa en todos los botones de ese canal.</p>
        <div className="adm-form">
          {LINK_DEFS.map((d) => (
            <div key={d.key} className={`adm-field ${selLink === d.key ? 'adm-sort-flash' : ''}`} style={{ padding: selLink === d.key ? 6 : 0, borderRadius: 8 }}>
              <label htmlFor={`lnk-${d.key}`}>{d.label}</label>
              <input
                id={`lnk-${d.key}`}
                ref={(el) => {
                  refs.current[d.key] = el;
                }}
                className="adm-input"
                type="url"
                inputMode="url"
                placeholder="https://…"
                value={content.links[d.key] ?? ''}
                onChange={(e) => update((c) => ({ ...c, links: { ...c.links, [d.key]: e.target.value } }))}
              />
              {d.mock && <p className="adm-hint">Vacío o “#”: el botón muestra “Próximamente”.</p>}
            </div>
          ))}
        </div>
        <p className="adm-hint">El número de WhatsApp y el descuento se cambian en “Chat y WhatsApp”.</p>
      </section>

      {UI_GROUPS.map((g) => (
        <Group key={g.id} group={g} ui={content.ui} update={update} selUi={selUi} onLink={onLink} />
      ))}
    </>
  );
}
