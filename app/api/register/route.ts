import { NextResponse } from "next/server";

import { sendPlainEmail } from "@/lib/mail";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

// Node runtime — Resend SDK uses Node APIs.
export const runtime = "nodejs";

interface RegisterPayload {
  firstName?: unknown;
  lastName?: unknown;
  email?: unknown;
  plan?: unknown;
  phone?: unknown;
  referral?: unknown;
  /** Honeypot — real users leave this empty. */
  website?: unknown;
}

const ALLOWED_PLANS = ["standard"] as const;
type Plan = (typeof ALLOWED_PLANS)[number];

const PLAN_LABEL: Record<Plan, string> = {
  standard: "US Tech Growth ($49/month)",
};

// Temporary: stockpost.ai isn't verified in Resend yet, so we send via the
// already-verified aktienpost.ch sender domain and route notifications to the
// existing inbox. Switch both to stockpost.ai once that domain is verified.
const FROM = "stockpost.ai Signups <signups@aktienpost.ch>";
const TO = "info@aktienpost.ch";

// 5 sign-ups per IP per hour — accommodates accidental retries without
// opening the door to mass-signup spam.
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 60 * 60 * 1000;

export async function POST(req: Request) {
  // --- Rate limit ---
  const ip = getClientIp(req);
  const rl = checkRateLimit(`register:${ip}`, RATE_LIMIT, RATE_WINDOW_MS);
  if (!rl.allowed) {
    return NextResponse.json(
      { ok: false, error: "rate_limited" },
      { status: 429 },
    );
  }

  // --- Parse body ---
  let body: RegisterPayload;
  try {
    body = (await req.json()) as RegisterPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "bad_json" }, { status: 400 });
  }

  // --- Honeypot: silently accept so the bot thinks it succeeded ---
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true, suppressed: true });
  }

  // --- Validate ---
  const firstName = str(body.firstName, 80);
  const lastName = str(body.lastName, 80);
  const email = str(body.email, 254);
  const phone = str(body.phone, 40); // optional
  const referral = str(body.referral, 2000); // optional
  const planRaw =
    typeof body.plan === "string" ? body.plan.toLowerCase().trim() : "standard";
  const plan: Plan | null = (ALLOWED_PLANS as readonly string[]).includes(planRaw)
    ? (planRaw as Plan)
    : "standard";

  const errors: Record<string, string> = {};
  if (!firstName) errors.firstName = "Please enter your first name.";
  if (!lastName) errors.lastName = "Please enter your last name.";
  if (!email || !isEmail(email)) errors.email = "Please enter a valid email address.";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { ok: false, error: "validation", fields: errors },
      { status: 400 },
    );
  }

  // --- Send notification ---
  const planLabel = PLAN_LABEL[plan!];
  const subject = `[stockpost.ai] New signup: ${firstName} ${lastName} — ${planLabel}`;
  const text =
    `New signup via stockpost.ai\n\n` +
    `First name:    ${firstName}\n` +
    `Last name:     ${lastName}\n` +
    `Email:         ${email}\n` +
    `Plan:          ${planLabel}\n` +
    `Phone:         ${phone ?? "—"}\n` +
    `\n` +
    `How they heard about us:\n` +
    `--------------------------\n` +
    `${referral ?? "—"}\n` +
    `\n` +
    `Action: Please reach out to the customer within 24 hours ` +
    `to activate the subscription.\n`;

  try {
    await sendPlainEmail({
      from: FROM,
      to: TO,
      subject,
      text,
      replyTo: email!,
    });
  } catch (err) {
    console.error("registration notification failed", err);
    return NextResponse.json(
      { ok: false, error: "send_failed" },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function str(v: unknown, max: number): string | null {
  if (typeof v !== "string") return null;
  const trimmed = v.trim();
  if (!trimmed) return null;
  return trimmed.slice(0, max);
}

function isEmail(v: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}
