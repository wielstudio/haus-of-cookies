import { GripVertical, MessageCircle, Plus, Trash2 } from 'lucide-react';
import { ICON, Switch, TextField } from '../ui';
import { makeId } from '../adminStore';
import { moveInList, useDragReorder } from '../useDragReorder';

/* Chat de ayuda (burbuja) y botón de WhatsApp: encendido, textos, respuestas propias, número y enlace. */
export default function ChatPanel({ content, update }) {
  const { chat, whatsapp, components } = content;
  const setChat = (patch) => update((c) => ({ ...c, chat: { ...c.chat, ...patch } }));
  const setWa = (patch) => update((c) => ({ ...c, whatsapp: { ...c.whatsapp, ...patch } }));
  const setComp = (id, v) => update((c) => ({ ...c, components: { ...c.components, [id]: v } }));

  const quickDrag = useDragReorder((f, t) => setChat({ quick: moveInList(chat.quick, f, t) }));
  const customDrag = useDragReorder((f, t) => setChat({ custom: moveInList(chat.custom, f, t) }));

  return (
    <div className="adm-panel">
      <section className="adm-card">
        <div className="adm-row-between">
          <h2 className="adm-h3">
            <MessageCircle {...ICON} /> Chat de ayuda
          </h2>
          <Switch checked={components.chat} onChange={(v) => setComp('chat', v)} label="Mostrar el chat en el sitio" />
        </div>
        <p className="adm-hint">Es la burbuja de abajo a la derecha. Responde sola con los datos del sitio (precios, horarios, envíos) y con las respuestas propias que cargues acá.</p>
        <div className={components.chat ? '' : 'adm-dimmed'}>
          <div className="adm-row-between" style={{ marginBottom: 10 }}>
            <span>Botón “Recorrido” (la galleta guía al cliente y le muestra cómo pedir)</span>
            <Switch checked={chat.tour !== false} onChange={(v) => setChat({ tour: v })} label="Mostrar el botón de recorrido" />
          </div>
          <div className="adm-grid-2">
            <TextField label="Nombre del asistente" value={chat.name} onChange={(v) => setChat({ name: v })} max={30} />
            <TextField label="Subtítulo" value={chat.subtitle} onChange={(v) => setChat({ subtitle: v })} max={50} />
          </div>
          <TextField label="Mensaje de bienvenida" value={chat.greeting} onChange={(v) => setChat({ greeting: v })} multiline rows={3} max={300} />
          <TextField
            label="Respuesta cuando no entiende la pregunta"
            value={chat.fallback}
            onChange={(v) => setChat({ fallback: v })}
            multiline
            rows={2}
            max={300}
            hint="Vacío: usa el mensaje por defecto, que deriva al WhatsApp."
          />
        </div>
      </section>

      <section className="adm-card">
        <div className="adm-row-between">
          <h2 className="adm-h3">Botones de respuesta rápida</h2>
          <button type="button" className="adm-btn adm-btn-ghost adm-btn-sm" onClick={() => setChat({ quick: [...chat.quick, 'Nueva pregunta'] })} disabled={chat.quick.length >= 8}>
            <Plus {...ICON} /> Agregar
          </button>
        </div>
        <p className="adm-hint">Atajos que se ven debajo de la conversación. Escribí algo que el chat sepa responder (precios, horarios, envíos…) o una palabra clave de tus respuestas propias.</p>
        <ol className="adm-sort-list">
          {chat.quick.map((q, i) => (
            <li key={i} className={`adm-sort-row ${quickDrag.cls(i)}`} style={{ alignItems: 'center', padding: 6, gap: 8 }} {...quickDrag.rowProps(i)}>
              <span className="adm-drag-handle" role="img" aria-label="Arrastrar" style={{ width: 24, border: 0 }} {...quickDrag.handleProps(i)}>
                <GripVertical {...ICON} />
              </span>
              <input
                className="adm-input"
                aria-label={`Respuesta rápida ${i + 1}`}
                value={q}
                maxLength={30}
                onChange={(e) => setChat({ quick: chat.quick.map((x, j) => (j === i ? e.target.value : x)) })}
              />
              <button type="button" className="adm-icon-btn" aria-label="Quitar" onClick={() => setChat({ quick: chat.quick.filter((_, j) => j !== i) })}>
                <Trash2 {...ICON} />
              </button>
            </li>
          ))}
        </ol>
      </section>

      <section className="adm-card">
        <div className="adm-row-between">
          <h2 className="adm-h3">Respuestas propias</h2>
          <button
            type="button"
            className="adm-btn adm-btn-primary adm-btn-sm"
            onClick={() => setChat({ custom: [...chat.custom, { id: makeId('qa'), keywords: '', answer: '' }] })}
          >
            <Plus {...ICON} /> Nueva respuesta
          </button>
        </div>
        <p className="adm-hint">Si el mensaje del cliente contiene alguna de las palabras clave (separadas por coma), el chat responde esto. Se evalúan antes que las respuestas automáticas.</p>
        {chat.custom.length === 0 && <p className="adm-muted">Todavía no cargaste ninguna.</p>}
        {chat.custom.map((q, i) => (
          <div key={q.id} className={`adm-card ${customDrag.cls(i)}`} {...customDrag.rowProps(i)}>
            <div className="adm-row-between">
              <span className="adm-drag-handle" role="img" aria-label="Arrastrar" style={{ width: 24, border: 0 }} {...customDrag.handleProps(i)}>
                <GripVertical {...ICON} />
              </span>
              <strong style={{ flex: 1 }}>Respuesta {i + 1}</strong>
              <button type="button" className="adm-icon-btn" aria-label={`Eliminar respuesta ${i + 1}`} onClick={() => setChat({ custom: chat.custom.filter((x) => x.id !== q.id) })}>
                <Trash2 {...ICON} />
              </button>
            </div>
            <TextField
              label="Palabras clave"
              value={q.keywords}
              placeholder="vegano, sin tacc, celíaco"
              onChange={(v) => setChat({ custom: chat.custom.map((x) => (x.id === q.id ? { ...x, keywords: v } : x)) })}
            />
            <TextField
              label="Respuesta"
              value={q.answer}
              multiline
              rows={3}
              max={500}
              onChange={(v) => setChat({ custom: chat.custom.map((x) => (x.id === q.id ? { ...x, answer: v } : x)) })}
            />
          </div>
        ))}
      </section>

      <section className="adm-card">
        <div className="adm-row-between">
          <h2 className="adm-h3">Botón flotante de WhatsApp</h2>
          <Switch checked={components.whatsapp} onChange={(v) => setComp('whatsapp', v)} label="Mostrar el botón flotante de WhatsApp" />
        </div>
        <p className="adm-hint">Es el botón verde de abajo a la derecha. Apagarlo no afecta a los otros botones de pedido del sitio.</p>
        <div className="adm-grid-2">
          <TextField label="Número (se muestra en los botones)" value={whatsapp.phone} onChange={(v) => setWa({ phone: v })} placeholder="+54 9 11 3051-5801" max={30} hint="También es el número al que llega el pedido del carrito." />
          <TextField label="Descuento por pedir directo" value={whatsapp.off} onChange={(v) => setWa({ off: v })} placeholder="30% OFF" max={30} hint="Vacío: no se muestra." />
        </div>
        <TextField
          label="Enlace de los botones de WhatsApp"
          value={content.links.whatsapp}
          onChange={(v) => update((c) => ({ ...c, links: { ...c.links, whatsapp: v } }))}
          placeholder="https://wa.me/5491130515801"
          hint="Catálogo de WhatsApp o un enlace wa.me directo. Se usa en todos los botones de pedido."
        />
      </section>
    </div>
  );
}
