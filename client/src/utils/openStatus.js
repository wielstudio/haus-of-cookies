import { useEffect, useState } from 'react';
import { DAY_NAMES, HOURS, HOURS_TIMEZONE } from '../data/hausData';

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

export const slotText = (slot) => (slot ? `${slot[0]} a ${slot[1]}` : 'Cerrado');

/* Estado actual del local según HOURS. */
export function getOpenStatus(date = new Date()) {
  const { day, minutes } = nowInStoreZone(date);
  const today = HOURS[day];
  const open = Boolean(today) && minutes >= toMinutes(today[0]) && minutes < toMinutes(today[1]);

  if (open) {
    return {
      open: true,
      todayIdx: day,
      label: 'Abierto ahora',
      slot: slotText(today),
      detail: `hasta las ${today[1]}`,
    };
  }

  // Próxima apertura: hoy más tarde, o el próximo día con horario.
  let detail = 'sin horarios';
  if (today && minutes < toMinutes(today[0])) {
    detail = `abre hoy a las ${today[0]}`;
  } else {
    for (let i = 1; i <= 7; i += 1) {
      const d = (day + i) % 7;
      if (HOURS[d]) {
        detail = `abre ${i === 1 ? 'mañana' : `el ${DAY_NAMES[d]}`} a las ${HOURS[d][0]}`;
        break;
      }
    }
  }
  return { open: false, todayIdx: day, label: 'Cerrado', slot: slotText(today), detail };
}

/* Se recalcula cada 30 s para que cambie solo al abrir/cerrar. */
export function useOpenStatus() {
  const [status, setStatus] = useState(() => getOpenStatus());
  useEffect(() => {
    const id = setInterval(() => setStatus(getOpenStatus()), 30000);
    return () => clearInterval(id);
  }, []);
  return status;
}
