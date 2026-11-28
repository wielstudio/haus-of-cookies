import { DAY_NAMES, FAQS, HOURS, HOURS_ORDER, LINKS, LOCATION, MENU_CATEGORIES, PROMO_BANNER } from '../data/hausData';
import { getOpenStatus } from './openStatus';

/* Respuestas del chatbot (MOCK, sin IA ni backend): texto plano armado con los datos reales
   del sitio (precios, horarios, FAQs), más enlaces útiles. */

const norm = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const list = (arr) => (arr.length > 1 ? `${arr.slice(0, -1).join(', ')} y ${arr[arr.length - 1]}` : arr[0] || '');

/* Teléfono de WhatsApp tomado del enlace del catálogo: 5491130515801 -> +54 9 11 3051-5801 */
function phone() {
  const m = LINKS.whatsapp.match(/catalog\/(\d+)/);
  if (!m) return '';
  return m[1].replace(/^(\d{2})(\d)(\d{2})(\d{4})(\d{4})$/, '+$1 $2 $3 $4-$5');
}

const L = {
  menu: { label: 'Ver menú completo', to: '/menu' },
  menuPdf: { label: 'Ver menú en PDF', href: LINKS.menuPdf.replace('/preview', '/view') },
  recalenta: { label: 'Guía para recalentar', to: '/recalenta' },
  horarios: { label: 'Ver horarios', to: '/#horarios' },
  ubicacion: { label: 'Ver ubicación', to: '/#ubicacion' },
  faq: { label: 'Preguntas frecuentes', to: '/#preguntas-frecuentes' },
  whatsapp: { label: 'Escribir por WhatsApp', href: LINKS.whatsapp },
  pedidosYa: { label: 'Pedir por PedidosYa', href: LINKS.pedidosYa },
  mercadoPago: { label: 'Pedir por Mercado Pago', href: LINKS.mercadoPago },
  rappi: { label: 'Pedir por Rappi', href: LINKS.rappi },
  maps: { label: 'Abrir en Google Maps', href: LINKS.mapDirect },
};

function hoursText() {
  const bySlot = new Map();
  const off = [];
  HOURS_ORDER.forEach((d) => {
    if (!HOURS[d]) {
      off.push(DAY_NAMES[d]);
      return;
    }
    const key = `${HOURS[d][0]} a ${HOURS[d][1]}`;
    bySlot.set(key, [...(bySlot.get(key) || []), DAY_NAMES[d]]);
  });
  const lines = [...bySlot].map(([slot, days]) => `• ${cap(list(days))}: ${slot}`);
  if (off.length) lines.push(`• Cerrado: ${list(off)}`);
  const s = getOpenStatus();
  const now = s.open ? `Ahora estamos abiertos (${s.detail}).` : `Ahora estamos cerrados (${s.detail}).`;
  return `Nuestros horarios de atención:\n${lines.join('\n')}\n\n${now}`;
}

function menuText() {
  const lines = MENU_CATEGORIES.filter((c) => c.subtitle.includes('$')).map((c) => `• ${c.title}: ${c.subtitle}`);
  return `Estos son nuestros precios:\n${lines.join('\n')}\n\nTambién tenemos combos, café + cookie y bebidas en el menú completo.`;
}

/* Precios de una categoría por nombre (combos, cafés): "• Nombre: $precio" */
function categoryItemsText(titleRe, header) {
  const cat = MENU_CATEGORIES.find((c) => titleRe.test(c.title));
  if (!cat) return menuText();
  const lines = cat.items.map((i) => `• ${i.name}: ${i.price}`);
  return [header, ...lines].join('\n');
}

const promosText = () => ['Promos vigentes:', ...PROMO_BANNER.map((p) => `• ${p}`)].join('\n');

function flavorsText() {
  const lines = MENU_CATEGORIES.slice(0, 3).map((c) => `• ${c.title}: ${c.items.map((i) => i.name).join(', ')}`);
  return `Algunos de nuestros sabores:\n${lines.join('\n')}`;
}

const recalentarText = () =>
  'Para recalentar tus cookies:\n' +
  '• Airfryer (lo recomendado): unos 5 min entre 160°C y 180°C.\n' +
  '• Hornito eléctrico: unos 5 min a 180°C.\n' +
  '• Microondas: en intervalos de 10 seg (pueden perder crocancia).\n' +
  '• Si estaban en la heladera, dejalas 30-60 min afuera antes de calentarlas.';

