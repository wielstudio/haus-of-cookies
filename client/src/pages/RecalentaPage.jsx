import { useEffect } from 'react';
import RecalentaSection from '../components/RecalentaSection';
import { useT } from '../i18n/I18nProvider';

export default function RecalentaPage() {
  const t = useT();
  useEffect(() => {
    document.title = t('Cómo recalentar tus cookies - Haus of Cookies');
  }, []);

  return (
    <div className="page-top">
      <RecalentaSection />
    </div>
  );
}
