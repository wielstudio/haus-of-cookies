import { DAY_NAMES, HOURS_ORDER, LOCATION } from '../data/hausData';
import { getSiteContent } from '../content/siteContent';
import { getOpenStatus } from './openStatus';
const C = () => getSiteContent();

/* Respuestas del chatbot (MOCK, sin IA ni backend): texto plano armado con los datos reales
   del sitio (precios, horarios, FAQs), más enlaces útiles. */

/* t del idioma activo (lo fija getReply) */
let T = (s) => s;

const norm = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const list = (arr) => (arr.length > 1 ? `${arr.slice(0, -1).join(', ')} ${T('y')} ${arr[arr.length - 1]}` : arr[0] || '');

/* Teléfono de WhatsApp (el que se configura en el panel) */
const phone = () => C().WHATSAPP_PHONE;

const links = () => {
  const { LINKS } = C();
  return {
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
};
const L = new Proxy({}, { get: (_t, k) => links()[k] });

function hoursText() {
  const bySlot = new Map();
  const off = [];
  HOURS_ORDER.forEach((d) => {
    if (!C().HOURS[d]) {
      off.push(T(DAY_NAMES[d]));
      return;
    }
    const key = T('{a} a {b}', { a: C().HOURS[d][0], b: C().HOURS[d][1] });
    bySlot.set(key, [...(bySlot.get(key) || []), T(DAY_NAMES[d])]);
  });
  const lines = [...bySlot].map(([slot, days]) => `• ${cap(list(days))}: ${slot}`);
  if (off.length) lines.push(`• ${T('Cerrado')}: ${list(off)}`);
  const s = getOpenStatus(new Date(), T);
  const now = s.open ? T('Ahora estamos abiertos ({d}).', { d: s.detail }) : T('Ahora estamos cerrados ({d}).', { d: s.detail });
  return `${T('Nuestros horarios de atención:')}\n${lines.join('\n')}\n\n${now}`;
}

function menuText() {
  const lines = C().MENU_CATEGORIES.filter((c) => c.subtitle.includes('$')).map((c) => `• ${T(c.title)}: ${T(c.subtitle)}`);
  return `${T('Estos son nuestros precios:')}\n${lines.join('\n')}\n\n${T('También tenemos combos, café + cookie y bebidas en el menú completo.')}`;
}

/* Precios de una categoría por nombre (combos, cafés): "• Nombre: $precio" */
function categoryItemsText(titleRe, header) {
  const cat = C().MENU_CATEGORIES.find((c) => titleRe.test(c.title));
  if (!cat) return menuText();
  const lines = cat.items.map((i) => `• ${T(i.name)}: ${i.price}`);
  return [T(header), ...lines].join('\n');
}

const promosText = () => [T('Promos vigentes:'), ...C().PROMO_BANNER.map((p) => `• ${T(p)}`)].join('\n');

function flavorsText() {
  const lines = C().MENU_CATEGORIES.slice(0, 3).map((c) => `• ${T(c.title)}: ${c.items.map((i) => T(i.name)).join(', ')}`);
  return `${T('Algunos de nuestros sabores:')}\n${lines.join('\n')}`;
}

const recalentarText = () =>
  T(
    'Para recalentar tus cookies:\n• Airfryer (lo recomendado): unos 5 min entre 160°C y 180°C.\n• Hornito eléctrico: unos 5 min a 180°C.\n• Microondas: en intervalos de 10 seg (pueden perder crocancia).\n• Si estaban en la heladera, dejalas 30-60 min afuera antes de calentarlas.'
  );

const faqAnswer = (id) => T(C().FAQS.find((f) => f.id === id)?.answer);

const orderText = () =>
  T('Podés pedir por estos canales:\n• WhatsApp: {phone}\n• PedidosYa\n• Rappi\n• Mercado Pago\nO pasá a retirar por el local, dentro de nuestro horario.', { phone: phone() });

/* [regex sobre texto normalizado sin tildes, generador de respuesta]; el orden importa */
const INTENTS = [
  [/^(hi|hello|hola|buenas|buen dia|buenos dias|hey|que tal)\b/, () => ({ text: T('¡Hola! Preguntame por precios, horarios, envíos o cómo recalentar tus cookies.') })],
  [/thanks|thank|gracias|genial|perfecto|buenisimo/, () => ({ text: T('¡De nada! Si necesitás algo más, acá estoy.') })],
  [/horario|hours|open|close|abierto|abren|abrir|cierran|cerrado|a que hora|que dias|dias de atencion/, () => ({ text: hoursText(), links: [L.horarios] })],
  [/promo|discount|deal|descuento|oferta|gift|regalo|navid|% ?off/, () => ({ text: promosText(), links: [L.whatsapp, L.menu] })],
  [/combo|caja|para compartir/, () => ({ text: categoryItemsText(/combo/i, 'Nuestros combos:'), links: [L.menu, L.menuPdf] })],
  [/cafe|bebida|latte|capuch|cortado|espresso|mocaccino|americano/, () => ({ text: categoryItemsText(/caf[eé]s/i, 'Cafés y bebidas:'), links: [L.menu, L.menuPdf] })],
  [/price|cost|how much|precio|cuanto (sale|cuesta|vale)|cuesta|valor|costo|carta|menu|\$/, () => ({ text: menuText(), links: [L.menu, L.menuPdf] })],
  [/flavor|flavour|sabor|variedad|que (cookies|galletas) (hay|tienen)|opciones|tienen/, () => ({ text: flavorsText(), links: [L.menu] })],
  [/calentitas|salen calientes|tibias/, () => ({ text: faqAnswer('calentitas'), links: [L.recalenta] })],
  [/reheat|warm|calent|airfryer|microondas|hornito|horno|heladera|guardar|conserv/, () => ({ text: recalentarText(), links: [L.recalenta] })],
  [/envio|deliver|delivery|domicilio|a casa|uber|rappi|cabify|moto/, () => ({ text: faqAnswer('envios') + ' ' + T('Podés hacer tu pedido por cualquiera de estas plataformas:'), links: [L.pedidosYa, L.rappi, L.mercadoPago, L.whatsapp] })],
  [/demora|tarda|cuanto tiempo|preparacion/, () => ({ text: faqAnswer('demora'), links: [L.faq] })],
  [/phone|contact|telefono|numero|contacto|llamar|celular|whats/, () => ({ text: T('Nuestro WhatsApp es {phone}. Respondemos por ahí.', { phone: phone() }), links: [L.whatsapp] })],
  [/where|address|location|donde|direccion|ubicacion|local|mapa|llegar|queda/, () => ({ text: T('Estamos en {street}, {barrio}, {city}, {ref}. Podés retirar en el local dentro de nuestro horario.', { street: LOCATION.street, barrio: LOCATION.barrio, city: LOCATION.city, ref: T(LOCATION.reference) }), links: [L.maps, L.ubicacion] })],
  [/order|pedir|pedido|comprar|encargar|reserv|pago|pagar|pedidosya|mercado/, () => ({ text: orderText(), links: [L.whatsapp, L.pedidosYa, L.rappi, L.mercadoPago] })],
];

/* Último recurso: coincidencia de palabras con las preguntas frecuentes */
function faqByWords(t) {
  const words = new Set(t.split(/\W+/).filter((w) => w.length > 3));
  let best = null;
  let score = 0;
  C().FAQS.forEach((f) => {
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

export function getReply(input, tr = (s) => s) {
  T = tr;
  const t = norm(input.trim());
  // respuestas propias cargadas desde el panel: se evalúan primero
  const chat = C().chat;
  for (const q of chat.custom || []) {
    const kws = String(q.keywords || '').split(',').map((k) => norm(k.trim())).filter(Boolean);
    if (q.answer && kws.some((k) => t.includes(k))) return { text: q.answer, links: [] };
  }
  for (const [re, make] of INTENTS) {
    if (re.test(t)) return make();
  }
  const faq = faqByWords(t);
  if (faq) return { text: T(faq.answer), links: [L.faq] };
  return {
    text: chat.fallback ? chat.fallback : T('No tengo esa información, soy un asistente de prueba. Escribinos por WhatsApp ({phone}) y te respondemos.', { phone: phone() }),
    links: [L.whatsapp, L.menu],
  };
}

