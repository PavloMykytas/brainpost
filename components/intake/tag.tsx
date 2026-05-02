import type { CSSProperties, ReactNode } from "react";

type IntakeTagProps = {
  children: ReactNode;
  tone?: "accent" | "neutral";
};

export function IntakeTag({ children, tone = "accent" }: IntakeTagProps) {
  const style: CSSProperties =
    tone === "accent"
      ? { background: "rgba(224,99,28,.12)", color: "var(--accent-deep)" }
      : { background: "rgba(0,0,0,.06)", color: "var(--ink-2)" };

  return (
    <span className="text-[12px] px-2 py-1 rounded-md" style={style}>
      {children}
    </span>
  );
}
