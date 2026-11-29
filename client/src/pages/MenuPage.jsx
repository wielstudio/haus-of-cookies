import { useEffect } from 'react';
import CookieMenu from '../components/CookieMenu';
import { useT } from '../i18n/I18nProvider';

export default function MenuPage() {
  const t = useT();
  useEffect(() => {
    document.title = t('Menú y precios - Haus of Cookies');
  }, []);

  return (
    <div className="page-top">
      <CookieMenu />
    </div>
  );
}
