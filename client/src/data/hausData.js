/* WhatsApp: número visible y descuento por pedir directo (se muestra en todos los botones de pedido) */
export const WHATSAPP_PHONE = '+54 9 11 3051-5801';
export const WHATSAPP_OFF = '30% OFF';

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
  rappi: 'https://www.rappi.com.ar/restaurantes/241186-haus-of-cookies',
  menuPdf: 'https://drive.google.com/file/d/1o7TB-t94pv3SiwBsGMQl-BEuNePmXMKh/preview',
  menuWeb: 'https://www.hausofcookies.com.ar/men%C3%BA',
  llms: '/llms.txt', // archivo para agentes de IA (client/public/llms.txt)
  mapEmbed:
    'https://maps.google.com/maps?hl=es&q=S%C3%A1nchez+de+Bustamante+511,+Almagro,+Buenos+Aires,+Argentina&z=17&output=embed',
  mapDirect:
    'https://www.google.com/maps/search/?api=1&query=S%C3%A1nchez+de+Bustamante+511,+Almagro,+Buenos+Aires,+Argentina',
};

/* Fotos que rotan en el fondo del hero (cada HERO_INTERVAL_MS) */
export const HERO_INTERVAL_MS = 3000;
export const HERO_IMAGES = [
  '/images/hero-cookies.webp',
  '/images/hero/chocolate-drizzle.webp',
  '/images/plate-cookies.webp',
  '/images/hero/choco-dubai-plato.webp',
  '/images/cookie-red-velvet.webp',
  '/images/hero/brookie-corte.webp',
  '/images/hero/mesa-plato.webp',
  '/images/cookie-nutella.webp',
  '/images/hero/cookie-plato-rosa.webp',
  '/images/hero/vitrina.webp',
];

/* Fotos que van cambiando en la sección de identidad (contenedor grande de la izquierda). */
export const IDENTITY_IMAGES = [
  { src: '/images/cookies-bandeja.webp', alt: 'Bandeja de cookies recién horneadas: chips, chocolate y red velvet con chocolate blanco', position: '50% 50%' },
  { src: '/images/cookies-vitrina.webp', alt: 'Vitrina con cookies de pistacho, chocolate, dulce de leche y chocolate blanco', position: '50% 50%' },
  { src: '/images/plate-cookies.webp', alt: 'Cookies artesanales de Haus of Cookies servidas en un plato rosa', position: '50% 45%' },
  { src: '/images/hero/chocolate-drizzle.webp', alt: 'Cookie con chocolate y chips sobre una cakestand', position: '50% 50%' },
  { src: '/images/hero/choco-dubai-plato.webp', alt: 'Cookie Choco Dubai con pistacho en plato rosa', position: '42% 50%' },
  { src: '/images/hero/mesa-plato.webp', alt: 'Cookie rellena con chocolate sobre un plato blanco', position: '35% 50%' },
  { src: '/images/hero/brookie-corte.webp', alt: 'Brookie: brownie marmolado con trozos de cookie', position: '60% 50%' },
  { src: '/images/hero/cookie-plato-rosa.webp', alt: 'Cookie con chocolate en plato rosa', position: '50% 50%' },
  { src: '/images/hero/vitrina.webp', alt: 'Vitrina con las cookies del día en Haus of Cookies', position: '65% 50%' },
];

/* Menú propio (sin Google Drive): lo genera scripts/menu/build_menu_assets.py a partir de los PDF de referencias/ */
export const SITE_URL = 'https://wielstudio.github.io/haus-of-cookies'; // sitio publicado en GitHub Pages (el QR apunta acá)
export const MENU_URL = `${SITE_URL}/`;
export const MENU_PDF = '/menu/menu-haus-of-cookies.pdf';
export const MENU_PAGES = [
  { src: '/menu/menu-1.webp', label: 'Cookies 1', width: 1800, height: 1232 },
  { src: '/menu/menu-2.webp', label: 'Cookies 2', width: 1800, height: 1232 },
  { src: '/menu/menu-3.webp', label: 'Cafés', width: 1100, height: 1559 },
  { src: '/menu/menu-4.webp', label: 'Bebidas', width: 1100, height: 1559 },
  { src: '/menu/menu-5.webp', label: 'Visitanos', width: 1100, height: 1559 },
];

