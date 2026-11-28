import { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import IdentitySection from './components/IdentitySection';
import FeaturedCarousel from './components/FeaturedCarousel';
import CookieMenu from './components/CookieMenu';
import EditorialGalleryCarousel from './components/EditorialGalleryCarousel';
import RecalentaSection from './components/RecalentaSection';
import FaqSection from './components/FaqSection';
import LocationSection from './components/LocationSection';
import Footer from './components/Footer';

export default function App() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Saltar al contenido principal
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <IdentitySection />
        <FeaturedCarousel />
        <CookieMenu />
        <EditorialGalleryCarousel />
        <RecalentaSection />
        <FaqSection />
        <LocationSection />
      </main>

      <Footer />
    </>
  );
}
