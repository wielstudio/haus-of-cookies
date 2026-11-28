import { useEffect, useState } from 'react';
import { useSiteContent } from '../content/siteContent';
import { BakedDailyBadgeSvg } from './BrandDecor';
import { useT } from '../i18n/I18nProvider';

const ROTATE_MS = 3600;

/* Foto grande de la sección de identidad: va cambiando entre varias (fundido cruzado). */
export default function IdentityGallery() {
  const t = useT();
  const { IDENTITY_IMAGES } = useSiteContent();
  const [active, setActive] = useState(0);
  const [reached, setReached] = useState(0); // solo se descargan la actual y la siguiente
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => setActive((i) => (i + 1) % IDENTITY_IMAGES.length), ROTATE_MS);
    return () => clearInterval(id);
  }, [paused, IDENTITY_IMAGES.length]);

  useEffect(() => {
    setReached((r) => Math.max(r, active));
  }, [active]);

  const visible = IDENTITY_IMAGES.slice(0, Math.min(IDENTITY_IMAGES.length, reached + 2));

  return (
    <div
      className="identity-media reveal reveal-right"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="identity-photo-frame is-gallery">
        {visible.map((img, i) => (
          <img
            key={img.src}
            src={img.src}
            alt={i === active ? t(img.alt) : ''}
            className={i === active ? 'is-active' : ''}
            loading="lazy"
            decoding="async"
            style={{ objectPosition: img.position || '50% 50%' }}
          />
        ))}
        <div className="identity-dots" aria-hidden="true">
          {IDENTITY_IMAGES.map((img, i) => (
            <span key={img.src} className={i === active ? 'is-active' : ''} />
          ))}
        </div>
      </div>
      <div className="identity-sticker" aria-hidden="true">
        <BakedDailyBadgeSvg />
      </div>
    </div>
  );
}
