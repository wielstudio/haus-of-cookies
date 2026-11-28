import { Suspense, lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';

/* Las páginas secundarias se descargan solo cuando se visitan (code splitting). */
const MenuPage = lazy(() => import('./pages/MenuPage'));
const RecalentaPage = lazy(() => import('./pages/RecalentaPage'));
/* Panel de administración (MOCK, sin servidor): se carga aparte y no usa el Layout del sitio. */
const AdminApp = lazy(() => import('./admin/AdminApp'));

export default function App() {
  return (
    <Routes>
      <Route path="admin/*" element={<Suspense fallback={null}><AdminApp /></Suspense>} />
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="menu" element={<MenuPage />} />
        <Route path="recalenta" element={<RecalentaPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