const faqAnswer = (id) => FAQS.find((f) => f.id === id)?.answer;

const orderText = () =>
  `Podés pedir por estos canales:\n• WhatsApp: ${phone()}\n• PedidosYa\n• Rappi\n• Mercado Pago\nO pasá a retirar por el local, dentro de nuestro horario.`;

/* [regex sobre texto normalizado sin tildes, generador de respuesta]; el orden importa */
const INTENTS = [
  [/^(hola|buenas|buen dia|buenos dias|hey|que tal)\b/, () => ({ text: '¡Hola! Preguntame por precios, horarios, envíos o cómo recalentar tus cookies.' })],
  [/gracias|genial|perfecto|buenisimo/, () => ({ text: '¡De nada! Si necesitás algo más, acá estoy.' })],
  [/horario|abierto|abren|abrir|cierran|cerrado|a que hora|que dias|dias de atencion/, () => ({ text: hoursText(), links: [L.horarios] })],
  [/promo|descuento|oferta|gift|regalo|navid|% ?off/, () => ({ text: promosText(), links: [L.whatsapp, L.menu] })],
  [/combo|caja|para compartir/, () => ({ text: categoryItemsText(/combo/i, 'Nuestros combos:'), links: [L.menu, L.menuPdf] })],
  [/cafe|bebida|latte|capuch|cortado|espresso|mocaccino|americano/, () => ({ text: categoryItemsText(/caf[eé]s/i, 'Cafés y bebidas:'), links: [L.menu, L.menuPdf] })],
  [/precio|cuanto (sale|cuesta|vale)|cuesta|valor|costo|carta|menu|\$/, () => ({ text: menuText(), links: [L.menu, L.menuPdf] })],
  [/sabor|variedad|que (cookies|galletas) (hay|tienen)|opciones|tienen/, () => ({ text: flavorsText(), links: [L.menu] })],
  [/calentitas|salen calientes|tibias/, () => ({ text: faqAnswer('calentitas'), links: [L.recalenta] })],
  [/calent|airfryer|microondas|hornito|horno|heladera|guardar|conserv/, () => ({ text: recalentarText(), links: [L.recalenta] })],
  [/envio|delivery|domicilio|a casa|uber|rappi|cabify|moto/, () => ({ text: faqAnswer('envios') + ' Podés hacer tu pedido por cualquiera de estas plataformas:', links: [L.pedidosYa, L.rappi, L.mercadoPago, L.whatsapp] })],
  [/demora|tarda|cuanto tiempo|preparacion/, () => ({ text: faqAnswer('demora'), links: [L.faq] })],
  [/telefono|numero|contacto|llamar|celular|whats/, () => ({ text: `Nuestro WhatsApp es ${phone()}. Respondemos por ahí.`, links: [L.whatsapp] })],
  [/donde|direccion|ubicacion|local|mapa|llegar|queda/, () => ({ text: `Estamos en ${LOCATION.barrio}, ${LOCATION.city}, ${LOCATION.reference}. Podés retirar en el local dentro de nuestro horario.`, links: [L.maps, L.ubicacion] })],
  [/pedir|pedido|comprar|encargar|reserv|pago|pagar|pedidosya|mercado/, () => ({ text: orderText(), links: [L.whatsapp, L.pedidosYa, L.rappi, L.mercadoPago] })],
];

/* Último recurso: coincidencia de palabras con las preguntas frecuentes */
function faqByWords(t) {
  const words = new Set(t.split(/\W+/).filter((w) => w.length > 3));
  let best = null;
  let score = 0;
  FAQS.forEach((f) => {
    const s = norm(f.question)
      .split(/\W+/)
      .filter((w) => w.length > 3 && words.has(w)).length;
    if (s > score) {
      score = s;
      best = f;
    }
  });
  return best;
}

export function getReply(input) {
  const t = norm(input.trim());
  for (const [re, make] of INTENTS) {
    if (re.test(t)) return make();
  }
  const faq = faqByWords(t);
  if (faq) return { text: faq.answer, links: [L.faq] };
  return {
    text: `No tengo esa información, soy un asistente de prueba. Escribinos por WhatsApp (${phone()}) y te respondemos.`,
    links: [L.whatsapp, L.menu],
  };
}

export const QUICK_REPLIES = ['Precios', 'Horarios', 'Cómo recalentar', 'Envíos', 'Hacer un pedido', 'Dónde están'];
