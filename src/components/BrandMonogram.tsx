interface BrandMonogramProps {
  size?: number;
  className?: string;
}

/**
 * Symmetrical geometric architectural "M" emblem for Eng. Mohamed Shaban El-Atmani.
 * Built with exact polygonal paths for crisp legibility from 16px favicon to 64px+ header.
 */
export function BrandMonogram({ size = 36, className = '' }: BrandMonogramProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="11"
        fill="var(--monogram-bg)"
        stroke="var(--brass-border)"
        strokeWidth="1.75"
      />
      <rect
        x="6"
        y="6"
        width="52"
        height="52"
        rx="7.5"
        fill="none"
        stroke="var(--brass)"
        strokeOpacity="0.28"
        strokeWidth="1"
      />
      <path
        d="M16 45V18H21.5L32 33.2L42.5 18H48V45H43V26.2L32 41.6L21 26.2V45H16Z"
        fill="var(--monogram-ink)"
      />
      <rect x="27" y="46.5" width="10" height="3" rx="1.5" fill="var(--brass)" />
    </svg>
  );
}
