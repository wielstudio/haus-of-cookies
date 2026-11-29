import { useEffect } from 'react';
import Hero from '../components/Hero';
import FeaturedCarousel from '../components/FeaturedCarousel';
import IdentitySection from '../components/IdentitySection';
import PromoCarousel from '../components/PromoCarousel';
import LazySection from '../components/LazySection';
import { useSiteContent } from '../content/siteContent';
import { useT } from '../i18n/I18nProvider';

/* Todo lo que queda debajo de la primera pantalla se carga recién al acercarse (lazy loading). */
const loadMenuTeaser = () => import('../components/MenuTeaser');
const loadReviews = () => import('../components/ReviewsCarousel');
const loadFaq = () => import('../components/FaqSection');
const loadHours = () => import('../components/HoursSection');
const loadLocation = () => import('../components/LocationSection');

/* Secciones de la home. El orden y la visibilidad vienen del panel (content.layout). */
const SECTIONS = {
  hero: () => <Hero />,
  featured: () => <FeaturedCarousel />,
  promos: () => <PromoCarousel />,
  identity: () => <IdentitySection />,
  menu: () => <LazySection id="menu-resumen" className="menu-teaser" minHeight={520} load={loadMenuTeaser} />,
  reviews: () => <LazySection id="resenas" className="reviews-section" minHeight={560} load={loadReviews} />,
  faq: () => <LazySection id="preguntas-frecuentes" className="faq-section" minHeight={560} load={loadFaq} />,
  hours: () => <LazySection id="horarios" className="hours-section" minHeight={460} load={loadHours} />,
  location: () => <LazySection id="ubicacion" className="location-section" minHeight={680} load={loadLocation} />,
};

export default function Home() {
  const t = useT();
  const { layout } = useSiteContent();

  useEffect(() => {
    document.title = t('Haus of Cookies - Cookies artesanales en Buenos Aires');
  }, [t]);

  return (
    <>
      {layout
        .filter((s) => s.visible && SECTIONS[s.id])
        .map((s) => (
          <div key={s.id} className="home-block" data-section={s.id}>
            {SECTIONS[s.id]()}
          </div>
        ))}
    </>
  );
}
