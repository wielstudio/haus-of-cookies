export const LINKS = {
  home: '#inicio',
  menu: '#nuestras-cookies',
  recalenta: '#recalenta',
  faq: '#preguntas-frecuentes',
  location: '#ubicacion',
  whatsapp: 'https://www.whatsapp.com/catalog/5491130515801/?app_absent=0',
  instagram: 'https://www.instagram.com/hausofcookies.ar?cnvx=MXAxZ3VwejE1eDYzdg==',
  pedidosYa:
    'https://www.pedidosya.com.ar/restaurantes/buenos-aires/haus-of-cookies-1cc53057-b5c6-4def-979a-f0e0062d0ae2-menu?origin=shop_list',
  menuPdf: 'https://drive.google.com/file/d/1o7TB-t94pv3SiwBsGMQl-BEuNePmXMKh/preview',
  menuWeb: 'https://www.hausofcookies.com.ar/men%C3%BA',
  mapEmbed:
    'https://maps.google.com/maps?hl=es&ll=-34.603876,-58.414386&q=-34.603869,-58.414327&z=17&output=embed',
  mapDirect: 'https://maps.google.com/?q=-34.603869,-58.414327',
};

export const NAV_ITEMS = [
  { label: 'Página Principal', href: '#inicio' },
  { label: 'Menú', href: '#nuestras-cookies' },
  { label: 'Recalentá', href: '#recalenta' },
  { label: 'Preguntas Frecuentes', href: '#preguntas-frecuentes' },
  { label: '¿Dónde estamos?', href: '#ubicacion' },
];

export const PRODUCTS = [
  {
    id: 'red-velvet-nutella',
    name: 'Red Velvet Nutella',
    description:
      'Galleta artesanal de Red Velvet con trozos de chocolate con leche, rellena de Nutella (140/145gr)',
    image: '/images/cookie-red-velvet-nutella.jpg',
    objectPosition: '50% 48%',
    aspect: 'landscape',
    category: 'Rellenas',
    tone: 'pink',
    featured: true,
    weight: '140/145gr',
  },
  {
    id: 'classic-pistacho',
    name: 'Cookie Classic Pistacho',
    description:
      'Galleta artesanal de vainilla con trozos de pistacho y chocolate blanco (120/125gr)',
    image: '/images/cookie-classic-pistacho.jpg',
    objectPosition: '62% 62%',
    aspect: 'portrait',
    category: 'Clásicas',
    tone: 'butter',
    featured: true,
    weight: '120/125gr',
  },
  {
    id: 'choco-dubai',
    name: 'Cookie Choco Dubai',
    description:
      'Galleta artesanal de chocolate con trozos de chocolate con leche, rellena de crema de pistacho y kadaif tostado crocante (140/145gr)',
    image: '/images/plate-cookies.jpg',
    objectPosition: '38% 48%',
    aspect: 'landscape',
    category: 'Rellenas',
    tone: 'caramel',
    featured: true,
    weight: '140/145gr',
  },
  {
    id: 'cinnamonroll',
    name: 'Cookie Cinnamonroll',
    description: '',
    image: '/images/cookie-cinnamonroll.jpg',
    objectPosition: '50% 52%',
    aspect: 'portrait',
    category: 'Especiales',
    tone: 'cream',
    featured: true,
    weight: '',
  },
  {
    id: 'nutella',
    name: 'Cookie Nutella',
    description: '',
    image: '/images/cookie-nutella.jpg',
    objectPosition: '50% 55%',
    aspect: 'portrait',
    category: 'Rellenas',
    tone: 'butter',
    featured: false,
    weight: '',
  },
  {
    id: 'red-velvet',
    name: 'Cookie RedVelvet',
    description: '',
    image: '/images/cookie-red-velvet.jpg',
    objectPosition: '50% 54%',
    aspect: 'portrait',
    category: 'Clásicas',
    tone: 'rose',
    featured: false,
    weight: '',
  },
  {
    id: 'chocotorta',
    name: 'Cookie Chocotorta',
    description: '',
    image: '/images/cookie-chocotorta.jpg',
    objectPosition: '50% 54%',
    aspect: 'portrait',
    category: 'Especiales',
    tone: 'caramel',
    featured: true,
    weight: '',
  },
  {
    id: 'brookie',
    name: 'Brookie',
    description:
      'Brownie artesanal marmolado con trozos de galleta choco chips (150gr)',
    image: '/images/cookie-brookie.jpg',
    objectPosition: '68% 58%',
    aspect: 'portrait',
    category: 'Especiales',
    tone: 'pink',
    featured: true,
    weight: '150gr',
  },
  {
    id: 'choco-chips',
    name: 'Cookie Choco Chips',
    description:
      'Galleta artesanal de vainilla con trozos de chocolate con leche (120/125gr)',
    image: '/images/cookie-chocochips.jpg',
    objectPosition: '68% 52%',
    aspect: 'portrait',
    category: 'Clásicas',
    tone: 'rose',
    featured: false,
    weight: '120/125gr',
  },
];

export const EDITORIAL_GALLERY = [
  {
    id: 'tray',
    image: '/images/hero-cookies.jpg',
    alt: 'Bandeja de cookies recién horneadas Haus of Cookies',
    caption: 'Cocinadas en el día',
    shape: 'wide',
    objectPosition: '50% 50%',
  },
  {
    id: 'rv-nutella',
    image: '/images/cookie-red-velvet-nutella.jpg',
    alt: 'Red Velvet Nutella abierta mostrando el relleno cremoso',
    caption: 'Red Velvet Nutella · 140/145gr',
    shape: 'square',
    objectPosition: '50% 45%',
  },
  {
    id: 'plate',
    image: '/images/plate-cookies.jpg',
    alt: 'Cookies servidas en plato rosa listas para disfrutar',
    caption: 'Decoradas en el momento',
    shape: 'wide',
    objectPosition: '50% 46%',
  },
  {
    id: 'cinnamon',
    image: '/images/cookie-cinnamonroll.jpg',
    alt: 'Cookie Cinnamonroll con espiral de glaseado de canela',
    caption: 'Cookie Cinnamonroll',
    shape: 'tall',
    objectPosition: '50% 52%',
  },
  {
    id: 'chocotorta',
    image: '/images/cookie-chocotorta.jpg',
    alt: 'Cookie Chocotorta sobre plato rosa',
    caption: 'Cookie Chocotorta',
    shape: 'tall',
    objectPosition: '50% 54%',
  },
  {
    id: 'chocochips',
    image: '/images/cookie-chocochips.jpg',
    alt: 'Cookie Choco Chips con trozos de chocolate con leche',
    caption: 'Cookie Choco Chips · 120/125gr',
    shape: 'square',
    objectPosition: '66% 50%',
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
