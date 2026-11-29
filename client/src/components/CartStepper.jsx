import { useEffect, useRef, useState } from 'react';
import { useCart } from '../context/CartContext';
import { useT } from '../i18n/I18nProvider';

/* Control de cantidad del carrito para un producto: "+" para agregar y, una vez agregado, "−  cantidad  +".
   `item` es el producto del menú y `category` su categoría (así se arma el id del carrito: categoría::nombre).
   Transiciones: el "+" se transforma en el control al agregar, el control se pliega al quedar en 0, el número
   "salta" al cambiar y aparece un +1 / −1 flotante. */
const LEAVE_MS = 240;

export default function CartStepper({ item, category, tabIndex, className = '' }) {
  const t = useT();
  const { items, addItem, updateQty } = useCart();
  const id = `${category?.id || 'item'}::${item.name}`;
  const qty = items.find((x) => x.id === id)?.qty || 0;
  const stop = (e) => e.stopPropagation();

  // 'plus' (sin agregar) | 'stepper' (agregado). Al volver a 0 el control se pliega antes de mostrar el "+".
  const [mode, setMode] = useState(qty > 0 ? 'stepper' : 'plus');
  const [leaving, setLeaving] = useState(false);
  const [float, setFloat] = useState(null); // { key, text }
  const prevQty = useRef(qty);

  useEffect(() => {
    if (qty > 0) {
      setLeaving(false);
      setMode('stepper');
    } else if (mode === 'stepper') {
      setLeaving(true);
      const tm = setTimeout(() => {
        setLeaving(false);
        setMode('plus');
      }, LEAVE_MS);
      return () => clearTimeout(tm);
    }
    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qty]);

  useEffect(() => {
    if (qty !== prevQty.current) {
      setFloat({ key: Date.now(), text: qty > prevQty.current ? '+1' : '−1', up: qty > prevQty.current });
      prevQty.current = qty;
      const tm = setTimeout(() => setFloat(null), 800);
      return () => clearTimeout(tm);
    }
    return undefined;
  }, [qty]);

  const floating = float && (
    <span key={float.key} className={`cart-stepper-float ${float.up ? 'is-up' : 'is-down'}`} aria-hidden="true">
      {float.text}
    </span>
  );

  if (mode === 'plus') {
    return (
      <span className="cart-stepper-wrap">
        <button
          type="button"
          className={`menu-add-btn ${className}`.trim()}
          aria-label={t('Agregar {name} al carrito', { name: t(item.name) })}
          title={t('Agregar al carrito')}
          tabIndex={tabIndex}
          onClick={(e) => {
            stop(e);
            addItem(item, category, 1);
          }}
        >
          <span aria-hidden="true">+</span>
        </button>
        {floating}
      </span>
    );
  }

  return (
    <span className="cart-stepper-wrap">
      <div
        className={`cart-stepper ${leaving ? 'is-leaving' : ''} ${className}`.trim()}
        role="group"
        aria-label={t('Cantidad de {name}', { name: t(item.name) })}
        onClick={stop}
      >
        <button
          type="button"
          className="cart-stepper-btn"
          aria-label={t('Quitar uno de {name}', { name: t(item.name) })}
          title={t('Quitar uno')}
          tabIndex={tabIndex}
          onClick={(e) => {
            stop(e);
            updateQty(id, -1);
          }}
        >
          <span aria-hidden="true">−</span>
        </button>
        <span key={qty} className="cart-stepper-qty" aria-live="polite">
          {qty || 1}
        </span>
        <button
          type="button"
          className="cart-stepper-btn"
          aria-label={t('Agregar uno más de {name}', { name: t(item.name) })}
          title={t('Agregar al carrito')}
          tabIndex={tabIndex}
          onClick={(e) => {
            stop(e);
            addItem(item, category, 1);
          }}
        >
          <span aria-hidden="true">+</span>
        </button>
      </div>
      {floating}
    </span>
  );
}
