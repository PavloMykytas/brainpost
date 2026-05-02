import { APIError } from "openai";
import OpenAI from "openai";
import { NextResponse, type NextRequest } from "next/server";

/** Whisper API limit */
const MAX_BYTES = 25 * 1024 * 1024;

export async function POST(req: NextRequest) {
  const key = process.env.OPENAI_API_KEY;
  if (!key) {
    return NextResponse.json(
      { error: "Missing OPENAI_API_KEY. Copy .env.example to .env and add your key." },
      { status: 503 },
    );
  }

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json({ error: "Invalid form data." }, { status: 400 });
  }

  const file = formData.get("file");
  if (!file || !(file instanceof File)) {
    return NextResponse.json({ error: "Missing audio file." }, { status: 400 });
  }
  if (file.size === 0) {
    return NextResponse.json({ error: "Empty recording." }, { status: 400 });
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json(
      { error: "Recording too long. Try a shorter clip (under ~25 MB)." },
      { status: 413 },
    );
  }

  const openai = new OpenAI({ apiKey: key, maxRetries: 1 });

  try {
    const transcription = await openai.audio.transcriptions.create({
      file,
      model: "whisper-1",
      // Omit language so Whisper auto-detects (multilingual).
    });
    const text = transcription.text?.trim() ?? "";
    if (!text) {
      return NextResponse.json({ error: "No speech detected. Try again." }, { status: 422 });
    }
    return NextResponse.json({ text });
  } catch (e) {
    console.error(e);
    if (e instanceof APIError) {
      if (e.status === 401) {
        return NextResponse.json({ error: "Invalid API key. Check OPENAI_API_KEY." }, { status: 401 });
      }
      if (e.status === 429) {
        return NextResponse.json({ error: "Rate limited. Wait a moment and try again." }, { status: 429 });
      }
    }
    return NextResponse.json({ error: "Transcription failed. Try again." }, { status: 500 });
  }
}
