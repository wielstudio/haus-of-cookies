import { useMenuViewer } from './MenuViewerContext';
import { useT } from '../i18n/I18nProvider';

/* Botón que abre el visor de menús a pantalla completa (el visor vive en <MenuViewer />, dentro del Layout).
   `docId` elige el menú: 'original' | 'full' | 'v3' (ver MENU_DOCS en hausData.js). */
export default function PdfButton({ className = 'btn btn-primary', label = 'Ver menú en PDF', docId = 'original' }) {
  const t = useT();
  const { open } = useMenuViewer();
  return (
    <button type="button" className={className} onClick={() => open(docId)}>
      {t(label)}
    </button>
  );
}
