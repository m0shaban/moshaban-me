import { useEffect } from 'react';
import { createPortal } from 'react-dom';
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
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.__lenis?.stop();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') onChange((index + 1) % items.length);
      else if (e.key === 'ArrowLeft') onChange((index - 1 + items.length) % items.length);
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.__lenis?.start();
      window.removeEventListener('keydown', onKey);
    };
  }, [index, items.length, onChange, onClose]);

  if (index === null || !items[index] || typeof document === 'undefined') return null;
  const current = items[index];

  return createPortal(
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
              <div style={{ fontSize: 13, color: '#d4d4d8', marginTop: 4 }}>
                {current.subtitle}
              </div>
            )}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
            {items.length > 1 && (
              <>
                <button
                  type="button"
                  className="ctrl-btn lightbox-ctrl"
                  onClick={() => onChange((index - 1 + items.length) % items.length)}
                  aria-label="Previous"
                >
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
                <span className="mono" style={{ fontSize: 12, color: '#d4d4d8', padding: '0 4px' }}>
                  {index + 1}/{items.length}
                </span>
                <button
                  type="button"
                  className="ctrl-btn lightbox-ctrl"
                  onClick={() => onChange((index + 1) % items.length)}
                  aria-label="Next"
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                </button>
              </>
            )}
            <button
              type="button"
              className="ctrl-btn lightbox-ctrl"
              onClick={onClose}
              aria-label={closeLabel}
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="lightbox-stage">
          <img src={current.src} alt={current.title} />
        </div>
      </div>
    </div>,
    document.body,
  );
}
