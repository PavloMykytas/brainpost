import Link from "next/link";
import { Brandmark } from "./brandmark";

export function Footer() {
  return (
    <footer
      className="px-6 py-14"
      style={{
        background: "var(--cream-2)",
        borderTop: ".5px solid var(--line)",
      }}
    >
      <div className="mx-auto max-w-[1100px]">
        <Link href="/" className="mb-4 flex items-center gap-2">
          <Brandmark size={22} />
          <span className="text-[17px] font-semibold tracking-tight">Brainpost</span>
        </Link>
        <nav
          className="mb-6 flex flex-wrap gap-x-5 gap-y-2 text-[14px] font-medium"
          aria-label="Footer"
        >
          <Link href="/pricing" className="hover:underline" style={{ color: "var(--ink-2)" }}>
            Pricing
          </Link>
          <Link href="/app" className="hover:underline" style={{ color: "var(--ink-2)" }}>
            Product
          </Link>
          <Link href="/signup" className="hover:underline" style={{ color: "var(--ink-2)" }}>
            Sign up
          </Link>
          <Link href="/terms" className="hover:underline" style={{ color: "var(--ink-2)" }}>
            Terms of Use
          </Link>
          <Link href="/privacy" className="hover:underline" style={{ color: "var(--ink-2)" }}>
            Privacy Policy
          </Link>
        </nav>
        <p
          className="text-pretty max-w-[420px] text-[13.5px]"
          style={{ color: "var(--ink-3)" }}
        >
          Made by two friends in Lisbon and Brooklyn. © 2026.{" "}
          <Link href="/terms" className="underline" style={{ color: "var(--ink-2)" }}>
            Terms of Use
          </Link>
          {" · "}
          <Link href="/privacy" className="underline" style={{ color: "var(--ink-2)" }}>
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </footer>
  );
}
