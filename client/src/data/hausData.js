export const LINKS = {
  home: '/',
  menu: '/menu',
  promos: '/menu?cat=promos',
  recalenta: '/recalenta',
  faq: '/#preguntas-frecuentes',
  location: '/#ubicacion',
  whatsapp: 'https://www.whatsapp.com/catalog/5491130515801/?app_absent=0',
  instagram: 'https://www.instagram.com/hausofcookies.ar?cnvx=MXAxZ3VwejE1eDYzdg==',
  pedidosYa:
    'https://www.pedidosya.com.ar/restaurantes/buenos-aires/haus-of-cookies-1cc53057-b5c6-4def-979a-f0e0062d0ae2-menu',
  mercadoPago: 'https://www.mercadopago.com.ar/menu/67015897',
  rappi: 'https://www.rappi.com.ar/', // TODO: reemplazar por la URL de la tienda de Haus of Cookies en Rappi
  menuPdf: 'https://drive.google.com/file/d/1o7TB-t94pv3SiwBsGMQl-BEuNePmXMKh/preview',
  menuWeb: 'https://www.hausofcookies.com.ar/men%C3%BA',
  mapEmbed:
    'https://maps.google.com/maps?hl=es&ll=-34.603876,-58.414386&q=-34.603869,-58.414327&z=17&output=embed',
  mapDirect: 'https://maps.google.com/?q=-34.603869,-58.414327',
};

/* Fotos que rotan en el fondo del hero (cada HERO_INTERVAL_MS) */
export const HERO_INTERVAL_MS = 2000;
export const HERO_IMAGES = [
  '/images/hero-cookies.jpg',
  '/images/hero/chocolate-drizzle.jpg',
  '/images/plate-cookies.jpg',
  '/images/hero/choco-dubai-plato.jpg',
  '/images/cookie-red-velvet.jpg',
  '/images/hero/brookie-corte.jpg',
  '/images/hero/mesa-plato.jpg',
  '/images/cookie-nutella.jpg',
  '/images/hero/cookie-plato-rosa.jpg',
  '/images/hero/vitrina.jpg',
];

/* Ubicación: barrio y referencia, calculados desde las coordenadas del mapa (confirmar con el local). */
export const LOCATION = {
  barrio: 'Almagro',
  city: 'Buenos Aires',
  reference: 'a unas 3 cuadras del Abasto Shopping y de la estación Carlos Gardel (línea B)',
};

/* MOCK: enlaces y promos de prueba hasta tener los reales */
export const MOCK_LINKS = {
  tiktok: '#', // TODO: URL real de TikTok
  promos: '#', // TODO: sección / página de promos
  giftCard: '#', // TODO: página de gift cards
};

export const PROMO_BANNER = [
  'Promo navideña: Box de 6 cookies con 15% OFF',
  'Gift Card Haus of Cookies: el regalo ideal',
  'Pedidos para el 24 y 31 hasta agotar stock',
  'Cookies edición Navidad por tiempo limitado',
];

/* Horarios de atención. Clave = día (0 = domingo ... 6 = sábado); sin clave = cerrado.
   El miércoles no figuraba en el listado original, por eso queda cerrado. */
export const HOURS_TIMEZONE = 'America/Argentina/Buenos_Aires';
export const DAY_NAMES = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
export const HOURS_ORDER = [1, 2, 3, 4, 5, 6, 0]; // lunes a domingo
export const HOURS = {
  0: ['13:00', '20:00'],
  1: ['13:00', '20:00'],
  2: ['13:00', '20:00'],
  4: ['13:00', '20:00'],
  5: ['13:00', '20:00'],
  6: ['13:00', '20:00'],
};

export const NAV_ITEMS = [
  { label: 'Menú', href: '/menu' },
  { label: 'Promos', href: '/menu?cat=promos' },
  { label: 'Recalentá', href: '/recalenta' },
  { label: 'Preguntas Frecuentes', href: '/#preguntas-frecuentes' },
  { label: '¿Dónde estamos?', href: '/#ubicacion' },
];

