import { useSiteContent } from '../content/siteContent';

/* Texto de un botón de pedido por WhatsApp, con el número y el 30% OFF debajo. */
export default function WhatsAppLabel({ children }) {
  const { WHATSAPP_OFF, WHATSAPP_PHONE } = useSiteContent();
  return (
    <span className="wa-label">
      <span className="wa-label-main">{children}</span>
      <small className="wa-label-sub">
        {WHATSAPP_PHONE}
        {WHATSAPP_OFF ? ` · ${WHATSAPP_OFF}` : ''}
      </small>
    </span>
  );
}
