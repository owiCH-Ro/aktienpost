import { NextResponse } from "next/server";

import { sendPlainEmail } from "@/lib/mail";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

// Run on the Node runtime (Resend SDK uses Node APIs).
export const runtime = "nodejs";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  wantsPhone?: unknown;
  phone?: unknown;
  wantsDemo?: unknown;
  /** Honeypot field. Real users leave this empty — bots fill it. */
  website?: unknown;
}

const ALLOWED_SUBJECT = new Set([
  "General question",
  "Question about the strategy",
  "Technical issue",
  "Cancellation / billing",
  "Other",
]);

// Temporary: stockpost.ai isn't verified in Resend yet, so we send via the
// already-verified aktienpost.ch sender domain and route notifications to the
// existing inbox. Switch both to stockpost.ai once that domain is verified.
const FROM = "stockpost.ai Contact <contact@aktienpost.ch>";
const TO = "info@aktienpost.ch";

// 3 submissions per IP per hour.
const RATE_LIMIT = 3;
const RATE_WINDOW_MS = 60 * 60 * 1000;

export async function POST(req: Request) {
  // --- Rate limit ---
  const ip = getClientIp(req);
  const rl = checkRateLimit(`contact:${ip}`, RATE_LIMIT, RATE_WINDOW_MS);
  if (!rl.allowed) {
    return NextResponse.json(
      { ok: false, error: "rate_limited" },
      { status: 429 },
    );
  }

  // --- Parse body ---
  let body: ContactPayload;
  try {
    body = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "bad_json" }, { status: 400 });
  }

  // --- Honeypot: silently accept (look successful to the bot) ---
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true, suppressed: true });
  }

  // --- Validate ---
  const name = str(body.name, 100);
  const email = str(body.email, 254);
  const subjectField = str(body.subject, 64);
  const message = str(body.message, 5000);
  const wantsPhone = body.wantsPhone === true;
  const wantsDemo = body.wantsDemo === true;
  const phone = wantsPhone ? str(body.phone, 40) : null;

  const errors: Record<string, string> = {};
  if (!name) errors.name = "Please enter your name.";
  if (!email || !isEmail(email)) errors.email = "Please enter a valid email address.";
  if (!subjectField || !ALLOWED_SUBJECT.has(subjectField)) errors.subject = "Please choose a subject.";
  if (!message || message.length < 10) errors.message = "Please write a short message (at least 10 characters).";
  if (wantsPhone && (!phone || !/^[+\d][\d\s/().-]{5,}$/.test(phone))) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, error: "validation", fields: errors }, { status: 400 });
  }

  // --- Send ---
  const subject = `[stockpost.ai Contact] ${subjectField} from ${name}`;
  const phoneLine = wantsPhone
    ? `Callback: Yes${phone ? ` (${phone})` : ""}\n`
    : `Callback: No\n`;
  const demoLine = wantsDemo
    ? `Demo:     Yes (personal walkthrough, ~15 min)\n`
    : `Demo:     No\n`;
  const text =
    `New contact request via stockpost.ai\n\n` +
    `Name:     ${name}\n` +
    `Email:    ${email}\n` +
    `Subject:  ${subjectField}\n` +
    phoneLine +
    demoLine +
    `\n` +
    `Message:\n` +
    `-----------\n` +
    `${message}\n`;

  try {
    await sendPlainEmail({
      from: FROM,
      to: TO,
      subject,
      text,
      replyTo: email!,
    });
  } catch (err) {
    console.error("contact send failed", err);
    return NextResponse.json(
      { ok: false, error: "send_failed" },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------

function str(v: unknown, max: number): string | null {
  if (typeof v !== "string") return null;
  const trimmed = v.trim();
  if (!trimmed) return null;
  return trimmed.slice(0, max);
}

function isEmail(v: string): boolean {
  // Intentionally permissive — Resend will reject anything malformed server-side.
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}
