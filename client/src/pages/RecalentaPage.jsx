import { useEffect } from 'react';
import RecalentaSection from '../components/RecalentaSection';

export default function RecalentaPage() {
  useEffect(() => {
    document.title = 'Cómo recalentar tus cookies — Haus of Cookies';
  }, []);

  return (
    <div className="page-top">
      <RecalentaSection />
    </div>
  );
}
