// Piezas de interfaz compartidas del panel (sin librería de UI).
import { createContext, useCallback, useContext, useEffect, useId, useRef, useState } from 'react';
import { CircleAlert, CircleCheck, Info, X } from 'lucide-react';

export const ICON = { size: 18, strokeWidth: 1.75, 'aria-hidden': true };

/* ---------- Avisos (toasts) ---------- */
const ToastContext = createContext(() => {});
export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const push = useCallback((type, title, message) => {
    const id = Date.now() + Math.random();
    setToasts((list) => [...list.slice(-3), { id, type, title, message }]);
    setTimeout(() => setToasts((list) => list.filter((x) => x.id !== id)), type === 'error' ? 8000 : 4000);
  }, []);
  const Icon = { success: CircleCheck, error: CircleAlert, info: Info };
  return (
    <ToastContext.Provider value={push}>
      {children}
      <div className="adm-toasts" role="status" aria-live="polite">
        {toasts.map((toast) => {
          const I = Icon[toast.type] || Info;
          return (
            <div key={toast.id} className={`adm-toast adm-toast-${toast.type}`}>
              <I {...ICON} />
              <div>
                <strong>{toast.title}</strong>
                {toast.message && <p>{toast.message}</p>}
              </div>
              <button
                type="button"
                className="adm-icon-btn"
                onClick={() => setToasts((list) => list.filter((x) => x.id !== toast.id))}
                aria-label="Cerrar aviso"
              >
                <X size={16} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

/* ---------- Formularios ---------- */
export function Field({ label, hint, children, id: idProp, error }) {
  const autoId = useId();
  const id = idProp || autoId;
  return (
    <div className="adm-field">
      <label htmlFor={id}>{label}</label>
      {typeof children === 'function' ? children(id) : children}
      {hint && <p className="adm-hint">{hint}</p>}
      {error && <p className="adm-field-error">{error}</p>}
    </div>
  );
}

export function TextField({ label, value, onChange, multiline = false, rows = 3, max, hint, placeholder, type = 'text' }) {
  const Tag = multiline ? 'textarea' : 'input';
  return (
    <Field label={label} hint={hint}>
      {(id) => (
        <Tag
          id={id}
          className="adm-input"
          type={multiline ? undefined : type}
          rows={multiline ? rows : undefined}
          value={value ?? ''}
          maxLength={max}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </Field>
  );
}

export function Switch({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className={`adm-switch ${checked ? 'adm-switch-on' : ''}`}
      onClick={() => onChange(!checked)}
    >
      <span className="adm-switch-knob" />
    </button>
  );
}

/* ---------- Diálogo modal (<dialog> nativo: foco atrapado y Escape) ---------- */
export function Dialog({ open, title, onClose, children, footer, wide = false }) {
  const ref = useRef(null);
  const titleId = useId();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      className={`adm-dialog ${wide ? 'adm-dialog-wide' : ''}`}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      {open && (
        <div className="adm-dialog-inner">
          <header className="adm-dialog-head">
            <h2 id={titleId}>{title}</h2>
            <button type="button" className="adm-icon-btn" onClick={onClose} aria-label="Cerrar">
              <X {...ICON} />
            </button>
          </header>
          <div className="adm-dialog-body">{children}</div>
          {footer && <footer className="adm-dialog-foot">{footer}</footer>}
        </div>
      )}
    </dialog>
  );
}

export function EmptyState({ icon: Icon, title, children }) {
  return (
    <div className="adm-empty">
      {Icon && <Icon size={28} strokeWidth={1.75} aria-hidden="true" />}
      <p className="adm-empty-title">{title}</p>
      {children}
    </div>
  );
}

export const formatDate = (iso) => new Date(iso).toLocaleString('es-AR', { dateStyle: 'short', timeStyle: 'short' });
