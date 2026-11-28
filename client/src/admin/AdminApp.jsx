import { useCallback, useEffect, useRef, useState } from 'react';
import { Clock, FileText, LayoutTemplate, PanelLeftClose, PanelLeftOpen, Eye, History, Image as ImageIcon, LogOut, Megaphone, Menu, MessageCircle, MessageCircleQuestion, Send, UtensilsCrossed } from 'lucide-react';
import { ICON, ToastProvider, useToast } from './ui';
import * as store from './adminStore';
import LoginScreen from './LoginScreen';
import TrialBanner from './TrialBanner';
import EditorPanel from './panels/EditorPanel';
import PromosPanel from './panels/PromosPanel';
import MenuPanel from './panels/MenuPanel';
import HoursPanel from './panels/HoursPanel';
import FaqsPanel from './panels/FaqsPanel';
import ChatPanel from './panels/ChatPanel';
import MenuDocsPanel from './panels/MenuDocsPanel';
import MediaPanel from './panels/MediaPanel';
import HistoryPanel from './panels/HistoryPanel';
import './admin.css';

const NAV = [
  { id: 'editor', label: 'Editor visual', icon: LayoutTemplate, Panel: EditorPanel },
  { id: 'promos', label: 'Promos', icon: Megaphone, Panel: PromosPanel },
  { id: 'menu', label: 'Menú y precios', icon: UtensilsCrossed, Panel: MenuPanel },
  { id: 'menudocs', label: 'Menús PDF (V2 y V3)', icon: FileText, Panel: MenuDocsPanel },
  { id: 'hours', label: 'Horarios', icon: Clock, Panel: HoursPanel },
  { id: 'faqs', label: 'Preguntas frecuentes', icon: MessageCircleQuestion, Panel: FaqsPanel },
  { id: 'chat', label: 'Chat y WhatsApp', icon: MessageCircle, Panel: ChatPanel },
  { id: 'media', label: 'Imágenes', icon: ImageIcon, Panel: MediaPanel },
  { id: 'history', label: 'Historial', icon: History, Panel: HistoryPanel },
];
const AUTOSAVE_MS = 250; // corto: el editor visual muestra el borrador en vivo

