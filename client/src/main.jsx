import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { I18nProvider } from './i18n/I18nProvider';
import './styles/index.css';
import { initAnalytics } from './utils/analytics';

initAnalytics();

/* Tras un deploy, una pestaña abierta (o HTML en caché) puede pedir un chunk con hash viejo que ya no existe.
   En ese caso se recarga una sola vez para tomar la versión nueva. */
window.addEventListener('vite:preloadError', (event) => {
  event.preventDefault();
  const KEY = 'hoc-chunk-reload';
  const last = Number(sessionStorage.getItem(KEY) || 0);
  if (Date.now() - last > 30000) {
    sessionStorage.setItem(KEY, String(Date.now()));
    window.location.reload();
  }
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <I18nProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <App />
      </BrowserRouter>
    </I18nProvider>
  </StrictMode>
);
