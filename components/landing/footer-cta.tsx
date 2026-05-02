import Link from "next/link";
import { Synapse } from "./synapse";

export function FooterCTA() {
  return (
    <section
      className="relative grain overflow-hidden px-6 py-24 md:py-32"
      style={{ background: "var(--ink)", color: "var(--cream)" }}
    >
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-50"
        aria-hidden
      >
        <Synapse density={26} brightCount={3} seed={11} />
      </div>
      <div className="relative mx-auto max-w-[820px] text-center">
        <h2 className="h-display text-balance text-[56px] md:text-[80px]">
          Stop writing todos.
          <br />
          Start{" "}
          <span className="font-serif italic" style={{ color: "var(--accent-soft)" }}>
            posting
          </span>
          .
        </h2>
        <p className="mt-6 text-[17px]" style={{ color: "rgba(244,239,230,.7)" }}>
          One thought at a time. Brainpost handles the rest.
        </p>
        <div className="mt-10 flex justify-center">
          <Link href="/signup" className="btn-accent">
            Try it now
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden
            >
              <path
                d="M1 7h12m0 0L8 2m5 5l-5 5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
