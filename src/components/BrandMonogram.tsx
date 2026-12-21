interface BrandMonogramProps {
  size?: number;
  className?: string;
}

/**
 * Personal geometric architectural monogram for Eng. Mohamed Shaban El-Atmani (MS / م ع).
 * Distinct from the Nisronix Systems eagle mark to separate personal public identity from company brand.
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
        x="2"
        y="2"
        width="60"
        height="60"
        rx="11"
        fill="var(--monogram-bg)"
        stroke="var(--brass-border)"
        strokeWidth="2"
      />
      <rect
        x="6.5"
        y="6.5"
        width="51"
        height="51"
        rx="7.5"
        fill="none"
        stroke="var(--brass)"
        strokeOpacity="0.24"
        strokeWidth="1"
      />
      {/* Architectural M pillar */}
      <path
        d="M15.5 44V20.5L26.5 33.5L37.5 20.5V44"
        fill="none"
        stroke="var(--monogram-ink)"
        strokeWidth="3.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Sovereign brass S / Ain flourish */}
      <path
        d="M44 23.5C47 21.5 51.2 23 51.2 26.6C51.2 30.2 45.6 31.2 44.2 33.8C42.8 36.4 44.4 41.2 49.4 41.6"
        fill="none"
        stroke="var(--brass)"
        strokeWidth="3.1"
        strokeLinecap="round"
      />
      <circle cx="26.5" cy="43.5" r="2.2" fill="var(--brass)" />
    </svg>
  );
}
