import { useI18n } from '../i18n/I18nProvider';

/* Botón ES / EN: cambia el idioma de todo el sitio (se recuerda en este navegador). */
export default function LangToggle({ className = '' }) {
  const { lang, setLang, t } = useI18n();
  return (
    <div className={`lang-toggle ${className}`.trim()} role="group" aria-label={t('Cambiar idioma')}>
      {['es', 'en'].map((l) => (
        <button key={l} type="button" lang={l} aria-pressed={lang === l} onClick={() => setLang(l)}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