/* Carrusel único principal (sin fotos repetidas consecutivamente) */
export const FEATURED_COOKIES = [
  {
    id: 'red-velvet-nutella',
    name: 'Red Velvet Nutella',
    description:
      'Galleta artesanal de Red Velvet con trozos de chocolate con leche, rellena de Nutella.',
    weight: '140/145gr',
    price: '$7500',
    category: 'Cookies Rellenas',
    image: '/images/cookie-red-velvet-nutella.jpg',
    objectPosition: '50% 48%',
    aspect: 'landscape',
    tone: 'pink',
  },
  {
    id: 'classic-pistacho',
    name: 'Classic Pistacho',
    description:
      'Galleta artesanal de vainilla con trozos de pistacho y chocolate blanco.',
    weight: '120/125gr',
    price: '$6500',
    category: 'Clásica Especial',
    image: '/images/cookie-classic-pistacho.jpg',
    objectPosition: '62% 62%',
    aspect: 'portrait',
    tone: 'butter',
  },
  {
    id: 'choco-dubai',
    name: 'Choco Dubai',
    description:
      'Galleta artesanal de chocolate con trozos de chocolate con leche, rellena de crema de pistacho y kadaif tostado crocante.',
    weight: '140/145gr',
    price: '$8500',
    category: 'Cookies Deluxe',
    image: '/images/plate-cookies.jpg',
    objectPosition: '38% 48%',
    aspect: 'landscape',
    tone: 'caramel',
  },
  {
    id: 'cinnamon-roll',
    name: 'Cinnamon Roll',
    description: 'Galleta artesanal de canela con frosting de queso crema.',
    weight: '',
    price: '$5500',
    category: 'Cookies Clásicas',
    image: '/images/cookie-cinnamonroll.jpg',
    objectPosition: '50% 52%',
    aspect: 'portrait',
    tone: 'cream',
  },
  {
    id: 'chocotorta',
    name: 'Chocotorta',
    description:
      'Galleta artesanal de chocolate con trozos de chocolate con leche, rellena de crema chocotorta.',
    weight: '',
    price: '$7500',
    category: 'Cookies Rellenas',
    image: '/images/cookie-chocotorta.jpg',
    objectPosition: '50% 54%',
    aspect: 'portrait',
    tone: 'caramel',
  },
  {
    id: 'brookie',
    name: 'Brookie',
    description: 'Brownie artesanal marmolado con trozos de galleta choco chips.',
    weight: '150gr',
    price: '$7000',
    category: 'Brookie',
    image: '/images/cookie-brookie.jpg',
    objectPosition: '68% 58%',
    aspect: 'portrait',
    tone: 'pink',
  },
  {
    id: 'red-velvet',
    name: 'Red Velvet',
    description: 'Galleta artesanal de red velvet con trozos de chocolate blanco.',
    weight: '',
    price: '$5500',
    category: 'Cookies Clásicas',
    image: '/images/cookie-red-velvet.jpg',
    objectPosition: '50% 54%',
    aspect: 'portrait',
    tone: 'rose',
  },
  {
    id: 'nutella',
    name: 'Nutella',
    description:
      'Galleta artesanal de vainilla con trozos de chocolate con leche, y relleno de Nutella.',
    weight: '',
    price: '$7500',
    category: 'Cookies Rellenas',
    image: '/images/cookie-nutella.jpg',
    objectPosition: '50% 55%',
    aspect: 'portrait',
    tone: 'butter',
  },
  {
    id: 'choco-chips',
    name: 'Choco Chips',
    description:
      'Galleta artesanal de vainilla con trozos de chocolate con leche.',
    weight: '120/125gr',
    price: '$5500',
    category: 'Cookies Clásicas',
    image: '/images/cookie-chocochips.jpg',
    objectPosition: '68% 52%',
    aspect: 'portrait',
    tone: 'cream',
  },
];

