import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { formatARS, parsePrice, useCart } from '../context/CartContext';

/* Modal de detalle de producto: foto ampliada, categoría, peso/meta, descripción, precio y botón para sumar al carrito. */
export default function CookieDetailModal({ item, category, onClose }) {
  const [qty, setQty] = useState(1);
  const closeRef = useRef(null);
  const { addItem, openCart } = useCart();

  useEffect(() => {
    if (!item) return undefined;
    setQty(1);
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [item, onClose]);

  if (!item) return null;

  const photo = item.image || category?.image;
  const unitPrice = parsePrice(item.price);

  const handleAdd = () => {
    addItem(item, category, qty);
    onClose();
    openCart();
  };

  return createPortal(
    <div className="cookie-modal-overlay" onClick={onClose}>
      <div
        className="cookie-modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          className="cookie-modal-close"
          aria-label="Cerrar detalle"
          onClick={onClose}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>

        {photo && (
          <div className="cookie-modal-media">
            <img src={photo} alt={item.name} />
            {category?.title && <span className="cookie-modal-cat">{category.title}</span>}
          </div>
        )}

        <div className="cookie-modal-body">
          {!photo && category?.title && <span className="cookie-modal-cat-inline">{category.title}</span>}

          <div className="cookie-modal-head">
            <h2 id="cookie-modal-title" className="cookie-modal-title">
              {item.name}
            </h2>
            <span className="cookie-modal-price">{item.price}</span>
          </div>

          {item.meta && (
            <div className="cookie-modal-meta-row">
              <span className="cookie-modal-pill">{item.meta}</span>
            </div>
          )}

          {item.description && <p className="cookie-modal-desc">{item.description}</p>}

          <div className="cookie-modal-footer">
            <div className="qty-stepper" aria-label="Cantidad">
              <button
                type="button"
                className="qty-btn"
                aria-label="Restar una unidad"
                disabled={qty <= 1}
                onClick={() => setQty((q) => Math.max(1, q - 1))}
              >
                −
              </button>
              <span className="qty-value">{qty}</span>
              <button
                type="button"
                className="qty-btn"
                aria-label="Sumar una unidad"
                onClick={() => setQty((q) => q + 1)}
              >
                +
              </button>
            </div>

            <button type="button" className="btn btn-primary cookie-modal-add" onClick={handleAdd}>
              Agregar al carrito · {formatARS(unitPrice * qty)}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
