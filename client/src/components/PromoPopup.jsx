import { useEffect, useState } from 'react';
import { useSiteContent } from '../content/siteContent';
import PromoModal from './PromoModal';

const DELAY_MS = 3000;

/* Pop-up de promo navideña: aparece solo a los 3 s (una vez por sesión) con la primera promo. */
export default function PromoPopup() {
  const { PROMOS } = useSiteContent();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('hoc-popup-seen') === '1') return undefined;
    const t = setTimeout(() => setOpen(true), DELAY_MS);
    return () => clearTimeout(t);
  }, []);

  const close = () => {
    sessionStorage.setItem('hoc-popup-seen', '1');
    setOpen(false);
  };

  return open && PROMOS[0] ? <PromoModal promo={PROMOS[0]} onClose={close} /> : null;
}