/* Menú real completo extraído de los PDFs de Noviembre */
export const MENU_CATEGORIES = [
  {
    id: 'clasicas',
    title: 'Cookies Clásicas',
    subtitle: '$5500 · Clásicas Especiales $6500',
    image: '/images/cookie-chocochips.jpg',
    imageAlt: 'Cookie Choco Chips artesanal',
    imagePosition: '66% 52%',
    items: [
      {
        name: 'Choco Chips',
        description: 'Galleta artesanal de vainilla con trozos de chocolate con leche',
        meta: '120/125gr',
        price: '$5500',
        image: '/images/cookie-chocochips.jpg',
      },
      {
        name: 'Red Velvet',
        description: 'Galleta artesanal de red velvet con trozos de chocolate blanco',
        price: '$5500',
        image: '/images/cookie-red-velvet.jpg',
      },
      {
        name: 'Cinnamon Roll',
        description: 'Galleta artesanal de canela con frosting de queso crema',
        price: '$5500',
        image: '/images/cookie-cinnamonroll.jpg',
      },
      {
        name: 'Chocolate',
        description: 'Galleta artesanal de chocolate con trozos de chocolate con leche',
        price: '$5500',
        image: '/images/menu/05-cookie-chocolate.webp',
      },
      {
        name: 'Classic Oreo',
        description: 'Galleta artesanal con trozos de Oreo, chocolate con leche y blanco',
        price: '$5500',
        image: '/images/menu/08-cookie-classic-oreo.webp',
      },
      {
        name: 'Lemon Pie',
        description: 'Galleta artesanal de vainilla con centro de pie de lima y merenguitos',
        price: '$5500',
        image: '/images/menu/10-cookie-lemon-pie.webp',
      },
      {
        name: 'Classic Pistacho',
        description: 'Galleta artesanal de vainilla con trozos de pistacho y chocolate blanco',
        meta: 'Clásica Especial · 120/125gr',
        price: '$6500',
        image: '/images/cookie-classic-pistacho.jpg',
      },
      {
        name: 'Choco Tiramisú',
        description: 'Galleta artesanal de chocolate con centro de crema de café',
        meta: 'Clásica Especial',
        price: '$6500',
        image: '/images/menu/02-cookie-choco-tiramisu.webp',
      },
      {
        name: 'Classic Kinder',
        description: 'Galleta artesanal de vainilla y avellanas con chocolate con leche y blanco',
        meta: 'Clásica Especial',
        price: '$6500',
        image: '/images/menu/03-cookie-classic-kinder.webp',
      },
    ],
  },
  {
    id: 'rellenas',
    title: 'Cookies Rellenas',
    subtitle: 'Todas $7500',
    image: '/images/cookie-red-velvet-nutella.jpg',
    imageAlt: 'Cookie Red Velvet rellena de Nutella',
    imagePosition: '50% 48%',
    items: [
      {
        name: 'Nutella',
        description: 'Galleta artesanal de vainilla con trozos de chocolate con leche, y relleno de Nutella',
        price: '$7500',
        image: '/images/cookie-nutella.jpg',
      },
      {
        name: 'Red Velvet Nutella',
        description: 'Galleta artesanal de red velvet con trozos de chocolate con leche, y relleno de Nutella',
        meta: '140/145gr',
        price: '$7500',
        image: '/images/cookie-red-velvet-nutella.jpg',
      },
      {
        name: 'Red Velvet Rellena',
        description: 'Galleta artesanal de red velvet con trozos de chocolate blanco, rellena de frosting de queso crema',
        price: '$7500',
        image: '/images/menu/17-cookie-red-velvet-rellena.webp',
      },
      {
        name: 'Chocotorta',
        description: 'Galleta artesanal de chocolate con trozos de chocolate con leche, rellena de crema chocotorta',
        price: '$7500',
        image: '/images/cookie-chocotorta.jpg',
      },
      {
        name: 'Oreo Rellena',
        description: 'Galleta artesanal de vainilla con trozos de Oreo, chocolate con leche y blanco, rellena de crema de Oreo',
        price: '$7500',
        image: '/images/menu/14-cookie-oreo-chocoblanco.webp',
      },
      {
        name: 'Choco Volcán',
        description: 'Galleta artesanal de chocolate con trozos de chocolate con leche, rellena de crema de chocolate semiamargo',
        price: '$7500',
        image: '/images/menu/16-cookie-choco-volcan.webp',
      },
      {
        name: 'Dulce De Leche',
        description: 'Galleta artesanal de vainilla con trozos de chocolate con leche, rellena de dulce de leche',
        price: '$7500',
        image: '/images/menu/13-cookie-dulce-de-leche.webp',
      },
    ],
  },
  {
    id: 'deluxe-brookie',
    title: 'Cookies Deluxe y Brookie',
    subtitle: 'Deluxe $8500 · Brookie $7000',
    image: '/images/cookie-brookie.jpg',
    imageAlt: 'Brookie artesanal marmolado',
    imagePosition: '66% 56%',
    items: [
      {
        name: 'Ferrero Duo',
        description: 'Galleta artesanal de vainilla y chocolate con trozos de chocolate con leche, rellena de Ferrero Rocher y Nutella',
        meta: 'Deluxe',
        price: '$8500',
        image: '/images/menu/21-cookie-ferrero-duo.webp',
      },
      {
        name: 'Pistacho Rellena',
        description: 'Galleta artesanal de vainilla con trozos de pistacho y chocolate blanco, rellena de crema de pistacho',
        meta: 'Deluxe',
        price: '$8500',
        image: '/images/menu/19-cookie-pistacho-rellena.webp',
      },
      {
        name: 'Kinder Rellena',
        description: 'Galleta artesanal de vainilla y avellanas con trozos de chocolate con leche y blanco, rellena de crema de avellanas',
        meta: 'Deluxe',
        price: '$8500',
        image: '/images/menu/18-cookie-kinder.webp',
      },
      {
        name: 'Choco Dubai',
        description: 'Galleta artesanal de chocolate con trozos de chocolate con leche, rellena de crema de pistacho y kadaif crocante',
        meta: 'Deluxe · 140/145gr',
        price: '$8500',
        image: '/images/hero/choco-dubai-plato.jpg',
      },
      {
        name: 'Brookie',
        description: 'Brownie artesanal marmoleado con trozos de galleta choco chips',
        meta: '150gr',
        price: '$7000',
        image: '/images/cookie-brookie.jpg',
      },
    ],
  },
  {
    id: 'combos-cafe',
    title: 'Combos y Café + Cookie',
    subtitle: 'Cajas para compartir o disfrutar con café · Promos vigentes',
    isPromo: true,
    image: '/images/menu/23-combo-mix-degustacion.webp',
    imageAlt: 'Combo Mix Degustación de Haus of Cookies',
    imagePosition: '50% 50%',
    items: [
      {
        name: 'Combo Clásico',
        description: 'Seis cookies clásicas a elección (*sólo una especial)',
        meta: 'Promo Box x6',
        price: '$32300',
        image: '/images/menu/22-combo-clasico.webp',
      },
      {
        name: 'Combo Relleno',
        description: 'Seis cookies rellenas a elección',
        meta: 'Promo Box x6',
        price: '$42700',
        image: '/images/menu/24-combo-rellenas.webp',
      },
      {
        name: 'Combo Deluxe',
        description: 'Cuatro cookies deluxe a elección',
        meta: 'Promo Box x4',
        price: '$32300',
        image: '/images/menu/25-combo-deluxe.webp',
      },
      {
        name: 'Combo Mix',
        description: 'Tres cookies clásicas y tres cookies rellenas a elección (**clásicas especiales no incluidas)',
        meta: 'Promo Box x6',
        price: '$37000',
        image: '/images/menu/23-combo-mix-degustacion.webp',
      },
      {
        name: 'Café + Cookie Clásica',
        description: 'Espresso, Americano, Cortado, Cappuccino o Café con Leche',
        meta: 'Promo Merienda',
        price: '$8500',
      },
      {
        name: 'Café + Clásica Especial',
        description: 'Espresso, Americano, Cortado, Cappuccino o Café con Leche',
        meta: 'Promo Merienda',
        price: '$9500',
      },
      {
        name: 'Café + Cookie Rellena',
        description: 'Espresso, Americano, Cortado, Cappuccino o Café con Leche',
        meta: 'Promo Merienda',
        price: '$10500',
      },
      {
        name: 'Café + Cookie Deluxe',
        description: 'Espresso, Americano, Cortado, Cappuccino o Café con Leche',
        meta: 'Promo Merienda',
        price: '$11500',
      },
    ],
  },
  {
    id: 'cafes-bebidas',
    title: 'Cafés y Bebidas',
    subtitle: 'Para acompañar tus cookies',
    items: [
      { name: 'Espresso', price: '$3000' },
      { name: 'Americano', price: '$3000' },
      { name: 'Cortado', price: '$4000' },
      { name: 'Café con Leche', price: '$4000' },
      { name: 'Cappuccino', price: '$4000' },
      { name: 'Mocaccino', price: '$4500' },
      { name: 'Latte', price: '$5000' },
      { name: 'Latte Vainilla', price: '$6000' },
      { name: 'Latte Caramelo', price: '$6000' },
      { name: 'Latte Pistacho', price: '$6000' },
      { name: 'Latte Avellana', price: '$6000' },
      { name: 'Gaseosas', price: '$2500' },
      { name: 'Agua Levité', price: '$2100' },
      { name: 'Agua Mineral', price: '$2000' },
    ],
  },
];

