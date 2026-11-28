import { Plus, Trash2 } from 'lucide-react';
import { ICON, TextField } from '../ui';
import { makeId } from '../adminStore';
import { GripVertical } from 'lucide-react';
import { moveInList, useDragReorder } from '../useDragReorder';

export default function FaqsPanel({ content, update }) {
  const drag = useDragReorder((from, to) => update((c) => ({ ...c, faqs: moveInList(c.faqs, from, to) })));
  const patch = (id, data) => update((c) => ({ ...c, faqs: c.faqs.map((f) => (f.id === id ? { ...f, ...data } : f)) }));

  return (
    <div className="adm-panel">
      <p className="adm-lead">Preguntas y respuestas que se muestran en la sección “Preguntas Frecuentes” del sitio.</p>
      <div className="adm-toolbar">
        <span className="adm-muted">{content.faqs.length} preguntas</span>
        <button type="button" className="adm-btn adm-btn-primary" onClick={() => update((c) => ({ ...c, faqs: [...c.faqs, { id: makeId('faq'), question: '', answer: '' }] }))}>
          <Plus {...ICON} /> Nueva pregunta
        </button>
      </div>
      {content.faqs.map((f, i) => (
        <section key={f.id} className={`adm-card ${drag.cls(i)}`} {...drag.rowProps(i)}>
          <div className="adm-row-between">
            <span className="adm-drag-handle" role="img" aria-label="Arrastrar para reordenar" style={{ width: 24, border: 0 }} {...drag.handleProps(i)}>
              <GripVertical {...ICON} />
            </span>
            <h2 className="adm-h3" style={{ flex: 1 }}>Pregunta {i + 1}</h2>
            <button
              type="button"
              className="adm-icon-btn"
              aria-label={`Eliminar pregunta ${i + 1}`}
              onClick={() => window.confirm('¿Eliminar esta pregunta?') && update((c) => ({ ...c, faqs: c.faqs.filter((x) => x.id !== f.id) }))}
            >
              <Trash2 {...ICON} />
            </button>
          </div>
          <TextField label="Pregunta" value={f.question} onChange={(v) => patch(f.id, { question: v })} max={140} />
          <TextField label="Respuesta" value={f.answer} onChange={(v) => patch(f.id, { answer: v })} multiline rows={4} max={700} />
        </section>
      ))}
    </div>
  );
}