export const FULL_MENU_PDF = '/menu/full-menu-haus-of-cookies.pdf';
export const FULL_MENU_PAGES = [
  { src: '/menu/full-menu-1.webp', label: 'Clásicas', width: 1240, height: 1754 },
  { src: '/menu/full-menu-2.webp', label: 'Rellenas & Deluxe', width: 1240, height: 1754 },
  { src: '/menu/full-menu-3.webp', label: 'Combos & Café', width: 1240, height: 1754 },
];

/* V3: recreación exacta del menú original (scripts/menu-v3/build.py), para comparar con el original y el Full Menu */
/* Full Menu en inglés (lo genera scripts/menu/build_full_menu_en.py) */
export const FULL_MENU_EN_PDF = '/menu/full-menu-en-haus-of-cookies.pdf';
export const FULL_MENU_EN_PAGES = [
  { src: '/menu/full-menu-en-1.webp', label: 'Classics', width: 1240, height: 1754 },
  { src: '/menu/full-menu-en-2.webp', label: 'Filled & Deluxe', width: 1240, height: 1754 },
  { src: '/menu/full-menu-en-3.webp', label: 'Combos & Coffee', width: 1240, height: 1754 },
];

export const V3_MENU_PDF = '/menu/v3-haus-of-cookies.pdf';
export const V3_MENU_PAGES = [
  { src: '/menu/v3-1.webp', label: 'Cookies 1', width: 1800, height: 1232 },
  { src: '/menu/v3-2.webp', label: 'Cookies 2', width: 1800, height: 1232 },
  { src: '/menu/v3-3.webp', label: 'Cafés', width: 1100, height: 1557 },
  { src: '/menu/v3-4.webp', label: 'Bebidas', width: 1100, height: 1557 },
];

/* Menús que abre el visor a pantalla completa. `navLabel` = texto del botón en el nav mientras el visor está abierto. */
export const MENU_DOCS = [
  {
    id: 'original',
    navLabel: 'Menú original',
    title: 'Menú Haus of Cookies',
    pdfUrl: MENU_PDF,
    downloadName: 'Menu-Haus-of-Cookies.pdf',
    pages: MENU_PAGES,
  },
  {
    id: 'full',
    navLabel: 'Full Menu (V2)',
    title: 'Full Menu - Haus of Cookies',
    pdfUrl: FULL_MENU_PDF,
    downloadName: 'Full-Menu-Haus-of-Cookies.pdf',
    pages: FULL_MENU_PAGES,
    pagesEn: FULL_MENU_EN_PAGES,
    pdfUrlEn: FULL_MENU_EN_PDF,
  },
  {
    id: 'v3',
    navLabel: 'Menú V3 (réplica)',
    title: 'Menú V3 - réplica exacta',
    pdfUrl: V3_MENU_PDF,
    downloadName: 'Menu-V3-Haus-of-Cookies.pdf',
    pages: V3_MENU_PAGES,
  },
];

