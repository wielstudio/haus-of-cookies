export const REVIEW_PLATFORMS = {
  google: {
    id: 'google',
    name: 'Google Maps',
    shortName: 'Google',
    rating: 4.8,
    count: 84,
    url: 'https://www.google.com/maps/place/Haus+of+Cookies/@-34.6038695,-58.4143271,17z/data=!3m1!4b1!4m6!3m5!1s0x95bccb30da4a5bb5:0x52cee852e39c67c6!8m2!3d-34.6038695!4d-58.4143271!16s%2Fg%2F11x7nc6cmg',
  },
  rappi: {
    id: 'rappi',
    name: 'Rappi',
    shortName: 'Rappi',
    rating: 4.9,
    count: 353,
    url: 'https://www.rappi.com.ar/restaurantes/241186-haus-of-cookies',
  },
  pedidosya: {
    id: 'pedidosya',
    name: 'PedidosYa',
    shortName: 'PedidosYa',
    rating: 4.8,
    count: 104,
    url: 'https://www.pedidosya.com.ar/restaurantes/buenos-aires/haus-of-cookies-1cc53057-b5c6-4def-979a-f0e0062d0ae2-menu',
  },
};

const PLATFORM_LIST = Object.values(REVIEW_PLATFORMS);
const totalCount = PLATFORM_LIST.reduce((acc, p) => acc + p.count, 0);
const weightedSum = PLATFORM_LIST.reduce((acc, p) => acc + p.rating * p.count, 0);
const weightedAvg = Math.round((weightedSum / totalCount) * 100) / 100;

export const REVIEW_SUMMARY = {
  totalCount,
  average: weightedAvg, // 4.87
  averageShort: weightedAvg.toFixed(1), // "4.9"
  averageExact: weightedAvg.toFixed(2), // "4.87"
};

/* Slides rotativos para el badge del header */
export const HEADER_RATING_SLIDES = [
  {
    id: 'total',
    platform: 'total',
    rating: REVIEW_SUMMARY.averageExact,
    label: `${REVIEW_SUMMARY.totalCount} opiniones`,
    detail: 'Promedio total',
  },
  {
    id: 'google',
    platform: 'google',
    rating: REVIEW_PLATFORMS.google.rating.toFixed(1),
    label: 'Google Maps',
    detail: `${REVIEW_PLATFORMS.google.count} opiniones`,
  },
  {
    id: 'rappi',
    platform: 'rappi',
    rating: REVIEW_PLATFORMS.rappi.rating.toFixed(1),
    label: 'Rappi',
    detail: `${REVIEW_PLATFORMS.rappi.count} opiniones`,
  },
  {
    id: 'pedidosya',
    platform: 'pedidosya',
    rating: REVIEW_PLATFORMS.pedidosya.rating.toFixed(1),
    label: 'PedidosYa',
    detail: `${REVIEW_PLATFORMS.pedidosya.count} opiniones`,
  },
];

/* Reseñas reales intercaladas entre plataformas */
export const REVIEWS = [
  {
    id: 'g-lu',
    author: 'Lu',
    date: 'Hace 5 meses',
    stars: 5,
    platform: 'google',
    text: 'Llegaron calentitas, el sabor realmente increíble, suaves por dentro y crocantes por fuera y en la base. El chocolate se nota que es de calidad y tienen el sabor de una verdadera cookie. La de pistacho mi favorita, volveríamos a pedir.',
  },
  {
    id: 'py-ariamny',
    author: 'Ariamny',
    date: '13 de sep',
    stars: 5,
    platform: 'pedidosya',
    text: 'Me pedí la cookie de Nutella y estaba 1000/10. Aparte la presentación súper cute. ¡Repetiría!',
  },
  {
    id: 'g-greta',
    author: 'Greta Maddonni',
    date: 'Hace 1 mes',
    stars: 5,
    platform: 'google',
    text: 'Pedimos kinder, oreo, dubai, lemon pie y pistacho. Todas estaban muy ricas. Se nota que los materiales que usan son de calidad y que las hacen con mucho amor, que se transmite incluso en la presentación.',
  },
  {
    id: 'py-ilayda',
    author: 'ilayda',
    date: '22 de sep',
    stars: 5,
    platform: 'pedidosya',
    text: 'La galleta también es de chocolate, gruesa pero muy deliciosa, un postre diferente, me encantó.',
  },
  {
    id: 'g-monica',
    author: 'Mónica Brunacci',
    date: 'Hace 1 mes',
    stars: 5,
    platform: 'google',
    text: '¡Muy ricas! Me sorprendieron totalmente, son grandes e incluso frías estaban bien, el precio es el promedio para este tipo de productos. Probé la de nutella y la lemon pie.',
  },
  {
    id: 'py-zoe',
    author: 'Zoe',
    date: '28 de ago',
    stars: 5,
    platform: 'pedidosya',
    text: 'Riquísimas, de primera calidad.',
  },
  {
    id: 'g-candela',
    author: 'Candela Torres',
    date: 'Hace 6 meses',
    stars: 5,
    platform: 'google',
    text: 'La de limón vale la pena por el precio, porción adecuada y el relleno es muy rico. La de Ferrero muy rica, tiene sabor a Ferrero con relleno de chocolate, llena mucho.',
  },
  {
    id: 'g-constanza',
    author: 'Constanza Acosta',
    date: 'Hace 3 meses',
    stars: 4,
    platform: 'google',
    text: 'Con ansias de probar las galletas, mi cariño se la lleva la de Chocotorta. ¡La chocotorta exquisita!',
  },
];
