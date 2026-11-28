import { Suspense, useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import PromoBanner from './PromoBanner';
import Footer from './Footer';
import PromoPopup from './PromoPopup';
import FloatingActions from './FloatingActions';

/* Estructura común a todas las páginas: header, banner, contenido, footer y botones flotantes. */
export default function Layout() {
  const { pathname, hash, key } = useLocation();
  const prevPath = useRef(pathname);

  // Scroll al navegar: a la sección (#hash) o arriba de todo en una página nueva.
  useEffect(() => {
    const changedPage = prevPath.current !== pathname;
    prevPath.current = pathname;

    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return undefined;
    }
    let tries = 0;
    let timer;
    const go = () => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        el.scrollIntoView({ behavior: changedPage ? 'instant' : 'smooth', block: 'start' });
      } else if (tries < 20) {
        tries += 1;
        timer = setTimeout(go, 50);
      }
    };
    go();
    return () => clearTimeout(timer);
  }, [key, pathname, hash]);

  // Aparición progresiva bidireccional al hacer scroll (tanto al bajar como al subir).
  // Vale también para contenido que llega después (secciones y páginas con lazy loading).
  useEffect(() => {
    const AUTO =
      'main section .container > *:not(.menu-categories-stack), .menu-teaser-grid > li, .menu-category-block';
    const root = document.documentElement;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const seen = new WeakSet();

    const observer =
      !prefersReduced && 'IntersectionObserver' in window
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                const el = entry.target;
                if (entry.isIntersecting) {
                  el.classList.add('is-visible');
                } else {
                  el.classList.remove('is-visible');
                  el.dataset.revealOrigin = entry.boundingClientRect.top < 0 ? 'top' : 'bottom';
                }
              });
            },
            { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
          )
        : null;

    const process = () => {
      document.querySelectorAll(AUTO).forEach((el) => {
        if (el.closest('.hero') || el.closest('.reveal') || el.querySelector('.reveal')) return;
        el.classList.add('reveal');
      });

      document.querySelectorAll('.reveal, .section-title, .identity-headline').forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        if (!observer) {
          el.classList.add('is-visible');
          return;
        }
        if (el.classList.contains('reveal') && el.parentElement) {
          const siblings = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
          const i = siblings.indexOf(el);
          if (i > 0) el.style.setProperty('--reveal-delay', `${Math.min(i, 4) * 80}ms`);
        }
        observer.observe(el);
      });
    };

    process();
    const main = document.getElementById('main-content');
    const mutations = main ? new MutationObserver(() => requestAnimationFrame(process)) : null;
    mutations?.observe(main, { childList: true, subtree: true });

    let scrollRaf = null;
    const updateScrollVars = () => {
      scrollRaf = null;
      if (prefersReduced) return;
      const y = window.scrollY || window.pageYOffset || 0;
      const maxScroll = Math.max(1, root.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, y / maxScroll));
      root.style.setProperty('--scroll-y', `${Math.min(y, 900).toFixed(1)}px`);
      root.style.setProperty('--scroll-progress', progress.toFixed(4));
    };

    const onScroll = () => {
      if (scrollRaf === null) {
        scrollRaf = window.requestAnimationFrame(updateScrollVars);
      }
    };

    updateScrollVars();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      observer?.disconnect();
      mutations?.disconnect();
      if (scrollRaf !== null) window.cancelAnimationFrame(scrollRaf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  return (
    <>
      <div className="scroll-progress-bar" aria-hidden="true" />
      <a href="#main-content" className="skip-link">
        Saltar al contenido principal
      </a>

      <Header />
      <PromoBanner />

      <main id="main-content">
        <Suspense fallback={<div className="page-loading" aria-busy="true" />}>
          <Outlet />
        </Suspense>
      </main>

      <Footer />
      <FloatingActions />
      <PromoPopup />
    </>
  );
}
