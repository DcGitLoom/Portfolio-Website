import { NextResponse } from "next/server";
import { insertSubmission } from "@/lib/db";
import { CATEGORIES, FORMATS, HANDLING, LANGS, channel, copy } from "@/lib/kahani";
import type { Category, Handling, Lang, StoryFormat } from "@/lib/kahani";

/**
 * Stores a story submission, then notifies the channel owner by email.
 *
 * The database is the record and the only place submissions are ever read
 * back from — /admin, behind a single Google account. The email is a
 * notification: if it fails the submission is still safely stored, so a dead
 * Resend key must not cost a contributor their story.
 */

const MAX_STORY = 20_000;
const MAX_FIELD = 320;

function oneOf<T extends string>(allowed: readonly T[], value: unknown): T | null {
  return typeof value === "string" && (allowed as readonly string[]).includes(value)
    ? (value as T)
    : null;
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);

  const lang = oneOf<Lang>(LANGS, body?.lang);
  const format = oneOf<StoryFormat>(FORMATS, body?.format);
  const handling = oneOf<Handling>(HANDLING, body?.handling);
  const category = oneOf<Category>(CATEGORIES, body?.category);

  const story = typeof body?.story === "string" ? body.story.trim() : "";
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";

  const valid =
    lang !== null &&
    format !== null &&
    handling !== null &&
    category !== null &&
    body?.consent === true &&
    email !== "" &&
    email.length <= MAX_FIELD &&
    name.length <= MAX_FIELD &&
    story.length <= MAX_STORY &&
    // A voice submission arrives as a file by email or WhatsApp, so only the
    // written path carries its story in this request.
    (format === "voice" || story !== "");

  if (!valid) {
    return NextResponse.json({ error: "Missing or invalid fields." }, { status: 400 });
  }

  try {
    await insertSubmission({
      lang,
      format,
      category,
      handling,
      name,
      anonymous: body?.anonymous === true,
      email,
      story,
    });
  } catch {
    // The form shows its "email it to us directly" fallback on a failure
    // here, so nothing is silently dropped.
    return NextResponse.json({ error: "Could not store the submission." }, { status: 502 });
  }

  // Labelled in English regardless of the submitter's language — this email is
  // read by the channel owner, not by them. The language they chose is the
  // tag that says which narrator voice the story needs.
  const labels = copy.en.form;
  const summary = [
    `Language: ${lang}`,
    `Format: ${format === "write" ? "written" : "voice note (file follows by email/WhatsApp)"}`,
    `Category: ${labels.categories[category]}`,
    `Handling: ${handling === "exact" ? labels.handlingExact : labels.handlingAdapt}`,
    `Name: ${name || "(anonymous)"}`,
    `Reply to: ${email}`,
  ].join("\n");

  const apiKey = process.env.RESEND_API_KEY;
  if (apiKey) {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: `${channel.name} <onboarding@resend.dev>`,
        to: channel.email,
        reply_to: email,
        subject: `Story submission (${lang}) — ${labels.categories[category]}`,
        text: story ? `${summary}\n\n---\n\n${story}` : summary,
      }),
    }).catch(() => {
      // Best effort. The submission is already stored and readable at /admin.
    });
  }

  return NextResponse.json({ ok: true });
}
