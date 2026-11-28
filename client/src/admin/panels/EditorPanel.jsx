import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, GripVertical, ImagePlus, Lock, Monitor, RefreshCw, RotateCcw, Smartphone, Trash2 } from 'lucide-react';
import { ICON, Switch, TextField, useToast } from '../ui';
import ImagePicker from '../ImagePicker';
import LinksTab from '../LinksTab';
import { moveInList, useDragReorder } from '../useDragReorder';
import en from '../../i18n/en';
import { COMPONENT_IDS, COMPONENT_LABELS, SECTION_LABELS, makeId, resolveSrc } from '../../content/siteContent';

/* Editor visual: el sitio en vivo (iframe) + panel lateral para ordenar secciones, editar textos y cambiar fotos.
   El iframe lee el BORRADOR del panel (?preview=local) y se actualiza solo cuando se guarda (evento `storage`).
   Al hacer clic en un texto o una foto dentro del sitio, el iframe le avisa a este panel (postMessage). */

const TABS = [
  { id: 'sections', label: 'Secciones' },
  { id: 'text', label: 'Textos' },
  { id: 'images', label: 'Imágenes' },
  { id: 'links', label: 'Botones y enlaces' },
];
const EN_KEYS = Object.keys(en);

export default function EditorPanel({ content, update }) {
  const toast = useToast();
  const frameRef = useRef(null);
  const [tab, setTab] = useState('sections');
  const [lang, setLang] = useState('es');
  const [device, setDevice] = useState('desktop');
  const [selKey, setSelKey] = useState(null);
  const [selImage, setSelImage] = useState(null); // { group, id }
  const [selLink, setSelLink] = useState(null); // clave de enlace elegida desde un botón del sitio
  const [selUi, setSelUi] = useState(null);
  const [flashSection, setFlashSection] = useState(null);
  const [frameKey, setFrameKey] = useState(0);

  const post = useCallback((msg) => frameRef.current?.contentWindow?.postMessage(msg, window.location.origin), []);

  // lo que se ve en pantalla para cada texto (con las ediciones aplicadas), según el idioma elegido
  const shown = useCallback(
    (key) => (lang === 'en' ? content.texts.en[key] ?? en[key] ?? key : content.texts.es[key] ?? key),
    [content.texts, lang]
  );

  /* ---- mensajes que manda el sitio (clic en texto / foto) ---- */
  const setTextRef = useRef(() => {});
  const contentRef = useRef(content);
  contentRef.current = content;
  const langRef = useRef(lang);
  langRef.current = lang;

  useEffect(() => {
    function onMessage(e) {
      if (e.origin !== window.location.origin || e.source !== frameRef.current?.contentWindow) return;
      const d = e.data;
      if (d?.type === 'hoc-ready') {
        post({ type: 'hoc-lang', lang: langRef.current });
        return;
      }
      if (d?.type === 'hoc-edit') {
        setTextRef.current(d.key, d.lang, d.value);
        setSelKey(d.key);
        return;
      }
      if (d?.type !== 'hoc-click') return;
      const c = contentRef.current;
      if (d.section) {
        setFlashSection(d.section);
        setTimeout(() => setFlashSection(null), 1400);
      }
      // botón o enlace: abre su configuración (el texto igual se puede editar en el lugar)
      if (d.link || d.ui) {
        setSelLink(d.link);
        setSelUi(d.ui);
        setTab('links');
        return;
      }
      // 1) foto del carrusel (clic directo sobre la foto)
      const findImage = (src) => {
        if (!src) return false;
        const groups = [
          ['hero', c.hero],
          ['identity', c.identity],
          ['featured', c.featured.map((f) => ({ ...f, src: f.image }))],
        ];
        for (const [group, list] of groups) {
          const hit = list.find((i) => resolveSrc(i.src) === src);
          if (hit) {
            setSelImage({ group, id: hit.id });
            setTab('images');
            return true;
          }
        }
        return false;
      };
      if (findImage(d.img)) return;
      // 2) texto editable
      const L = langRef.current;
      const byShown = new Map();
      EN_KEYS.forEach((k) => byShown.set(L === 'en' ? c.texts.en[k] ?? en[k] : c.texts.es[k] ?? k, k));
      for (const text of d.texts || []) {
        const key = byShown.get(text);
        if (key) {
          setSelKey(key);
          setTab('text');
          return;
        }
      }
      if (findImage(d.imgNear)) return;
      if (d.img || d.imgNear) toast('info', 'Esa foto no es de un carrusel', 'Las fotos del menú se cambian desde “Menú y precios”.');
      else toast('info', 'Ese texto no se edita acá', 'Precios, nombres de productos y horarios se editan en sus paneles (Menú y precios, Horarios).');
    }
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [post, toast]);

  useEffect(() => post({ type: 'hoc-lang', lang }), [lang, post]);

  /* ---- Secciones: ordenar y mostrar/ocultar ---- */
  const move = (from, to) =>
    update((c) => {
      if (from === to || to < 0 || to >= c.layout.length) return c;
      const layout = [...c.layout];
      const [item] = layout.splice(from, 1);
      layout.splice(to, 0, item);
      return { ...c, layout };
    });
  const toggleSection = (id, visible) => update((c) => ({ ...c, layout: c.layout.map((s) => (s.id === id ? { ...s, visible } : s)) }));

  /* ---- Textos ---- */
  const setText = (key, which, value) =>
    update((c) => {
      const base = which === 'es' ? key : en[key] ?? key;
      const next = { ...c.texts[which] };
      if (value === base || value === '') delete next[key];
      else next[key] = value;
      return { ...c, texts: { ...c.texts, [which]: next } };
    });
  setTextRef.current = setText;
  const resetText = (key) =>
    update((c) => {
      const es = { ...c.texts.es };
      const enT = { ...c.texts.en };
      delete es[key];
      delete enT[key];
      return { ...c, texts: { es, en: enT } };
    });

  /* ---- Imágenes ---- */
  const patchGroup = (group, id, patch) =>
    update((c) => {
      if (group === 'featured') return { ...c, featured: c.featured.map((f) => (f.id === id ? { ...f, ...patch } : f)) };
      return { ...c, [group]: c[group].map((i) => (i.id === id ? { ...i, ...patch } : i)) };
    });
  const [picker, setPicker] = useState(null); // { group, id | null }
  const onPick = (src) => {
    if (!picker) return;
    if (picker.id) patchGroup(picker.group, picker.id, picker.group === 'featured' ? { image: src } : { src });
    else if (picker.group === 'hero') update((c) => ({ ...c, hero: [...c.hero, { id: makeId('hero'), src }] }));
    else if (picker.group === 'identity') update((c) => ({ ...c, identity: [...c.identity, { id: makeId('idn'), src, alt: 'Foto de Haus of Cookies', position: '50% 50%' }] }));
    setPicker(null);
  };
  const removeImage = (group, id) => {
    const list = content[group];
    if (list.length <= 1) return toast('error', 'No se puede quitar', 'El carrusel necesita al menos una foto.');
    return update((c) => ({ ...c, [group]: c[group].filter((i) => i.id !== id) }));
  };
  const moveImage = (group, idx, delta) => update((c) => ({ ...c, [group]: moveInList(c[group], idx, idx + delta) }));
  const dragImage = (group, from, to) => update((c) => ({ ...c, [group]: moveInList(c[group], from, to) }));

  return (
    <div className="adm-editor">
      <div className="adm-editor-side">
        <div className="adm-segmented" role="tablist" aria-label="Herramientas del editor">
          {TABS.map((t) => (
            <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} aria-pressed={tab === t.id} onClick={() => setTab(t.id)}>
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'sections' && (
          <>
          <SectionsTab layout={content.layout} flash={flashSection} onMove={move} onToggle={toggleSection} onFocus={(id) => post({ type: 'hoc-scroll', section: id })} />
          <section className="adm-card">
            <h2 className="adm-h3">Otros componentes</h2>
            <p className="adm-hint">Prendé o apagá elementos que aparecen en todo el sitio.</p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 10 }}>
              {COMPONENT_IDS.map((id) => (
                <li key={id} className="adm-row-between">
                  <span className={content.components[id] ? '' : 'adm-dimmed'}>{COMPONENT_LABELS[id]}</span>
                  <Switch checked={content.components[id]} onChange={(v) => update((c) => ({ ...c, components: { ...c.components, [id]: v } }))} label={`Mostrar ${COMPONENT_LABELS[id]}`} />
                </li>
              ))}
            </ul>
          </section>
          </>
        )}

        {tab === 'text' && (
          <TextTab content={content} lang={lang} selKey={selKey} setSelKey={setSelKey} shown={shown} setText={setText} resetText={resetText} />
        )}

        {tab === 'links' && <LinksTab content={content} update={update} selLink={selLink} selUi={selUi} onLink={(k) => setSelLink(k)} />}

        {tab === 'images' && (
          <ImagesTab
            content={content}
            sel={selImage}
            setSel={setSelImage}
            onChangeItem={(group, id) => setPicker({ group, id })}
            onAdd={(group) => setPicker({ group, id: null })}
            onRemove={removeImage}
            onMove={moveImage}
            onDrag={dragImage}
            onAlt={(id, alt) => patchGroup('identity', id, { alt })}
          />
        )}
      </div>

      <div className="adm-editor-preview">
        <div className="adm-toolbar">
          <p className="adm-hint" style={{ margin: 0 }}>
            Hacé clic en un texto del sitio y escribí ahí mismo (Enter guarda, Esc cancela). Clic en una foto para cambiarla.
          </p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <div className="adm-lang" role="group" aria-label="Idioma de la vista previa">
              {['es', 'en'].map((l) => (
                <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            <div className="adm-segmented" role="group" aria-label="Tamaño de pantalla">
              <button type="button" aria-pressed={device === 'desktop'} onClick={() => setDevice('desktop')} aria-label="Escritorio">
                <Monitor {...ICON} />
              </button>
              <button type="button" aria-pressed={device === 'mobile'} onClick={() => setDevice('mobile')} aria-label="Celular">
                <Smartphone {...ICON} />
              </button>
            </div>
            <button type="button" className="adm-btn adm-btn-secondary adm-btn-sm" onClick={() => setFrameKey((k) => k + 1)}>
              <RefreshCw {...ICON} /> Recargar
            </button>
          </div>
        </div>
        <div className="adm-editor-stage" style={{ display: 'grid', justifyItems: 'center' }}>
          <iframe
            key={frameKey}
            ref={frameRef}
            title="Vista previa del sitio"
            src="/?preview=local&edit=1"
            style={{ width: device === 'mobile' ? 390 : '100%', height: '100%', border: 0, background: '#fff' }}
          />
        </div>
      </div>

      <ImagePicker open={Boolean(picker)} content={content} onClose={() => setPicker(null)} onPick={onPick} />
    </div>
  );
}

/* ---------------- Pestaña: secciones (drag & drop) ---------------- */
function SectionsTab({ layout, flash, onMove, onToggle, onFocus }) {
  const [dragFrom, setDragFrom] = useState(null);
  const [over, setOver] = useState(null);
  return (
    <section className="adm-card">
      <h2 className="adm-h3">Orden de la página</h2>
      <p className="adm-hint">Arrastrá las secciones para reordenarlas (o usá las flechas). Apagá con el interruptor lo que no quieras mostrar.</p>
      <ol className="adm-sort-list" aria-label="Secciones de la home">
        {layout.map((s, i) => {
          const locked = false;
          return (
            <li
              key={s.id}
              className={`adm-sort-row ${dragFrom === i ? 'adm-sort-dragging' : ''} ${over === i && dragFrom !== null && dragFrom !== i ? 'adm-sort-over' : ''} ${flash === s.id ? 'adm-sort-flash' : ''} ${locked ? 'adm-sort-fixed' : ''}`}
              draggable={!locked}
              onDragStart={(e) => {
                setDragFrom(i);
                e.dataTransfer.effectAllowed = 'move';
                e.dataTransfer.setData('text/plain', s.id);
              }}
              onDragOver={(e) => {
                if (dragFrom === null || locked) return;
                e.preventDefault();
                setOver(i);
              }}
              onDrop={(e) => {
                e.preventDefault();
                if (dragFrom !== null) onMove(dragFrom, i);
                setDragFrom(null);
                setOver(null);
              }}
              onDragEnd={() => {
                setDragFrom(null);
                setOver(null);
              }}
            >
              <span className="adm-drag-handle" aria-hidden="true">
                {locked ? <Lock {...ICON} /> : <GripVertical {...ICON} />}
              </span>
              <button type="button" className="adm-sort-body" style={{ textAlign: 'left', background: 'none', border: 0, cursor: 'pointer', flex: 1, color: 'inherit' }} onClick={() => onFocus(s.id)}>
                <span className="adm-sort-pos">{i + 1}</span>
                <span className={`adm-sort-text ${s.visible ? '' : 'adm-dimmed'}`}>
                  <strong>{SECTION_LABELS[s.id]}</strong>
                </span>
              </button>
              {!locked && (
                <span style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '0 8px' }}>
                  <button type="button" className="adm-icon-btn" aria-label={`Subir ${SECTION_LABELS[s.id]}`} disabled={i === 0} onClick={() => onMove(i, i - 1)}>
                    <ArrowUp {...ICON} />
                  </button>
                  <button type="button" className="adm-icon-btn" aria-label={`Bajar ${SECTION_LABELS[s.id]}`} disabled={i === layout.length - 1} onClick={() => onMove(i, i + 1)}>
                    <ArrowDown {...ICON} />
                  </button>
                  <Switch checked={s.visible} onChange={(v) => onToggle(s.id, v)} label={`Mostrar ${SECTION_LABELS[s.id]}`} />
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/* ---------------- Pestaña: textos ---------------- */
function TextTab({ content, lang, selKey, setSelKey, shown, setText, resetText }) {
  const [q, setQ] = useState('');
  const matches = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return [];
    return EN_KEYS.filter((k) => `${k} ${en[k]} ${content.texts.es[k] || ''} ${content.texts.en[k] || ''}`.toLowerCase().includes(needle)).slice(0, 30);
  }, [q, content.texts]);
  const edited = Object.keys({ ...content.texts.es, ...content.texts.en });

  return (
    <>
      <section className="adm-card">
        {selKey ? (
          <>
            <div className="adm-row-between">
              <h2 className="adm-h3">Editar texto</h2>
              <button type="button" className="adm-btn adm-btn-ghost adm-btn-sm" onClick={() => resetText(selKey)} disabled={!edited.includes(selKey)}>
                <RotateCcw {...ICON} /> Restaurar
              </button>
            </div>
            <TextField
              label="Español"
              value={content.texts.es[selKey] ?? selKey}
              onChange={(v) => setText(selKey, 'es', v)}
              multiline
              rows={Math.min(8, Math.ceil(selKey.length / 38) + 1)}
            />
            <TextField
              label="Inglés"
              value={content.texts.en[selKey] ?? en[selKey] ?? ''}
              onChange={(v) => setText(selKey, 'en', v)}
              multiline
              rows={Math.min(8, Math.ceil(selKey.length / 38) + 1)}
              hint={lang === 'en' ? 'Estás viendo el sitio en inglés.' : undefined}
            />
            {/\{\w+\}/.test(selKey) && <p className="adm-hint">Este texto tiene datos variables entre llaves, por ejemplo {'{n}'}: no los borres.</p>}
          </>
        ) : (
          <p className="adm-hint">Hacé clic en cualquier texto del sitio, o buscalo acá abajo.</p>
        )}
      </section>

      <section className="adm-card">
        <h2 className="adm-h3">Buscar texto</h2>
        <input className="adm-input" type="search" placeholder="Ej.: horarios, WhatsApp, delivery…" aria-label="Buscar texto" value={q} onChange={(e) => setQ(e.target.value)} />
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 4 }}>
          {matches.map((k) => (
            <li key={k}>
              <button type="button" className="adm-part-btn" onClick={() => setSelKey(k)}>
                <span>{shown(k).slice(0, 90)}</span>
              </button>
            </li>
          ))}
        </ul>
        {edited.length > 0 && <p className="adm-hint">{edited.length} texto(s) editado(s).</p>}
      </section>
    </>
  );
}

/* ---------------- Pestaña: imágenes ---------------- */
function ImagesTab({ content, sel, setSel, onChangeItem, onAdd, onRemove, onMove, onDrag, onAlt }) {
  const dHero = useDragReorder((f, t) => onDrag('hero', f, t));
  const dIdn = useDragReorder((f, t) => onDrag('identity', f, t));
  const dFeat = useDragReorder((f, t) => onDrag('featured', f, t));
  const drags = { hero: dHero, identity: dIdn, featured: dFeat };
  const row = (group, item, idx, label, src, extra) => {
    const drag = drags[group];
    const active = sel?.group === group && sel?.id === item.id;
    return (
      <li key={item.id} className={`adm-sort-row ${active ? 'adm-sort-flash' : ''} ${drag.cls(idx)}`} style={{ alignItems: 'center', gap: 10, padding: 8 }} {...drag.rowProps(idx)}>
        <span className="adm-drag-handle" role="img" aria-label="Arrastrar para reordenar" style={{ width: 24, border: 0 }} {...drag.handleProps(idx)}>
          <GripVertical {...ICON} />
        </span>
        <button type="button" onClick={() => setSel({ group, id: item.id })} style={{ border: 0, background: 'none', padding: 0, cursor: 'pointer' }} aria-label={`Seleccionar ${label}`}>
          <img src={resolveSrc(src)} alt="" width="64" height="48" style={{ objectFit: 'cover', borderRadius: 8, display: 'block', background: '#eee' }} />
        </button>
        <span style={{ flex: 1, minWidth: 0 }}>
          <strong style={{ display: 'block', fontSize: 13 }}>{label}</strong>
          {extra}
        </span>
        <button type="button" className="adm-btn adm-btn-secondary adm-btn-sm" onClick={() => onChangeItem(group, item.id)}>
          <ImagePlus {...ICON} /> Cambiar
        </button>
        {group !== 'featured' && (
          <>
            <button type="button" className="adm-icon-btn" aria-label="Subir" disabled={idx === 0} onClick={() => onMove(group, idx, -1)}>
              <ArrowUp {...ICON} />
            </button>
            <button type="button" className="adm-icon-btn" aria-label="Bajar" disabled={idx === content[group].length - 1} onClick={() => onMove(group, idx, 1)}>
              <ArrowDown {...ICON} />
            </button>
            <button type="button" className="adm-icon-btn" aria-label="Quitar foto" onClick={() => onRemove(group, item.id)}>
              <Trash2 {...ICON} />
            </button>
          </>
        )}
      </li>
    );
  };

  return (
    <>
      <section className="adm-card">
        <div className="adm-row-between">
          <h2 className="adm-h3">Portada (fondo rotativo)</h2>
          <button type="button" className="adm-btn adm-btn-ghost adm-btn-sm" onClick={() => onAdd('hero')}>
            Agregar
          </button>
        </div>
        <ol className="adm-sort-list">{content.hero.map((h, i) => row('hero', h, i, `Foto ${i + 1}`, h.src))}</ol>
      </section>

      <section className="adm-card">
        <div className="adm-row-between">
          <h2 className="adm-h3">Identidad (galería)</h2>
          <button type="button" className="adm-btn adm-btn-ghost adm-btn-sm" onClick={() => onAdd('identity')}>
            Agregar
          </button>
        </div>
        <ol className="adm-sort-list">
          {content.identity.map((h, i) =>
            row(
              'identity',
              h,
              i,
              `Foto ${i + 1}`,
              h.src,
              <input className="adm-input" aria-label={`Descripción de la foto ${i + 1}`} placeholder="Descripción (accesibilidad)" value={h.alt || ''} onChange={(e) => onAlt(h.id, e.target.value)} style={{ marginTop: 4, padding: '4px 8px' }} />
            )
          )}
        </ol>
      </section>

      <section className="adm-card">
        <h2 className="adm-h3">Cookies destacadas (carrusel)</h2>
        <ol className="adm-sort-list">{content.featured.map((f, i) => row('featured', f, i, f.name, f.image))}</ol>
      </section>
    </>
  );
}
