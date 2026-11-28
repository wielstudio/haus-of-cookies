import { useEffect, useRef, useState } from 'react';

/* Carga el código (import dinámico) y monta una sección recién cuando está por entrar en pantalla.
   Mientras tanto deja un espacio con el mismo `id` y fondo, así los enlaces #ancla siguen funcionando
   y no hay saltos de diseño. */
export default function LazySection({ id, className = '', minHeight = 480, load }) {
  const ref = useRef(null);
  const [Comp, setComp] = useState(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let cancelled = false;

    const start = () => {
      load().then((mod) => {
        if (!cancelled) setComp(() => mod.default);
      });
    };

    if (!('IntersectionObserver' in window)) {
      start();
      return () => {
        cancelled = true;
      };
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          start();
        }
      },
      { rootMargin: '900px 0px' } // empieza a cargar ~900 px antes de que se vea
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, [load]);

  if (Comp) return <Comp />;
  return <div ref={ref} id={id} className={className} style={{ minHeight }} aria-hidden="true" />;
}
