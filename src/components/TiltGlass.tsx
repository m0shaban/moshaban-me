import { useRef, type ReactNode } from 'react';

interface TiltGlassProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  style?: React.CSSProperties;
}

/**
 * Subtle 60fps GPU 3D micro-tilt (+/-3 to 4.5 deg) with a soft brass specular glass glint.
 * Automatically inert on coarse touch pointers and prefers-reduced-motion.
 */
export function TiltGlass({ children, className = '', maxTilt = 4, style }: TiltGlassProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number>(0);

  const canTilt = () => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
    if (window.matchMedia?.('(pointer: coarse)').matches) return false;
    return true;
  };

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt()) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * (maxTilt * 2);
    const ry = (px - 0.5) * (maxTilt * 2);
    const mx = `${(px * 100).toFixed(1)}%`;
    const my = `${(py * 100).toFixed(1)}%`;

    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    rafRef.current = window.requestAnimationFrame(() => {
      el.style.setProperty('--mx', mx);
      el.style.setProperty('--my', my);
      el.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
    });
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    el.style.transform = '';
    el.style.removeProperty('--mx');
    el.style.removeProperty('--my');
  };

  return (
    <div
      ref={ref}
      className={`tilt-glass${className ? ` ${className}` : ''}`}
      style={style}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
    </div>
  );
}
