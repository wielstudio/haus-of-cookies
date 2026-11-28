import { useEffect, useState } from 'react';
import { DAY_NAMES, HOURS_TIMEZONE } from '../data/hausData';
import { getSiteContent, useSiteContent } from '../content/siteContent';
import { useT } from '../i18n/I18nProvider';

const toMinutes = (t) => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/* Día de la semana (0 = domingo) y minutos del día en Buenos Aires,
   sin importar en qué zona horaria esté quien visita el sitio. */
function nowInStoreZone(date) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: HOURS_TIMEZONE,
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(date);
  const get = (type) => parts.find((p) => p.type === type).value;
  return {
    day: WEEKDAYS.indexOf(get('weekday')),
    minutes: Number(get('hour')) * 60 + Number(get('minute')),
  };
}

export const slotText = (slot, t = (s) => s) => (slot ? t('{a} a {b}', { a: slot[0], b: slot[1] }) : t('Cerrado'));

/* Estado actual del local según HOURS. */
export function getOpenStatus(date = new Date(), t = (s) => s) {
  const { HOURS } = getSiteContent();
  const { day, minutes } = nowInStoreZone(date);
  const today = HOURS[day];
  const open = Boolean(today) && minutes >= toMinutes(today[0]) && minutes < toMinutes(today[1]);

  if (open) {
    return {
      open: true,
      todayIdx: day,
      label: t('Abierto ahora'),
      slot: slotText(today, t),
      detail: t('hasta las {h}', { h: today[1] }),
    };
  }

  // Próxima apertura: hoy más tarde, o el próximo día con horario.
  let detail = t('sin horarios');
  if (today && minutes < toMinutes(today[0])) {
    detail = t('abre hoy a las {h}', { h: today[0] });
  } else {
    for (let i = 1; i <= 7; i += 1) {
      const d = (day + i) % 7;
      if (HOURS[d]) {
        detail = i === 1 ? t('abre mañana a las {h}', { h: HOURS[d][0] }) : t('abre el {d} a las {h}', { d: t(DAY_NAMES[d]), h: HOURS[d][0] });
        break;
      }
    }
  }
  return { open: false, todayIdx: day, label: t('Cerrado'), slot: slotText(today, t), detail };
}

/* Se recalcula cada 30 s para que cambie solo al abrir/cerrar. */
export function useOpenStatus() {
  const t = useT();
  const { HOURS } = useSiteContent(); // se recalcula si cambian los horarios
  const [status, setStatus] = useState(() => getOpenStatus(new Date(), t));
  useEffect(() => {
    setStatus(getOpenStatus(new Date(), t));
    const id = setInterval(() => setStatus(getOpenStatus(new Date(), t)), 30000);
    return () => clearInterval(id);
  }, [t, HOURS]);
  return status;
}
