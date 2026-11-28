import { useState } from 'react';
import { HardDrive, RotateCcw } from 'lucide-react';
import { Dialog, ICON } from './ui';
import { clearLocalData } from './adminStore';

// Cartel fijo en todo el panel: avisa que es una demo sin servidor y permite borrar los datos locales.
export default function TrialBanner() {
  const [confirming, setConfirming] = useState(false);

  function reset() {
    clearLocalData();
    window.location.reload();
  }

  return (
    <>
      <div className="adm-trial" role="note">
        <HardDrive {...ICON} />
        <p>
          <strong>Versión de prueba.</strong> No hay servidor ni base de datos: los cambios quedan solo en este navegador.
        </p>
        <button type="button" className="adm-btn adm-btn-sm adm-trial-reset" onClick={() => setConfirming(true)}>
          <RotateCcw size={14} strokeWidth={1.75} aria-hidden="true" /> Reiniciar demo
        </button>
      </div>
      <Dialog
        open={confirming}
        title="¿Reiniciar la demo?"
        onClose={() => setConfirming(false)}
        footer={
          <>
            <button type="button" className="adm-btn adm-btn-secondary" onClick={() => setConfirming(false)}>
              Cancelar
            </button>
            <button type="button" className="adm-btn adm-btn-danger" onClick={reset}>
              Sí, reiniciar
            </button>
          </>
        }
      >
        <p>Se borran todos los cambios, imágenes e historial guardados en este navegador y se vuelve al contenido original.</p>
      </Dialog>
    </>
  );
}
