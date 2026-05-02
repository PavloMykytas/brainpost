type BrandmarkProps = {
  size?: number;
  className?: string;
};

export function Brandmark({ size = 22, className }: BrandmarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
    >
      <line
        x1="5"
        y1="6"
        x2="19"
        y2="14"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity=".6"
      />
      <line
        x1="19"
        y1="14"
        x2="9"
        y2="19"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity=".6"
      />
      <line
        x1="5"
        y1="6"
        x2="9"
        y2="19"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity=".6"
      />
      <circle cx="5" cy="6" r="2.4" fill="currentColor" />
      <circle cx="19" cy="14" r="2.4" fill="var(--accent)" />
      <circle cx="9" cy="19" r="2.4" fill="currentColor" />
    </svg>
  );
}
