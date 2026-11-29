import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import PromoBanner from './PromoBanner';
import Footer from './Footer';
import { MenuViewerProvider, useMenuViewer } from './MenuViewerContext';
import { isEditMode, useSiteContent } from '../content/siteContent';
import { CartProvider, useCart } from '../context/CartContext';
import { TourProvider } from './GuidedTour';

/* Overlays y módulos fuera del primer render: se cargan aparte (code splitting). */
const PromoPopup = lazy(() => import('./PromoPopup'));
const FloatingActions = lazy(() => import('./FloatingActions'));
const MenuViewer = lazy(() => import('./MenuViewer'));
const CartDrawer = lazy(() => import('./CartDrawer'));
const EditBridge = lazy(() => import('./EditBridge'));

/* Estructura común a todas las páginas: header, banner, contenido, footer y botones flotantes. */
export default function Layout() {
  return (
    <CartProvider>
      <MenuViewerProvider>
        <TourProvider>
          <LayoutInner />
        </TourProvider>
      </MenuViewerProvider>
    </CartProvider>
  );
}

function LayoutInner() {
  const { pathname, hash, key } = useLocation();
  const { isOpen: viewerOpen, close: closeViewer } = useMenuViewer();
  const { isOpen: cartOpen } = useCart();
  const { components } = useSiteContent();
  const progressRef = useRef(null);
  const [mountViewer, setMountViewer] = useState(false);
  const [mountCart, setMountCart] = useState(false);

  useEffect(() => {
    if (viewerOpen) setMountViewer(true);
  }, [viewerOpen]);

  useEffect(() => {
    if (cartOpen) setMountCart(true);
  }, [cartOpen]);

  // al cambiar de página se cierra el visor del menú
  useEffect(() => {
    closeViewer();
  }, [pathname, closeViewer]);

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
    const observing = new WeakSet(); // elementos que ya están siendo observados
    const staggered = new WeakSet();

    const observer =
      !prefersReduced && 'IntersectionObserver' in window
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                el.classList.add('is-visible');
                observer.unobserve(el);
                observing.delete(el);
                // el retraso es solo para la entrada: se limpia para no afectar los hover
                if (el.style.transitionDelay) setTimeout(() => (el.style.transitionDelay = ''), 1600);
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
        if (el.classList.contains('is-visible') || observing.has(el)) return;
        if (!observer) {
          el.classList.add('is-visible');
          return;
        }
        if (el.classList.contains('reveal') && el.parentElement && !staggered.has(el)) {
          staggered.add(el);
          // Escalonado: hasta 4 pasos de 80 ms entre hermanos.
          const siblings = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
          const i = siblings.indexOf(el);
          if (i > 0) el.style.setProperty('--reveal-delay', `${Math.min(i, 4) * 80}ms`);
        }
        observing.add(el);
        observer.observe(el);
      });
    };

    process();
    const main = document.getElementById('main-content');
    const mutations = main ? new MutationObserver(() => requestAnimationFrame(process)) : null;
    // solo observa nodos nuevos (lazy sections); evita recorrer el DOM en cada cambio de clase
    mutations?.observe(main, { childList: true, subtree: true });

    let scrollRaf = null;
    let maxScroll = Math.max(1, root.scrollHeight - window.innerHeight);
    let lastScrollYVar = -1;

    const measureMaxScroll = () => {
      maxScroll = Math.max(1, root.scrollHeight - window.innerHeight);
    };

    const bodyRo = !prefersReduced && 'ResizeObserver' in window ? new ResizeObserver(measureMaxScroll) : null;
    bodyRo?.observe(document.body);

    const updateScrollVars = () => {
      scrollRaf = null;
      if (prefersReduced) return;
      const y = window.scrollY || window.pageYOffset || 0;
      const progress = Math.min(1, Math.max(0, y / maxScroll));
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
      const clampedY = Math.min(y, 900);
      if (clampedY !== lastScrollYVar) {
        lastScrollYVar = clampedY;
        root.style.setProperty('--scroll-y', `${clampedY.toFixed(1)}px`);
      }
    };

    const onScroll = () => {
      if (scrollRaf === null) {
        scrollRaf = window.requestAnimationFrame(updateScrollVars);
      }
    };

    const onResize = () => {
      measureMaxScroll();
      onScroll();
    };

    updateScrollVars();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      observer?.disconnect();
      mutations?.disconnect();
      bodyRo?.disconnect();
      if (scrollRaf !== null) window.cancelAnimationFrame(scrollRaf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [pathname]);

  return (
    <>
      <div ref={progressRef} className="scroll-progress-bar" aria-hidden="true" />
      <a href="#main-content" className="skip-link">
        Saltar al contenido principal
      </a>

      {components.banner && <PromoBanner />}
      <Header />

      <main id="main-content">
        <Suspense fallback={<div className="page-loading" aria-busy="true" />}>
          <Outlet />
        </Suspense>
      </main>

      {components.footer && <Footer />}
      <Suspense fallback={null}>
        {mountViewer && <MenuViewer />}
        {mountCart && <CartDrawer />}
        {(components.chat || components.whatsapp) && <FloatingActions />}
        {isEditMode() ? <EditBridge /> : components.popup && <PromoPopup />}
      </Suspense>
    </>
  );
}
