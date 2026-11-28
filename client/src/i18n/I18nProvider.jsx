import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import en from './en';
import { useSiteContent } from '../content/siteContent';

/* Idioma del sitio. El texto base está en español (en el código y en hausData.js);
   `t('texto en español')` devuelve la versión en inglés de i18n/en.js si el idioma es EN.
   Si falta la traducción, se muestra el español (nunca queda vacío). */
const KEY = 'hoc-lang';
const I18nContext = createContext({ lang: 'es', setLang: () => {}, t: (s) => s, locale: 'es-AR' });

function initialLang() {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === 'es' || saved === 'en') return saved;
  } catch {
    /* sin storage */
  }
  return 'es';
}

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(initialLang);
  const { texts } = useSiteContent(); // textos editados desde el panel

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(KEY, lang);
    } catch {
      /* sin storage */
    }
  }, [lang]);

  const t = useCallback(
    (text, vars) => {
      if (typeof text !== 'string') return text;
      let out = lang === 'en' ? texts.en[text] ?? en[text] ?? text : texts.es[text] ?? text;
      if (vars) Object.entries(vars).forEach(([k, v]) => (out = out.replaceAll(`{${k}}`, v)));
      return out;
    },
    [lang, texts]
  );

  const value = useMemo(
    () => ({ lang, setLang: setLangState, t, locale: lang === 'en' ? 'en-US' : 'es-AR' }),
    [lang, t]
  );
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export const useI18n = () => useContext(I18nContext);
export const useT = () => useContext(I18nContext).t;
