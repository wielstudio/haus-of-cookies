import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { buildWhatsAppOrderUrl, formatARS, useCart } from '../context/CartContext';
import { CookieIcon, PromosIcon, WhatsAppIcon } from './Icons';
import { useT } from '../i18n/I18nProvider';

const PAYMENT_OPTIONS = ['Efectivo', 'Transferencia', 'Mercado Pago', 'Tarjeta'];

function toISODate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatDaySpanish(isoStr) {
  if (!isoStr) return '';
  const [y, m, d] = isoStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  return `${days[dt.getDay()]} ${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}`;
}

function isWednesday(isoStr) {
  if (!isoStr) return false;
  const [y, m, d] = isoStr.split('-').map(Number);
  return new Date(y, m - 1, d).getDay() === 3;
}

export default function CartDrawer() {
  const { items, totalCount, pricing, isOpen, closeCart, updateQty, removeItem, clearCart } = useCart();
  const t = useT();
  const closeRef = useRef(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const confirmRef = useRef(false);
  confirmRef.current = confirmClear;

  const todayISO = useMemo(() => toISODate(new Date()), []);
  const tomorrowISO = useMemo(() => {
    const t = new Date();
    t.setDate(t.getDate() + 1);
    return toISODate(t);
  }, []);

  const [deliveryType, setDeliveryType] = useState('retiro'); // 'retiro' | 'delivery'
  const [address, setAddress] = useState('');
  const [dayMode, setDayMode] = useState('hoy'); // 'hoy' | 'manana' | 'otro'
  const [customDate, setCustomDate] = useState(tomorrowISO);
  const [paymentMethod, setPaymentMethod] = useState('Efectivo');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      // con la confirmación abierta, Esc solo la cierra a ella
      if (confirmRef.current) setConfirmClear(false);
      else closeCart();
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  const selectedISO = dayMode === 'hoy' ? todayISO : dayMode === 'manana' ? tomorrowISO : customDate;
  const dayLabel =
    dayMode === 'hoy'
      ? `Hoy (${formatDaySpanish(todayISO)})`
      : dayMode === 'manana'
        ? `Mañana (${formatDaySpanish(tomorrowISO)})`
        : formatDaySpanish(customDate) || 'A coordinar';
  const wednesdayWarning = isWednesday(selectedISO);

  const handleOrder = () => {
    if (items.length === 0) return;
    if (deliveryType === 'delivery' && !address.trim()) {
      setErrorMsg('Por favor ingresá tu dirección para el delivery.');
      return;
    }
    if (dayMode === 'otro' && !customDate) {
      setErrorMsg('Por favor elegí un día para tu pedido.');
      return;
    }
    setErrorMsg('');
    const url = buildWhatsAppOrderUrl({
      items,
      pricing,
      deliveryType,
      address,
      dayLabel,
      paymentMethod,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return createPortal(
    <div className="cart-overlay" onClick={closeCart}>
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Carrito de pedido"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="cart-head">
          <div className="cart-head-title">
            <h2>Tu Pedido</h2>
            {totalCount > 0 && <span className="cart-head-badge">{totalCount}</span>}
          </div>
          <div className="cart-head-actions">
            {items.length > 0 && (
              <button type="button" className="cart-clear-btn" onClick={() => setConfirmClear(true)}>
                Vaciar
              </button>
            )}
            <button
              ref={closeRef}
              type="button"
              className="cart-close-btn"
              aria-label="Cerrar carrito"
              onClick={closeCart}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
                <path d="M5 5l14 14M19 5L5 19" />
              </svg>
            </button>
          </div>
        </header>

        <div className="cart-body">
          {items.length === 0 ? (
            <div className="cart-empty">
              <CookieIcon size={44} className="cart-empty-icon" />
              <h3>Tu carrito está vacío</h3>
              <p>Tocá el signo <strong>+</strong> en cualquier cookie, combo o café del menú para armar tu pedido.</p>
              <Link to="/menu" className="btn btn-primary" onClick={closeCart}>
                Ir al menú →
              </Link>
            </div>
          ) : (
            <>
              <ul className="cart-list">
                {items.map((it) => (
                  <li key={it.id} className="cart-item">
                    {it.image && (
                      <div className="cart-item-thumb">
                        <img src={it.image} alt={it.name} loading="lazy" />
                      </div>
                    )}
                    <div className="cart-item-info">
                      <div className="cart-item-top">
                        <strong>{it.name}</strong>
                        <button
                          type="button"
                          className="cart-item-remove"
                          aria-label={`Quitar ${it.name}`}
                          onClick={() => removeItem(it.id)}
                        >
                          ×
                        </button>
                      </div>
                      <div className="cart-item-bottom">
                        <div className="qty-stepper qty-stepper--sm">
                          <button
                            type="button"
                            className="qty-btn"
                            aria-label={`Restar ${it.name}`}
                            onClick={() => updateQty(it.id, -1)}
                          >
                            −
                          </button>
                          <span className="qty-value">{it.qty}</span>
                          <button
                            type="button"
                            className="qty-btn"
                            aria-label={`Sumar ${it.name}`}
                            onClick={() => updateQty(it.id, 1)}
                          >
                            +
                          </button>
                        </div>
                        <span className="cart-item-price">{formatARS(it.unitPrice * it.qty)}</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Resumen de precios y promos automáticas */}
              <div className="cart-summary">
                <div className="cart-summary-row">
                  <span>Subtotal</span>
                  <span>{formatARS(pricing.subtotal)}</span>
                </div>

                {pricing.promos.map((p) => (
                  <div key={p.label} className="cart-summary-row is-promo">
                    <span className="cart-promo-tag">
                      <PromosIcon size={14} />
                      {p.label}
                      {p.count > 1 ? ` ×${p.count}` : ''}
                    </span>
                    <span>−{formatARS(p.discount)}</span>
                  </div>
                ))}

                <div className="cart-summary-row is-total">
                  <strong>Total</strong>
                  <strong>{formatARS(pricing.total)}</strong>
                </div>
              </div>

              {/* Formulario previo a enviar por WhatsApp */}
              <div className="cart-checkout-form">
                <h3 className="cart-form-title">Datos para tu pedido</h3>

                <div className="cart-field">
                  <span className="cart-label">¿Cómo lo recibís?</span>
                  <div className="cart-pills" role="group" aria-label="Tipo de entrega">
                    <button
                      type="button"
                      className={`cart-pill ${deliveryType === 'retiro' ? 'is-active' : ''}`}
                      aria-pressed={deliveryType === 'retiro'}
                      onClick={() => {
                        setDeliveryType('retiro');
                        setErrorMsg('');
                      }}
                    >
                      Retiro en local
                    </button>
                    <button
                      type="button"
                      className={`cart-pill ${deliveryType === 'delivery' ? 'is-active' : ''}`}
                      aria-pressed={deliveryType === 'delivery'}
                      onClick={() => setDeliveryType('delivery')}
                    >
                      Delivery
                    </button>
                  </div>
                </div>

                {deliveryType === 'delivery' && (
                  <div className="cart-field">
                    <label htmlFor="cart-address" className="cart-label">
                      Dirección de envío
                    </label>
                    <input
                      id="cart-address"
                      type="text"
                      className="cart-input"
                      placeholder="Ej: Av. Corrientes 3240, piso 4B, Almagro"
                      value={address}
                      onChange={(e) => {
                        setAddress(e.target.value);
                        if (errorMsg) setErrorMsg('');
                      }}
                    />
                  </div>
                )}

                <div className="cart-field">
                  <span className="cart-label">¿Para qué día?</span>
                  <div className="cart-pills cart-pills--3" role="group" aria-label="Día del pedido">
                    <button
                      type="button"
                      className={`cart-pill ${dayMode === 'hoy' ? 'is-active' : ''}`}
                      aria-pressed={dayMode === 'hoy'}
                      onClick={() => setDayMode('hoy')}
                    >
                      Hoy
                    </button>
                    <button
                      type="button"
                      className={`cart-pill ${dayMode === 'manana' ? 'is-active' : ''}`}
                      aria-pressed={dayMode === 'manana'}
                      onClick={() => setDayMode('manana')}
                    >
                      Mañana
                    </button>
                    <button
                      type="button"
                      className={`cart-pill ${dayMode === 'otro' ? 'is-active' : ''}`}
                      aria-pressed={dayMode === 'otro'}
                      onClick={() => setDayMode('otro')}
                    >
                      Elegir fecha
                    </button>
                  </div>

                  {dayMode === 'otro' && (
                    <input
                      type="date"
                      className="cart-input cart-date-input"
                      min={todayISO}
                      value={customDate}
                      onChange={(e) => setCustomDate(e.target.value)}
                    />
                  )}

                  {wednesdayWarning && (
                    <p className="cart-note-warn">
                      Tené en cuenta que los miércoles el local permanece cerrado.
                    </p>
                  )}
                </div>

                <div className="cart-field">
                  <span className="cart-label">Forma de pago</span>
                  <div className="cart-pills cart-pills--wrap" role="group" aria-label="Forma de pago">
                    {PAYMENT_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className={`cart-pill ${paymentMethod === opt ? 'is-active' : ''}`}
                        aria-pressed={paymentMethod === opt}
                        onClick={() => setPaymentMethod(opt)}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {errorMsg && (
                  <p className="cart-error" role="alert">
                    {errorMsg}
                  </p>
                )}
              </div>
            </>
          )}
        </div>

        {items.length > 0 && (
          <footer className="cart-foot">
            <button type="button" className="btn btn-primary cart-submit-btn" onClick={handleOrder}>
              <WhatsAppIcon size={20} />
              <span>Pedir por WhatsApp · {formatARS(pricing.total)}</span>
            </button>
          </footer>
        )}
      </aside>

      {confirmClear && (
        <div className="cart-confirm-overlay" onClick={(e) => { e.stopPropagation(); setConfirmClear(false); }}>
          <div className="cart-confirm" role="alertdialog" aria-modal="true" aria-labelledby="cart-confirm-title" aria-describedby="cart-confirm-text" onClick={(e) => e.stopPropagation()}>
            <h3 id="cart-confirm-title">{t('¿Vaciar el carrito?')}</h3>
            <p id="cart-confirm-text">{t('Se van a quitar todos los productos de tu pedido. Esta acción no se puede deshacer.')}</p>
            <div className="cart-confirm-actions">
              <button type="button" className="btn btn-cream" autoFocus onClick={() => setConfirmClear(false)}>
                {t('Cancelar')}
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  clearCart();
                  setConfirmClear(false);
                }}
              >
                {t('Sí, vaciar')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>,
    document.body
  );
}
