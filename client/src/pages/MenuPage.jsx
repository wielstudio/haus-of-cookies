import { useEffect } from 'react';
import CookieMenu from '../components/CookieMenu';

export default function MenuPage() {
  useEffect(() => {
    document.title = 'Menú y precios — Haus of Cookies';
  }, []);

  return (
    <div className="page-top">
      <CookieMenu />
    </div>
  );
}
