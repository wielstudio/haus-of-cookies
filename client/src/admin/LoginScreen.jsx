import { useState } from 'react';
import { Lock, TriangleAlert } from 'lucide-react';
import { ICON } from './ui';
import { DEMO_PASSWORD, DEMO_USER, login } from './adminStore';

export default function LoginScreen({ onLoggedIn }) {
  // Modo trial: las credenciales de demo vienen cargadas, solo hay que apretar "Ingresar"
  const [user, setUser] = useState(DEMO_USER);
  const [password, setPassword] = useState(DEMO_PASSWORD);
  const [error, setError] = useState('');

  function submit(e) {
    e.preventDefault();
    const session = login(user, password);
    if (session) onLoggedIn(session);
    else setError('Usuario o contraseña incorrectos.');
  }

  return (
    <main className="adm-login">
      <form className="adm-login-card" onSubmit={submit} noValidate>
        <div className="adm-login-head">
          <img src="/images/logo-circle.svg" alt="" width="48" height="48" />
          <div>
            <h1>Panel de Haus of Cookies</h1>
            <p>Administrá promos, menú, horarios y preguntas frecuentes.</p>
          </div>
        </div>

        <div className="adm-alert adm-alert-warn">
          <TriangleAlert {...ICON} />
          <p>
            Versión de prueba: usuario <strong>{DEMO_USER}</strong>, contraseña <strong>{DEMO_PASSWORD}</strong>.
          </p>
        </div>

        <div className="adm-field">
          <label htmlFor="adm-user">Usuario</label>
          <input id="adm-user" className="adm-input" autoComplete="username" value={user} maxLength={100} onChange={(e) => setUser(e.target.value)} required />
        </div>
        <div className="adm-field">
          <label htmlFor="adm-pass">Contraseña</label>
          <input
            id="adm-pass"
            className="adm-input"
            type="password"
            autoComplete="current-password"
            value={password}
            maxLength={200}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {error && (
          <p className="adm-field-error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="adm-btn adm-btn-primary adm-btn-block" disabled={!user || !password}>
          <Lock {...ICON} /> Ingresar
        </button>
      </form>
    </main>
  );
}
