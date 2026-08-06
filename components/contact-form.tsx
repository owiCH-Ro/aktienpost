"use client";

import { useState } from "react";

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success" }
  | { kind: "error"; message: string };

const SUBJECT_OPTIONS = [
  "General question",
  "Question about the strategy",
  "Technical issue",
  "Cancellation / billing",
  "Other",
] as const;

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  // Controlled because the phone input only renders when the user
  // asks to be called back — keeps the base form lean.
  const [wantsPhone, setWantsPhone] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ kind: "submitting" });
    setFieldErrors({});

    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get("name") || ""),
      email: String(fd.get("email") || ""),
      subject: String(fd.get("subject") || ""),
      message: String(fd.get("message") || ""),
      wantsPhone: fd.get("wantsPhone") === "on",
      phone: String(fd.get("phone") || ""),
      wantsDemo: fd.get("wantsDemo") === "on",
      website: String(fd.get("website") || ""), // honeypot
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setStatus({ kind: "success" });
        form.reset();
        return;
      }
      if (data?.error === "validation" && data.fields) {
        setFieldErrors(data.fields);
        setStatus({ kind: "idle" });
        return;
      }
      if (data?.error === "rate_limited") {
        setStatus({
          kind: "error",
          message:
            "You've reached the message limit for this hour. Please try again later.",
        });
        return;
      }
      setStatus({
        kind: "error",
        message:
          "Sorry, your message couldn't be sent. Please try again or email us directly at info@stockpost.ai.",
      });
    } catch {
      setStatus({
        kind: "error",
        message:
          "Sorry, your message couldn't be sent. Please try again or email us directly at info@stockpost.ai.",
      });
    }
  }

  if (status.kind === "success") {
    return (
      <div className="rounded-xl border border-bullish/30 bg-bullish/5 p-8">
        <h3 className="font-serif text-[22px] text-navy">Message sent.</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-ink/85">
          Thanks for reaching out. We usually reply within 24 hours.
        </p>
      </div>
    );
  }

  const submitting = status.kind === "submitting";

  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-col gap-5 rounded-xl border border-line bg-white p-5 sm:p-8"
      noValidate
    >
      <Field
        label="Name"
        name="name"
        type="text"
        autoComplete="name"
        required
        error={fieldErrors.name}
      />
      <Field
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        required
        error={fieldErrors.email}
      />

      <label className="flex flex-col gap-2">
        <span className="text-[11px] uppercase tracking-[0.18em] text-secondary">
          Subject
        </span>
        <select
          name="subject"
          defaultValue=""
          required
          className={inputClass(!!fieldErrors.subject)}
        >
          <option value="" disabled>
            Please choose …
          </option>
          {SUBJECT_OPTIONS.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
        {fieldErrors.subject && <ErrorMsg>{fieldErrors.subject}</ErrorMsg>}
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-[11px] uppercase tracking-[0.18em] text-secondary">
          Message
        </span>
        <textarea
          name="message"
          required
          rows={7}
          className={inputClass(!!fieldErrors.message)}
        />
        {fieldErrors.message && <ErrorMsg>{fieldErrors.message}</ErrorMsg>}
      </label>

      {/* Optional call-back + demo checkboxes. Both funnel through
          to the /api/contact email body so we can triage faster. */}
      <div className="flex flex-col gap-3 rounded-lg border border-line bg-cream-dark/30 px-4 py-4">
        <label className="flex items-start gap-3 text-[14px] leading-relaxed text-ink/85">
          <input
            type="checkbox"
            name="wantsPhone"
            checked={wantsPhone}
            onChange={(e) => setWantsPhone(e.target.checked)}
            className="mt-[3px] h-4 w-4 flex-none accent-gold"
          />
          <span>I'd like to be contacted by phone</span>
        </label>

        {wantsPhone && (
          <label className="mt-1 flex flex-col gap-2 pl-7">
            <span className="text-[11px] uppercase tracking-[0.18em] text-secondary">
              Phone number
            </span>
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+1 …"
              className={inputClass(!!fieldErrors.phone)}
            />
            {fieldErrors.phone && <ErrorMsg>{fieldErrors.phone}</ErrorMsg>}
          </label>
        )}

        <label className="flex items-start gap-3 text-[14px] leading-relaxed text-ink/85">
          <input
            type="checkbox"
            name="wantsDemo"
            className="mt-[3px] h-4 w-4 flex-none accent-gold"
          />
          <span>
            I'd like a personal walkthrough of the strategy (about
            15&nbsp;min)
          </span>
        </label>
      </div>

      {/* Honeypot — hidden to humans, irresistible to naive bots. */}
      <label
        className="hidden"
        aria-hidden
        tabIndex={-1}
        style={{ position: "absolute", left: "-9999px" }}
      >
        Website
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </label>

      {status.kind === "error" && (
        <p className="rounded-md border border-bearish/30 bg-bearish/5 px-4 py-3 text-[14px] text-bearish">
          {status.message}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-[48px] w-full items-center justify-center rounded-md bg-gold px-6 py-3 text-base font-medium text-white transition-colors hover:bg-gold-dark disabled:opacity-60 sm:w-auto sm:self-start sm:text-[15px]"
      >
        {submitting ? "Sending …" : "Send message"}
      </button>
    </form>
  );
}

// ---------------------------------------------------------------------------
// Small presentational helpers (shared across auth forms below if needed).
// ---------------------------------------------------------------------------

function inputClass(hasError: boolean): string {
  // 16px on mobile prevents iOS Safari from auto-zooming on focus; we step
  // back down to 15px from the sm breakpoint where that quirk doesn't apply.
  return [
    "w-full rounded-md border bg-cream-dark/20 px-4 py-3 text-[16px] text-ink sm:py-2.5 sm:text-[15px]",
    "placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-gold/40",
    hasError ? "border-bearish/60" : "border-line",
  ].join(" ");
}

function Field(props: {
  label: string;
  name: string;
  type: string;
  autoComplete?: string;
  required?: boolean;
  error?: string;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[11px] uppercase tracking-[0.18em] text-secondary">
        {props.label}
      </span>
      <input
        name={props.name}
        type={props.type}
        autoComplete={props.autoComplete}
        required={props.required}
        className={inputClass(!!props.error)}
      />
      {props.error && <ErrorMsg>{props.error}</ErrorMsg>}
    </label>
  );
}

function ErrorMsg({ children }: { children: React.ReactNode }) {
  return <span className="text-[13px] text-bearish">{children}</span>;
}