export const RECALENTA_STEPS = [
  {
    step: '01',
    title: '¿Recién llegada o de Heladera?',
    paragraphs: [
      'Si recién recibiste tu pedido y querés calentarlas un poco más, podés usar el airfryer, hornito o microondas.',
      'Por otro lado, si las tenías refrigeradas, lo recomendable es dejarlas un rato fuera de la heladera antes de calentarlas para que pierdan el frío (aproximadamente 30-60min), y luego proceder a calentarlas.',
    ],
  },
  {
    step: '02',
    title: '¿Airfryer, Hornito o Microondas?',
    paragraphs: [
      'La principal opción que recomendamos es el airfryer, ponés tus cookies aproximadamente 5min entre 160°C y 180°C.',
      'En caso de tener hornito eléctrico, podés ponerlas también aproximadamente unos 5min a 180°C.',
      'El microondas sería la última de las opciones, con este método pueden perder crocancia, pero las vas calentando en intervalos de 10seg hasta que encuentres la temperatura ideal para vos.',
    ],
  },
  {
    step: '03',
    title: '¿Quedaron lo suficientemente calientes?',
    paragraphs: [
      'Si te parece que aún no están lo suficientemente calientes, cortá tus cookies en 2 ó 4 pedazos y volvé a meterlas un par de minutos más en el airfryer u horno eléctrico.',
      'Para el caso del microondas, seguí calentándolas no más de 5 segundos, probá, y si hace falta más volvé a poner unos 5 segundos más.',
      'Dado que todos tenemos gustos diferentes, la graduación ideal para tus cookies la vas encontrando probando tiempos y temperaturas. Una vez des con tu opción favorita, solo te queda disfrutarlas.',
    ],
  },
];

export const FAQS = [
  {
    id: 'envios',
    question: '¿Realizan envíos a domicilio?',
    answer:
      'Si, trabajamos con envíos a través de Uber, Rappi y Cabify Logistics. A la hora de realizar tu pedido, por favor indicanos tu dirección para que podamos gestionarlo e informarte del costo de envío.',
  },
  {
    id: 'demora',
    question: '¿Cuanto demora la preparación de mis cookies?',
    answer:
      'Una vez confirmado el pago, la preparación del pedido suele demorar aproximadamente 5 minutos. Estos tiempos pueden ampliarse en caso de que tengamos alta demanda en el local. Si pedís para envío a domicilio, tené en cuenta que corresponde sumar la espera de asignación de un repartidor por parte de la app y el tiempo que el rider tome hasta llevar tus cookies a tu domicilio.',
  },
  {
    id: 'calentitas',
    question: '¿Salen calentitas las cookies?',
    answer:
      'Si, el procedimiento estándar de preparación que manejamos incluye calentar las cookies previo a sacar cada pedido. Si preferís comerlas a temperatura ambiente o sabés que no las comés hasta más tarde, podés avisar en caja y se sacan a temperatura ambiente.',
  },
];
