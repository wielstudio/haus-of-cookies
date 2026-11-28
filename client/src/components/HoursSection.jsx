import { DAY_NAMES, HOURS_ORDER } from '../data/hausData';
import { useSiteContent } from '../content/siteContent';
import { slotText, useOpenStatus } from '../utils/openStatus';
import { useT } from '../i18n/I18nProvider';

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export default function HoursSection() {
  const t = useT();
  const { HOURS } = useSiteContent();
  const status = useOpenStatus();

  return (
    <section id="horarios" className="hours-section">
      <div className="container hours-layout">
        <div className="reveal">
          <span className="eyebrow">{t("Horarios")}</span>
          <h2 className="section-title">{t("¿Cuándo podés visitarnos?")}</h2>
          <p style={{ marginTop: '1rem', maxWidth: '38ch' }}>
            {t("Pasá por Haus of Cookies a retirar tus cookies recién horneadas, o pedí por delivery en nuestros horarios de atención.")}
          </p>

          <div className={`hours-status ${status.open ? 'is-open' : 'is-closed'}`} aria-live="polite">
            <span className="open-dot" aria-hidden="true" />
            <div>
              <strong>{status.label}</strong>
              <span>{status.open ? status.detail : status.detail}</span>
            </div>
          </div>
        </div>

        <div className="hours-card reveal">
          <ul className="hours-list">
            {HOURS_ORDER.map((d) => (
              <li key={d} className={`hours-row ${d === status.todayIdx ? 'is-today' : ''}`}>
                <span className="hours-day">
                  {cap(t(DAY_NAMES[d]))}
                  {d === status.todayIdx && <em>{t("Hoy")}</em>}
                </span>
                <span className="hours-leader" aria-hidden="true" />
                <span className={`hours-time ${HOURS[d] ? '' : 'is-off'}`}>{slotText(HOURS[d], t)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
