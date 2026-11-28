import { useState } from 'react';
import { History, RotateCcw } from 'lucide-react';
import { EmptyState, ICON, formatDate, useToast } from '../ui';
import * as store from '../adminStore';

export default function HistoryPanel({ onRestored }) {
  const toast = useToast();
  const [versions] = useState(store.getVersions);
  const currentVersion = store.getDraft().published?.version;

  function restore(v) {
    if (!window.confirm(`¿Volver a la versión del ${formatDate(v.publishedAt)}? Queda como borrador, sin publicar.`)) return;
    store.restoreVersion(v.id);
    onRestored();
    toast('success', 'Versión restaurada', 'Revisá los cambios y publicá cuando quieras.');
  }

  return (
    <div className="adm-panel">
      <p className="adm-lead">Cada vez que publicás se guarda una versión (hasta {store.MAX_VERSIONS}). Podés volver a cualquiera.</p>
      {versions.length === 0 ? (
        <EmptyState icon={History} title="Todavía no publicaste nada." />
      ) : (
        <div className="adm-table-wrap">
          <table className="adm-table">
            <thead>
              <tr>
                <th scope="col">Fecha</th>
                <th scope="col">Usuario</th>
                <th scope="col">Contenido</th>
                <th scope="col">
                  <span className="adm-sr">Acciones</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {versions.map((v) => (
                <tr key={v.id}>
                  <td className="adm-nowrap">
                    {formatDate(v.publishedAt)}
                    {v.version === currentVersion && <span className="adm-chip adm-chip-live"> Actual</span>}
                  </td>
                  <td>{v.publishedBy}</td>
                  <td className="adm-cell-sub">
                    {v.summary?.promos ?? 0} promos · {v.summary?.products ?? 0} productos · {v.summary?.faqs ?? 0} preguntas
                  </td>
                  <td className="adm-row-actions">
                    <button type="button" className="adm-btn adm-btn-ghost" onClick={() => restore(v)}>
                      <RotateCcw {...ICON} /> Restaurar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
