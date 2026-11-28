import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { LINKS } from '../data/hausData';
import { QUICK_REPLIES, getReply } from '../utils/botReplies';
import { ArrowUpIcon, ChatIcon, SendIcon, WhatsAppIcon } from './Icons';

/* Chatbot MOCK: responde con texto armado con los datos del sitio (ver utils/botReplies.js). */
const GREETING = {
  from: 'bot',
  text: '¡Hola! Soy el asistente de Haus of Cookies (demo). Preguntame por precios, horarios, envíos o cómo recalentar tus cookies.',
};

function BotLink({ link, onNavigate }) {
  if (link.href) {
    return (
      <a href={link.href} className="chat-link" target="_blank" rel="noopener noreferrer">
        {link.label}
      </a>
    );
  }
  return (
    <Link to={link.to} className="chat-link" onClick={onNavigate}>
      {link.label}
    </Link>
  );
}

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState([GREETING]);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end', behavior: 'smooth' });
  }, [messages, typing, chatOpen]);

  useEffect(() => {
    if (!chatOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setChatOpen(false);
    document.addEventListener('keydown', onKey);
    const t = setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 300);
    return () => {
      document.removeEventListener('keydown', onKey);
      clearTimeout(t);
    };
  }, [chatOpen]);

  function ask(text) {
    if (!text.trim() || typing) return;
    const reply = getReply(text);
    setMessages((m) => [...m, { from: 'user', text }]);
    setTyping(true);
    // más texto = más "pensando"
    const delay = Math.min(1200, 500 + reply.text.length * 4);
    setTimeout(() => {
      setMessages((m) => [...m, { from: 'bot', ...reply }]);
      setTyping(false);
    }, delay);
  }

  function submit(e) {
    e.preventDefault();
    ask(input);
    setInput('');
  }

  const scrollTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <section
        className={`chat-panel ${chatOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-label="Chat con Haus of Cookies"
        aria-hidden={!chatOpen}
        inert={!chatOpen}
      >
        <header className="chat-head">
          <div>
            <strong>Haus Bot</strong>
            <span>Asistente de prueba</span>
          </div>
          <button type="button" aria-label="Cerrar chat" onClick={() => setChatOpen(false)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </header>

        <div className="chat-body" aria-live="polite">
          {messages.map((m, i) => (
            <div key={i} className={`chat-msg chat-${m.from}`}>
              <p className="chat-text">{m.text}</p>
              {m.links && (
                <div className="chat-links">
                  {m.links.map((l) => (
                    <BotLink key={l.label} link={l} onNavigate={() => setChatOpen(false)} />
                  ))}
                </div>
              )}
            </div>
          ))}
          {typing && (
            <div className="chat-msg chat-bot chat-typing" aria-label="Escribiendo">
              <span />
              <span />
              <span />
            </div>
          )}
          <div ref={endRef} />
        </div>

        <div className="chat-quick">
          {QUICK_REPLIES.map((q) => (
            <button key={q} type="button" disabled={typing} onClick={() => ask(q)}>
              {q}
            </button>
          ))}
        </div>

        <form className="chat-form" onSubmit={submit}>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Escribí tu consulta…"
            aria-label="Mensaje"
          />
          <button type="submit" aria-label="Enviar" disabled={!input.trim() || typing}>
            <SendIcon size={18} />
          </button>
        </form>
      </section>

      <div className={`fab-stack ${chatOpen ? 'is-chat-open' : ''}`}>
        <a
          href="/"
          className={`fab fab-top ${showTop ? 'is-visible' : ''}`}
          aria-label="Volver arriba"
          tabIndex={showTop ? 0 : -1}
          onClick={scrollTop}
        >
          <ArrowUpIcon size={22} />
        </a>
        <button
          type="button"
          className={`fab fab-chat ${chatOpen ? 'is-open' : ''}`}
          aria-label={chatOpen ? 'Cerrar chat' : 'Abrir chat'}
          aria-expanded={chatOpen}
          onClick={() => setChatOpen((o) => !o)}
        >
          <ChatIcon size={26} className="fab-icon fab-icon-chat" />
          <svg className="fab-icon fab-icon-close" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
        <a
          href={LINKS.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="fab fab-whatsapp"
          aria-label="Escribinos por WhatsApp"
        >
          <WhatsAppIcon size={28} />
        </a>
      </div>
    </>
  );
}
