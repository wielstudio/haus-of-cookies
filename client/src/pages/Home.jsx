import { useEffect } from 'react';
import Hero from '../components/Hero';
import IdentitySection from '../components/IdentitySection';
import LazySection from '../components/LazySection';

/* Todo lo que queda debajo de la primera pantalla se carga recién al acercarse (lazy loading). */
const loadCarousel = () => import('../components/FeaturedCarousel');
const loadMenuTeaser = () => import('../components/MenuTeaser');
const loadReviews = () => import('../components/ReviewsCarousel');
const loadFaq = () => import('../components/FaqSection');
const loadHours = () => import('../components/HoursSection');
const loadLocation = () => import('../components/LocationSection');

export default function Home() {
  useEffect(() => {
    document.title = 'Haus of Cookies — Cookies artesanales en Buenos Aires';
  }, []);

  return (
    <>
      <Hero />
      <IdentitySection />
      <LazySection id="destacadas" className="carousel-section" minHeight={820} load={loadCarousel} />
      <LazySection id="menu-resumen" className="menu-teaser" minHeight={520} load={loadMenuTeaser} />
      <LazySection id="resenas" className="reviews-section" minHeight={560} load={loadReviews} />
      <LazySection id="preguntas-frecuentes" className="faq-section" minHeight={560} load={loadFaq} />
      <LazySection id="horarios" className="hours-section" minHeight={460} load={loadHours} />
      <LazySection id="ubicacion" className="location-section" minHeight={680} load={loadLocation} />
    </>
  );
}