/* Ubicación del local: Sánchez de Bustamante 511, Almagro. La referencia (cuadras) es orientativa. */
export const LOCATION = {
  street: 'Sánchez de Bustamante 511', // domicilio exacto del local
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

/* Promos (contenido MOCK). `banner` = frase corta del banner; el resto se ve en el pop-up al hacer clic. */
export const PROMOS = [
  {
    id: 'whatsapp-30',
    banner: 'Pedidos por WhatsApp 30% OFF',
    eyebrow: 'Pedidos por WhatsApp',
    title: 'Pedidos por WhatsApp 30% OFF',
    description:
      'Pedí directo por WhatsApp y llevate un 30% de descuento frente a las apps de delivery. Escribinos y armamos tu pedido.',
    cta: 'Pedir por WhatsApp',
    href: LINKS.whatsapp,
  },
  {
    id: 'box-navidad',
    banner: 'Promo navideña: Box de 6 cookies con 15% OFF',
    eyebrow: 'Promo navideña',
    title: 'Box de 6 cookies con 15% OFF',
    description:
      'Armá tu box de 6 cookies a elección y llevate un 15% de descuento. Válido para retirar o con envío, hasta agotar stock.',
    cta: 'Pedir mi box',
    href: LINKS.whatsapp,
  },
  {
    id: 'gift-card',
    banner: 'Gift Card Haus of Cookies: el regalo ideal',
    eyebrow: 'Gift Card',
    title: 'El regalo ideal: una Gift Card',
    description:
      'Regalá cookies recién horneadas. Elegí el monto, coordiná por WhatsApp y la recibís lista para regalar.',
    cta: 'Pedir mi Gift Card',
    href: LINKS.whatsapp,
  },
  {
    id: 'pedidos-fiestas',
    banner: 'Pedidos para el 24 y 31 hasta agotar stock',
    eyebrow: 'Fiestas',
    title: 'Pedidos para el 24 y el 31',
    description:
      'Reservá tu pedido con tiempo para las fiestas: el stock es limitado y se agota. Escribinos por WhatsApp y lo dejamos anotado.',
    cta: 'Reservar mi pedido',
    href: LINKS.whatsapp,
  },
  {
    id: 'edicion-navidad',
    banner: 'Cookies edición Navidad por tiempo limitado',
    eyebrow: 'Edición limitada',
    title: 'Cookies edición Navidad',
    description:
      'Sabores especiales de fin de año, solo por tiempo limitado. Mirá el menú y elegí tus favoritas antes de que se terminen.',
    cta: 'Ver el menú',
    to: '/menu',
  },
];

/* Frases cortas del banner y del chatbot */
export const PROMO_BANNER = PROMOS.map((p) => p.banner);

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
    image: '/images/cookie-red-velvet-nutella.webp',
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
    image: '/images/cookie-classic-pistacho.webp',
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
    image: '/images/plate-cookies.webp',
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
    image: '/images/cookie-cinnamonroll.webp',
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
    image: '/images/cookie-chocotorta.webp',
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
    image: '/images/cookie-brookie.webp',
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
    image: '/images/cookie-red-velvet.webp',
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
    image: '/images/cookie-nutella.webp',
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
    image: '/images/cookie-chocochips.webp',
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
    image: '/images/cookie-chocochips.webp',
    imageAlt: 'Cookie Choco Chips artesanal',
    imagePosition: '66% 52%',
    items: [
      {
        name: 'Choco Chips',
        description: 'Galleta artesanal de vainilla con trozos de chocolate con leche',
        meta: '120/125gr',
        price: '$5500',
        image: '/images/cookie-chocochips.webp',
      },
      {
        name: 'Red Velvet',
        description: 'Galleta artesanal de red velvet con trozos de chocolate blanco',
        price: '$5500',
        image: '/images/cookie-red-velvet.webp',
      },
      {
        name: 'Cinnamon Roll',
        description: 'Galleta artesanal de canela con frosting de queso crema',
        price: '$5500',
        image: '/images/cookie-cinnamonroll.webp',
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
        image: '/images/cookie-classic-pistacho.webp',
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
    image: '/images/cookie-red-velvet-nutella.webp',
    imageAlt: 'Cookie Red Velvet rellena de Nutella',
    imagePosition: '50% 48%',
    items: [
      {
        name: 'Nutella',
        description: 'Galleta artesanal de vainilla con trozos de chocolate con leche, y relleno de Nutella',
        price: '$7500',
        image: '/images/cookie-nutella.webp',
      },
      {
        name: 'Red Velvet Nutella',
        description: 'Galleta artesanal de red velvet con trozos de chocolate con leche, y relleno de Nutella',
        meta: '140/145gr',
        price: '$7500',
        image: '/images/cookie-red-velvet-nutella.webp',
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
        image: '/images/cookie-chocotorta.webp',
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
    image: '/images/cookie-brookie.webp',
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
        image: '/images/hero/choco-dubai-plato.webp',
      },
      {
        name: 'Brookie',
        description: 'Brownie artesanal marmoleado con trozos de galleta choco chips',
        meta: '150gr',
        price: '$7000',
        image: '/images/cookie-brookie.webp',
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
      { name: 'Espresso', group: 'Cafetería', price: '$3000' },
      { name: 'Americano', group: 'Cafetería', price: '$3000' },
      { name: 'Cortado', group: 'Cafetería', price: '$4000' },
      { name: 'Café con Leche', group: 'Cafetería', price: '$4000' },
      { name: 'Cappuccino', group: 'Cafetería', price: '$4000' },
      { name: 'Mocaccino', group: 'Cafetería', price: '$4500' },
      { name: 'Latte', group: 'Cafetería', price: '$5000' },
      { name: 'Latte Vainilla', group: 'Cafetería', price: '$6000' },
      { name: 'Latte Caramelo', group: 'Cafetería', price: '$6000' },
      { name: 'Latte Pistacho', group: 'Cafetería', price: '$6000' },
      { name: 'Latte Avellana', group: 'Cafetería', price: '$6000' },
      { name: 'Gaseosas', group: 'Bebidas', price: '$2500' },
      { name: 'Agua Levité', group: 'Bebidas', price: '$2100' },
      { name: 'Agua Mineral', group: 'Bebidas', price: '$2000' },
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
