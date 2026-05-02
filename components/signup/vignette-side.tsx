import Link from "next/link";
import { Brandmark } from "@/components/landing/brandmark";
import { Synapse } from "@/components/landing/synapse";

export function VignetteSide() {
  return (
    <div
      className="grain relative flex h-full min-h-screen flex-col justify-between overflow-hidden p-10"
      style={{ background: "var(--ink)", color: "var(--cream)" }}
    >
      <div className="absolute inset-0 opacity-60" aria-hidden>
        <Synapse density={32} brightCount={5} seed={7} />
      </div>
      <Link href="/" className="relative flex items-center gap-2">
        <Brandmark size={22} className="text-[var(--cream)]" />
        <span className="text-[17px] font-semibold tracking-tight">Brainpost</span>
      </Link>
      <div className="relative">
        <div
          className="card mb-4 p-5"
          style={{
            background: "rgba(251,248,241,0.06)",
            border: ".5px solid rgba(244,239,230,.15)",
            color: "var(--cream)",
            boxShadow: "none",
          }}
        >
          <div
            className="mb-3 text-[10.5px] font-semibold uppercase tracking-[.14em]"
            style={{ color: "rgba(244,239,230,.5)" }}
          >
            The thought
          </div>
          <div
            className="font-mono text-[14px] leading-relaxed"
            style={{ color: "rgba(244,239,230,.85)" }}
          >
            need to renew passport before the iceland trip in june — also tell
            sam I can&apos;t do dinner thursday
            <span className="caret" style={{ background: "var(--accent)" }} />
          </div>
        </div>
        <div className="my-2 flex justify-center">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
            <path
              d="M10 4v12m0 0l-4-4m4 4l4-4"
              stroke="var(--accent)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div
          className="card p-5"
          style={{
            background: "rgba(251,248,241,0.06)",
            border: ".5px solid rgba(244,239,230,.15)",
            color: "var(--cream)",
            boxShadow: "none",
          }}
        >
          <div
            className="mb-3 text-[10.5px] font-semibold uppercase tracking-[.14em]"
            style={{ color: "rgba(244,239,230,.5)" }}
          >
            The task
          </div>
          <div className="mb-3 text-[16px] font-semibold">Renew passport</div>
          <div className="mb-3 flex gap-1.5">
            <span
              className="rounded px-2 py-0.5 text-[11px]"
              style={{
                background: "rgba(224,99,28,.25)",
                color: "var(--accent-soft)",
              }}
            >
              Travel
            </span>
            <span
              className="rounded px-2 py-0.5 text-[11px]"
              style={{
                background: "rgba(244,239,230,.1)",
                color: "rgba(244,239,230,.7)",
              }}
            >
              Before May 1
            </span>
          </div>
          <div className="text-[12px]" style={{ color: "rgba(244,239,230,.55)" }}>
            + subtask · Text Sam re: Thursday dinner
          </div>
        </div>
      </div>
      <p
        className="font-serif relative text-[20px] italic"
        style={{ color: "rgba(244,239,230,.7)", maxWidth: 380 }}
      >
        &ldquo;I used to keep three apps open just to write a single todo. Now I
        just post.&rdquo;
        <span
          className="mt-3 block font-sans text-[12px] not-italic"
          style={{ fontStyle: "normal" }}
        >
          — Halcyon design team
        </span>
      </p>
    </div>
  );
}
