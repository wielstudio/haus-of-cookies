import { DAY_NAMES } from '../../data/hausData';
import { Switch } from '../ui';

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export default function HoursPanel({ content, update }) {
  const patch = (day, data) => update((c) => ({ ...c, hours: c.hours.map((h) => (h.day === day ? { ...h, ...data } : h)) }));

  return (
    <div className="adm-panel">
      <p className="adm-lead">Horario de atención de la semana (hora de Buenos Aires). Con el interruptor apagado, el día figura como cerrado.</p>
      <div className="adm-table-wrap">
        <table className="adm-table">
          <thead>
            <tr>
              <th scope="col">Abierto</th>
              <th scope="col">Día</th>
              <th scope="col">Desde</th>
              <th scope="col">Hasta</th>
            </tr>
          </thead>
          <tbody>
            {content.hours.map((h) => (
              <tr key={h.day} className={h.open ? '' : 'adm-dimmed'}>
                <td>
                  <Switch checked={h.open} onChange={(v) => patch(h.day, { open: v })} label={`${cap(DAY_NAMES[h.day])} abierto`} />
                </td>
                <td>
                  <strong>{cap(DAY_NAMES[h.day])}</strong>
                </td>
                <td>
                  <input type="time" className="adm-input" aria-label={`${DAY_NAMES[h.day]}: apertura`} disabled={!h.open} value={h.from} onChange={(e) => patch(h.day, { from: e.target.value })} />
                </td>
                <td>
                  <input type="time" className="adm-input" aria-label={`${DAY_NAMES[h.day]}: cierre`} disabled={!h.open} value={h.to} onChange={(e) => patch(h.day, { to: e.target.value })} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
