import { useEffect, useRef, useState } from 'react';
import { ordered, useSiteContent } from '../content/siteContent';
import {
  GiftCardIcon,
  MercadoPagoIcon,
  PedidosYaIcon,
  PromosIcon,
  RappiIcon,
  WhatsAppIcon,
} from './Icons';
import { useT } from '../i18n/I18nProvider';
import { getExternalLinkProps } from '../utils/appDeepLink';

/* Opciones para pedir. Sin destino real (enlace vacío o "#") = "Próximamente". Orden y visibilidad: panel. */
function buildOptions({ LINKS, MOCK_LINKS, WHATSAPP_PHONE, WHATSAPP_OFF }) {
  const isMock = (href) => !href || href === '#';
  return {
    order: [
      { id: 'whatsapp', link: 'whatsapp', label: 'WhatsApp', hint: `${WHATSAPP_PHONE}${WHATSAPP_OFF ? ` · ${WHATSAPP_OFF}` : ''}`, rawHint: true, href: LINKS.whatsapp, icon: <WhatsAppIcon size={22} className="order-ico-wa" /> },
      { id: 'mercadopago', link: 'mercadoPago', label: 'Mercado Pago', hint: 'Menú online', href: LINKS.mercadoPago, icon: <MercadoPagoIcon size={24} /> },
      { id: 'rappi', link: 'rappi', label: 'Rappi', hint: 'Delivery', href: LINKS.rappi, icon: <RappiIcon size={24} /> },
      { id: 'pedidosya', link: 'pedidosYa', label: 'PedidosYa', hint: 'Delivery', href: LINKS.pedidosYa, icon: <PedidosYaIcon size={24} /> },
    ],
    more: [
      { id: 'promos', label: 'Promos', hint: 'Próximamente', href: MOCK_LINKS.promos, mock: true, icon: <PromosIcon size={22} /> },
      { id: 'giftcard', link: 'giftCard', label: 'Gift Card', hint: isMock(MOCK_LINKS.giftCard) ? 'Próximamente' : 'Comprar', href: MOCK_LINKS.giftCard, mock: isMock(MOCK_LINKS.giftCard), icon: <GiftCardIcon size={22} /> },
    ],
  };
}

function OrderItem({ option, onSelect }) {
  const t = useT();
  const props = option.mock
    ? {
        href: option.href,
        onClick: (e) => {
          e.preventDefault();
          onSelect?.();
        },
      }
    : { ...getExternalLinkProps(option.href), onClick: () => onSelect?.() };

  return (
    <li>
      <a className={`order-item ${option.mock ? 'is-mock' : ''}`} data-ui={`order.options.${option.id}`} data-link={option.link} {...props}>
        <span className="order-item-icon">{option.icon}</span>
        <span className="order-item-text">
          <strong>{t(option.label)}</strong>
          <small>{option.rawHint ? option.hint : t(option.hint)}</small>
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
  const t = useT();
  const site = useSiteContent();
  const { order, more } = buildOptions(site);
  return (
    <>
      <p className="order-group">{t("Pedí por")}</p>
      <ul className="order-list">
        {ordered(site.UI, 'order.options', order).map((o) => (
          <OrderItem key={o.id} option={o} onSelect={onSelect} />
        ))}
      </ul>
      <p className="order-group">{t("Más")}</p>
      <ul className="order-list">
        {ordered(site.UI, 'order.options', more).map((o) => (
          <OrderItem key={o.id} option={o} onSelect={onSelect} />
        ))}
      </ul>
    </>
  );
}

/* Botón "Pedí tus Cookies" del nav: al hacer clic va directo a WhatsApp; con solo pasar el mouse por encima
   (hover) se despliega el mini menú con las demás opciones de pedido. En pantallas táctiles (sin hover) el primer
   toque abre el menú, y WhatsApp es la primera opción. */
export default function OrderMenu() {
  const { LINKS } = useSiteContent();
  const t = useT();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const closeTimer = useRef(null);
  const canHover = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const openNow = () => {
    clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const closeSoon = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(false), 160); // pequeña tolerancia al mover el mouse hacia el menú
  };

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

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  return (
    <div
      className="order-menu"
      ref={wrapRef}
      onMouseEnter={() => canHover() && openNow()}
      onMouseLeave={() => canHover() && closeSoon()}
      onFocus={(e) => e.target.matches?.(':focus-visible') && openNow()}
      onBlur={(e) => !wrapRef.current?.contains(e.relatedTarget) && closeSoon()}
    >
      <a
        href={LINKS.whatsapp}
        data-ui="header.order"
        data-link="whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary header-cta order-trigger"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="order-dropdown"
        onClick={(e) => {
          if (!canHover()) {
            e.preventDefault();
            setOpen((o) => !o);
          }
        }}
      >
        {t("Pedí tus Cookies")}
        <svg className="order-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </a>

      {/* puente invisible entre el botón y el menú: el hover no se corta al bajar el mouse */}
      <div id="order-dropdown" className={`order-dropdown ${open ? 'is-open' : ''}`} inert={!open}>
        <OrderItems onSelect={() => setOpen(false)} />
      </div>
    </div>
  );
}
