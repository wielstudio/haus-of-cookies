import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { localizeDoc, useSiteContent } from '../content/siteContent';
import { useI18n } from '../i18n/I18nProvider';

/* Estado global del visor de menús (pantalla completa): lo abren los botones "Ver menú" y lo lee el nav del sitio. */
const MenuViewerContext = createContext(null);

export function MenuViewerProvider({ children }) {
  const { MENU_DOCS } = useSiteContent();
  const { lang } = useI18n();
  const [state, setState] = useState(null); // null = cerrado; { docId, page }

  const open = useCallback((docId = 'original', page = 0) => setState({ docId, page }), []);
  const close = useCallback(() => setState(null), []);
  const setDoc = useCallback((docId) => setState({ docId, page: 0 }), []);
  const setPage = useCallback((n) => setState((s) => (s ? { ...s, page: n } : s)), []);

  const value = useMemo(() => {
    const found = state ? MENU_DOCS.find((d) => d.id === state.docId) || MENU_DOCS[0] || null : null;
    const doc = localizeDoc(found, lang);
    return { isOpen: !!state, doc, page: state?.page ?? 0, open, close, setDoc, setPage };
  }, [state, open, close, setDoc, setPage, MENU_DOCS, lang]);

  return <MenuViewerContext.Provider value={value}>{children}</MenuViewerContext.Provider>;
}

export function useMenuViewer() {
  const ctx = useContext(MenuViewerContext);
  if (!ctx) throw new Error('useMenuViewer debe usarse dentro de <MenuViewerProvider>');
  return ctx;
}
