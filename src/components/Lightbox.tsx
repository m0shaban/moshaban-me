import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export interface LightboxEntry {
  src: string;
  title: string;
  subtitle?: string;
}

interface LightboxProps {
  items: LightboxEntry[];
  index: number | null;
  closeLabel: string;
  onClose: () => void;
  onChange: (next: number) => void;
}

export function Lightbox({ items, index, closeLabel, onClose, onChange }: LightboxProps) {
  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') onChange((index + 1) % items.length);
      else if (e.key === 'ArrowLeft') onChange((index - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, items.length, onChange, onClose]);

  if (index === null || !items[index]) return null;
  const current = items[index];

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="lightbox-box">
        <div className="lightbox-bar">
          <div>
            <strong>{current.title}</strong>
            {current.subtitle && (
              <div style={{ fontSize: 12.5, color: '#a1a1aa', marginTop: 2 }}>
                {current.subtitle}
              </div>
            )}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <button
              type="button"
              className="ctrl-btn"
              style={{ background: 'transparent', color: '#fafafa', borderColor: 'rgba(255,255,255,0.2)' }}
              onClick={() => onChange((index - 1 + items.length) % items.length)}
              aria-label="Previous"
            >
              <ChevronRight size={16} />
            </button>
            <span className="mono" style={{ fontSize: 12, color: '#a1a1aa', padding: '0 4px' }}>
              {index + 1}/{items.length}
            </span>
            <button
              type="button"
              className="ctrl-btn"
              style={{ background: 'transparent', color: '#fafafa', borderColor: 'rgba(255,255,255,0.2)' }}
              onClick={() => onChange((index + 1) % items.length)}
              aria-label="Next"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              className="ctrl-btn"
              style={{ background: 'transparent', color: '#fafafa', borderColor: 'rgba(255,255,255,0.2)' }}
              onClick={onClose}
              aria-label={closeLabel}
            >
              <X size={16} />
            </button>
          </div>
        </div>
        <img src={current.src} alt={current.title} />
      </div>
    </div>
  );
}
