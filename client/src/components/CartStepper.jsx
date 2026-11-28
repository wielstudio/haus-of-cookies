import { useCart } from '../context/CartContext';
import { useT } from '../i18n/I18nProvider';

/* Control de cantidad del carrito para un producto: "+" para agregar y, una vez agregado, "−  cantidad  +".
   `item` es el producto del menú y `category` su categoría (así se arma el id del carrito: categoría::nombre). */
export default function CartStepper({ item, category, tabIndex, className = '' }) {
  const t = useT();
  const { items, addItem, updateQty } = useCart();
  const id = `${category?.id || 'item'}::${item.name}`;
  const qty = items.find((x) => x.id === id)?.qty || 0;
  const stop = (e) => e.stopPropagation();

  if (qty === 0) {
    return (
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
    );
  }

  return (
    <div className={`cart-stepper ${className}`.trim()} role="group" aria-label={t('Cantidad de {name}', { name: t(item.name) })} onClick={stop}>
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
      <span className="cart-stepper-qty" aria-live="polite">
        {qty}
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
  );
}
