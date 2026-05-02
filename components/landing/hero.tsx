import Link from "next/link";
import { Synapse } from "./synapse";

const DEFAULT_HEADLINE =
  "Drop any thought, however messy. Get back a clean, structured task — title, tags, when, priority, subtasks. In under a second.";

export function Hero({ headline = DEFAULT_HEADLINE }: { headline?: string }) {
  return (
    <section className="relative grain pb-10 pt-16 md:pb-14 md:pt-24">
      <Synapse density={36} brightCount={5} seed={3} />
      <div className="relative mx-auto max-w-[980px] px-6 text-center">
        <div
          className="pill-eyebrow mb-8 inline-flex items-center gap-2 rounded-full px-3 py-1.5"
          style={{
            background: "rgba(255,255,255,.7)",
            border: ".5px solid rgba(0,0,0,.08)",
          }}
        >
          <span
            className="inline-block h-1.5 w-1.5 rounded-full"
            style={{ background: "var(--accent)" }}
          />
          <span className="text-[12.5px]" style={{ color: "var(--ink-2)" }}>
            Now in private beta — invites going out weekly
          </span>
        </div>

        <h1 className="h-display text-balance text-[64px] md:text-[88px]">
          Your brain{" "}
          <span className="font-serif italic" style={{ color: "var(--accent)" }}>
            finally
          </span>
          <br />
          has an inbox.
        </h1>

        <p
          className="text-pretty mx-auto mt-7 max-w-[560px] text-[18px] leading-[1.5] md:text-[19px]"
          style={{ color: "var(--ink-3)" }}
        >
          {headline}
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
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
          <Link
            href="/pricing"
            className="text-[15px] font-semibold underline underline-offset-4"
            style={{ color: "var(--ink-3)" }}
          >
            View pricing
          </Link>
        </div>
      </div>
    </section>
  );
}