const readTab = () => {
  const id = window.location.hash.replace(/^#\/?/, '');
  return NAV.some((n) => n.id === id) ? id : 'editor';
};

/* Panel de administración (/admin). MOCK: sin servidor ni base de datos, todo queda en este navegador. */
export default function AdminApp() {
  const [session, setSession] = useState(() => store.getSession());

  useEffect(() => {
    document.title = 'Panel — Haus of Cookies';
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  return (
    <div className="adm-root">
      <ToastProvider>
        <TrialBanner />
        {session ? (
          <Shell user={session.user} onLoggedOut={() => setSession(null)} />
        ) : (
          <LoginScreen onLoggedIn={(s) => setSession(s)} />
        )}
      </ToastProvider>
    </div>
  );
}

function Shell({ user, onLoggedOut }) {
  const toast = useToast();
  const [tab, setTab] = useState(readTab);
  const [navOpen, setNavOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem('hoc_admin_sidebar') === 'collapsed'); // solo escritorio
  const toggleCollapsed = () =>
    setCollapsed((c) => {
      localStorage.setItem('hoc_admin_sidebar', c ? 'open' : 'collapsed');
      return !c;
    });
  const [draft, setDraft] = useState(() => store.getDraft());
  const [saveState, setSaveState] = useState('saved'); // saved | dirty
  const [historyKey, setHistoryKey] = useState(0);
  const contentRef = useRef(draft.content);
  const timerRef = useRef(null);

  useEffect(() => {
    const onHash = () => setTab(readTab());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const refresh = useCallback(() => {
    const d = store.getDraft();
    contentRef.current = d.content;
    setDraft(d);
    setSaveState('saved');
  }, []);

  const saveNow = useCallback(() => {
    clearTimeout(timerRef.current);
    try {
      store.saveDraft(contentRef.current);
      setDraft((d) => ({
        ...d,
        unpublished: JSON.stringify(contentRef.current) !== JSON.stringify(d.published?.content),
      }));
      setSaveState('saved');
    } catch (err) {
      toast('error', 'No se pudo guardar', err.message);
    }
  }, [toast]);

  // Los paneles cambian el contenido con update(fn); se guarda solo al instante.
  const update = useCallback(
    (fn) => {
      const content = fn(contentRef.current);
      contentRef.current = content;
      setDraft((d) => ({ ...d, content }));
      setSaveState('dirty');
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(saveNow, AUTOSAVE_MS);
    },
    [saveNow]
  );

  useEffect(() => () => clearTimeout(timerRef.current), []);

  function doPublish() {
    saveNow();
    try {
      const pub = store.publish(user);
      setDraft((d) => ({ ...d, published: pub, unpublished: false }));
      setHistoryKey((k) => k + 1);
      toast('success', 'Cambios publicados', 'El sitio ya muestra los cambios y quedó una nueva versión en el historial.');
    } catch (err) {
      toast('error', 'No se pudo publicar', err.message);
    }
  }

  function logout() {
    saveNow();
    store.logout();
    onLoggedOut();
  }

  const current = NAV.find((n) => n.id === tab) || NAV[0];
  const Panel = current.Panel;
  const dirty = saveState === 'dirty';
  const tone = dirty || draft.unpublished ? 'warn' : 'ok';
  const statusText = dirty ? 'Guardando…' : draft.unpublished ? 'Cambios sin publicar' : 'Todo publicado';

  return (
    <div className={`adm-shell ${navOpen ? 'adm-nav-open' : ''} ${collapsed ? 'adm-collapsed' : ''}`}>
      <a href="#adm-main" className="adm-skip">
        Saltar al contenido
      </a>
      <aside className="adm-sidebar" aria-label="Secciones del panel">
        <div className="adm-brand">
          <img src="/images/logo-circle.svg" alt="" width="36" height="36" />
          <div className="adm-nav-label">
            <strong>Haus of Cookies</strong>
            <span>Panel de administración</span>
          </div>
        </div>
        <nav>
          <ul>
            {NAV.map(({ id, label, icon: Icon }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={`adm-nav-link ${tab === id ? 'adm-nav-active' : ''}`}
                  aria-current={tab === id ? 'page' : undefined}
                  title={label}
                  onClick={() => setNavOpen(false)}
                >
                  <Icon {...ICON} />
                  <span className="adm-nav-label">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="adm-sidebar-foot">
          <a href="/" target="_blank" rel="noreferrer" className="adm-link adm-nav-label">
            Ver el sitio
          </a>
          <span className="adm-user adm-nav-label">Sesión: {user}</span>
          <button type="button" className="adm-btn adm-btn-ghost" onClick={logout}>
            <LogOut {...ICON} /> <span className="adm-nav-label">Cerrar sesión</span>
          </button>
        </div>
      </aside>

      <div className="adm-main-col">
        <header className="adm-topbar">
          <button type="button" className="adm-icon-btn adm-nav-toggle" aria-label="Abrir menú" aria-expanded={navOpen} onClick={() => setNavOpen((o) => !o)}>
            <Menu {...ICON} />
          </button>
          <button type="button" className="adm-icon-btn adm-collapse-btn" aria-label={collapsed ? 'Mostrar la barra lateral' : 'Ocultar la barra lateral'} aria-pressed={collapsed} title={collapsed ? 'Mostrar la barra lateral' : 'Ocultar la barra lateral'} onClick={toggleCollapsed}>
            {collapsed ? <PanelLeftOpen {...ICON} /> : <PanelLeftClose {...ICON} />}
          </button>
          <h1 className="adm-page-title">{current.label}</h1>
          <div className={`adm-status adm-status-${tone}`} role="status" aria-live="polite">
            <span className="adm-status-dot" aria-hidden="true" />
            {statusText}
          </div>
          <a className="adm-btn adm-btn-secondary" href="/" target="_blank" rel="noreferrer">
            <Eye {...ICON} /> Ver sitio
          </a>
          <button type="button" className="adm-btn adm-btn-primary" onClick={doPublish} disabled={!draft.unpublished && !dirty}>
            <Send {...ICON} /> Publicar
          </button>
        </header>

        <main id="adm-main" className={`adm-content ${['editor', 'menudocs'].includes(current.id) ? 'adm-content-wide' : ''}`} tabIndex={-1}>
          <Panel
            key={current.id === 'history' ? `history-${historyKey}` : current.id}
            content={draft.content}
            update={update}
            onRestored={refresh}
          />
        </main>
      </div>
      {navOpen && <button type="button" className="adm-scrim" aria-label="Cerrar menú" onClick={() => setNavOpen(false)} />}
    </div>
  );
}

