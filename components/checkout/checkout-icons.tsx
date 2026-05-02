export function ApplePayLogo() {
  return (
    <span className="inline-flex items-center gap-1 text-white">
      <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden>
        <path d="M11.2 8.4c0-1.6 1.3-2.4 1.4-2.4-.7-1.1-2-1.2-2.4-1.3-1-.1-2 .6-2.5.6S6.4 4.7 5.5 4.7c-1.1 0-2.1.7-2.7 1.7-1.2 2-.3 5 .8 6.6.6.8 1.3 1.7 2.2 1.7.9 0 1.2-.6 2.3-.6s1.4.6 2.3.6c.9 0 1.6-.8 2.2-1.6.7-.9 1-1.8 1-1.8s-1.9-.7-1.9-2.9zM9.7 3.6c.5-.6.8-1.4.7-2.2-.7 0-1.5.5-2 1.1-.4.5-.8 1.4-.7 2.1.8.1 1.5-.4 2-1z" />
      </svg>
      <span className="text-[16px] font-semibold">Pay</span>
    </span>
  );
}

export function GPayLogo() {
  return (
    <span className="inline-flex items-center gap-1.5 text-white">
      <span className="text-[16px] font-semibold">
        <span style={{ color: "#4285F4" }}>G</span>
        <span style={{ color: "#EA4335" }}>·</span>
      </span>
      <span className="text-[16px] font-semibold">Pay</span>
    </span>
  );
}

export function PayPalLogo() {
  return (
    <span
      className="inline-flex items-center gap-0.5 text-[18px] font-semibold italic"
      style={{ fontFamily: "var(--font-inter-tight), ui-sans-serif, system-ui" }}
    >
      <span style={{ color: "#003087" }}>Pay</span>
      <span style={{ color: "#009CDE" }}>Pal</span>
    </span>
  );
}

export function CardIcon() {
  return (
    <svg width="22" height="16" viewBox="0 0 22 16" fill="none" aria-hidden>
      <rect
        x=".5"
        y=".5"
        width="21"
        height="15"
        rx="2"
        stroke="var(--ink-4)"
        strokeWidth=".8"
      />
      <rect x="0" y="3" width="22" height="3" fill="var(--ink-4)" opacity=".4" />
      <rect x="3" y="9" width="6" height="2" rx=".5" fill="var(--ink-4)" opacity=".6" />
    </svg>
  );
}

export function LockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <rect
        x="2.5"
        y="6"
        width="9"
        height="7"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M4.5 6V4a2.5 2.5 0 0 1 5 0v2"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}
