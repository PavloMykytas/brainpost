"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Phase = "idle" | "recording" | "transcribing";

type VoiceInputButtonProps = {
  /** Called with trimmed transcript; merge into your field in the parent. */
  onTranscript: (text: string) => void;
  disabled?: boolean;
  className?: string;
};

function pickMimeType(): string | undefined {
  const candidates = [
    "audio/webm;codecs=opus",
    "audio/webm",
    "audio/mp4",
  ];
  return candidates.find((t) => MediaRecorder.isTypeSupported(t));
}

export function VoiceInputButton({
  onTranscript,
  disabled,
  className,
}: VoiceInputButtonProps) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [localError, setLocalError] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const streamRef = useRef<MediaStream | null>(null);

  const stopTracks = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  }, []);

  useEffect(() => () => stopTracks(), [stopTracks]);

  const transcribeBlob = useCallback(
    async (blob: Blob) => {
      const ext = blob.type.includes("mp4") ? "m4a" : "webm";
      const fd = new FormData();
      fd.set("file", blob, `recording.${ext}`);
      const res = await fetch("/api/transcribe", { method: "POST", body: fd });
      const data = (await res.json()) as { text?: string; error?: string };
      if (!res.ok) {
        throw new Error(data.error || "Transcription failed.");
      }
      if (!data.text?.trim()) {
        throw new Error("No speech detected. Try again.");
      }
      onTranscript(data.text.trim());
    },
    [onTranscript],
  );

  const stopRecording = useCallback(() => {
    const mr = mediaRecorderRef.current;
    if (!mr || mr.state === "inactive") return;

    setPhase("transcribing");
    const mimeType = mr.mimeType || "audio/webm";

    mr.onstop = () => {
      stopTracks();
      mediaRecorderRef.current = null;
      const parts = chunksRef.current;
      chunksRef.current = [];
      const blob = new Blob(parts, { type: mimeType });
      void (async () => {
        try {
          await transcribeBlob(blob);
          setLocalError(null);
        } catch (e) {
          setLocalError(e instanceof Error ? e.message : "Transcription failed.");
        } finally {
          setPhase("idle");
        }
      })();
    };

    mr.stop();
  }, [stopTracks, transcribeBlob]);

  const startRecording = useCallback(async () => {
    if (disabled || phase !== "idle") return;
    setLocalError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const mimeType = pickMimeType();
      const mr = new MediaRecorder(
        stream,
        mimeType ? { mimeType } : undefined,
      );
      mediaRecorderRef.current = mr;
      chunksRef.current = [];
      mr.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      mr.start(250);
      setPhase("recording");
    } catch {
      setLocalError("Microphone unavailable or permission denied.");
    }
  }, [disabled, phase]);

  const onClick = useCallback(() => {
    if (disabled || phase === "transcribing") return;
    if (phase === "recording") stopRecording();
    else void startRecording();
  }, [disabled, phase, startRecording, stopRecording]);

  const label =
    phase === "recording"
      ? "Stop and transcribe"
      : phase === "transcribing"
        ? "Transcribing…"
        : "Speak (any language)";

  return (
    <div className={className}>
      <button
        type="button"
        onClick={onClick}
        disabled={disabled || phase === "transcribing"}
        aria-pressed={phase === "recording"}
        aria-label={label}
        title={label}
        className="inline-flex h-10 w-10 items-center justify-center rounded-md transition-opacity disabled:pointer-events-none disabled:opacity-40"
        style={{
          background:
            phase === "recording" ? "var(--accent-deep)" : "rgba(0,0,0,.06)",
          color: phase === "recording" ? "#fff" : "var(--ink-3)",
        }}
      >
        {phase === "transcribing" ? (
          <span
            className="inline-block h-4 w-4 rounded-full"
            style={{
              border: "2px solid var(--ink-3)",
              borderTopColor: "transparent",
              animation: "spin 1s linear infinite",
            }}
            aria-hidden
          />
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.91-3c-.49 0-.9.36-.98.85C16.52 14.2 14.47 16 12 16s-4.52-1.8-4.93-4.15c-.08-.49-.49-.85-.98-.85-.61 0-1.09.54-1 1.14.49 3 3.1 5.36 6.91 5.86V21c0 .55.45 1 1 1s1-.45 1-1v-2.08c3.81-.5 6.42-2.86 6.91-5.86.1-.6-.39-1.14-1-1.14z" />
          </svg>
        )}
      </button>
      {localError ? (
        <p
          className="mt-1 max-w-[200px] text-[11px] font-medium leading-snug"
          style={{ color: "var(--accent-deep)" }}
          role="alert"
        >
          {localError}
        </p>
      ) : null}
    </div>
  );
}
