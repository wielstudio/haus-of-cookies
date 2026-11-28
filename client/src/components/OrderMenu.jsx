import { useEffect, useRef, useState } from 'react';
import { LINKS, MOCK_LINKS } from '../data/hausData';
import {
  GiftCardIcon,
  MercadoPagoIcon,
  PedidosYaIcon,
  PromosIcon,
  RappiIcon,
  WhatsAppIcon,
} from './Icons';

/* Opciones para pedir, en este orden. `mock: true` = todavía sin destino real ("Próximamente"). */
const ORDER_OPTIONS = [
  { id: 'whatsapp', label: 'WhatsApp', hint: 'Catálogo y pedidos', href: LINKS.whatsapp, icon: <WhatsAppIcon size={22} className="order-ico-wa" /> },
  { id: 'mercadopago', label: 'Mercado Pago', hint: 'Menú online', href: LINKS.mercadoPago, icon: <MercadoPagoIcon size={24} /> },
  { id: 'rappi', label: 'Rappi', hint: 'Delivery', href: LINKS.rappi, icon: <RappiIcon size={24} /> },
  { id: 'pedidosya', label: 'PedidosYa', hint: 'Delivery', href: LINKS.pedidosYa, icon: <PedidosYaIcon size={24} /> },
];

const MORE_OPTIONS = [
  { id: 'promos', label: 'Promos', hint: 'Próximamente', href: MOCK_LINKS.promos, mock: true, icon: <PromosIcon size={22} /> },
  { id: 'giftcard', label: 'Gift Card', hint: 'Próximamente', href: MOCK_LINKS.giftCard, mock: true, icon: <GiftCardIcon size={22} /> },
];

function OrderItem({ option, onSelect }) {
  const props = option.mock
    ? {
        href: option.href,
        onClick: (e) => {
          e.preventDefault();
          onSelect?.();
        },
      }
    : { href: option.href, target: '_blank', rel: 'noopener noreferrer', onClick: () => onSelect?.() };

  return (
    <li>
      <a className={`order-item ${option.mock ? 'is-mock' : ''}`} {...props}>
        <span className="order-item-icon">{option.icon}</span>
        <span className="order-item-text">
          <strong>{option.label}</strong>
          <small>{option.hint}</small>
        </span>
        <span className="order-item-arrow" aria-hidden="true">
          →
        </span>
      </a>
    </li>
  );
}

/* Lista de opciones (se usa en el desplegable del nav y en el menú de celular). */
export function OrderItems({ onSelect }) {
  return (
    <>
      <p className="order-group">Pedí por</p>
      <ul className="order-list">
        {ORDER_OPTIONS.map((o) => (
          <OrderItem key={o.id} option={o} onSelect={onSelect} />
        ))}
      </ul>
      <p className="order-group">Más</p>
      <ul className="order-list">
        {MORE_OPTIONS.map((o) => (
          <OrderItem key={o.id} option={o} onSelect={onSelect} />
        ))}
      </ul>
    </>
  );
}

/* Botón "Pedí tus Cookies" del nav: abre un menú con las opciones en vez de ir directo a WhatsApp. */
export default function OrderMenu() {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className="order-menu" ref={wrapRef}>
      <button
        type="button"
        className="btn btn-primary header-cta order-trigger"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="order-dropdown"
        onClick={() => setOpen((o) => !o)}
      >
        Pedí tus Cookies
        <svg className="order-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      <div id="order-dropdown" className={`order-dropdown ${open ? 'is-open' : ''}`} inert={!open}>
        <OrderItems onSelect={() => setOpen(false)} />
      </div>
    </div>
  );
}
