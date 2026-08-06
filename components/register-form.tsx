"use client";

import { useState } from "react";

import { fbqTrack } from "@/components/meta-pixel";

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success" }
  | { kind: "error"; message: string };

// stockpost.ai ships a single plan, so there is no plan picker — the
// `plan` field is sent as a fixed value. `defaultPlan` is kept in the
// signature for backwards compatibility with the /signup?plan= links.
export function RegisterForm({ defaultPlan }: { defaultPlan?: string }) {
  void defaultPlan;
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ kind: "submitting" });
    setFieldErrors({});

    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      firstName: String(fd.get("firstName") || ""),
      lastName: String(fd.get("lastName") || ""),
      email: String(fd.get("email") || ""),
      plan: "standard",
      phone: String(fd.get("phone") || ""),
      referral: String(fd.get("referral") || ""),
      website: String(fd.get("website") || ""), // honeypot
    };

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.ok) {
        setStatus({ kind: "success" });
        // Meta Pixel Lead conversion — fires once per successful registration.
        fbqTrack("Lead", {
          content_name: "Signup",
          content_category: payload.plan,
        });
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
            "Too many signups from this connection. Please try again in an hour.",
        });
        return;
      }
      setStatus({
        kind: "error",
        message:
          "Your signup couldn't be sent. Please try again or email us directly at info@stockpost.ai.",
      });
    } catch {
      setStatus({
        kind: "error",
        message:
          "Your signup couldn't be sent. Please try again or email us directly at info@stockpost.ai.",
      });
    }
  }

  if (status.kind === "success") {
    return (
      <div className="rounded-xl border border-bullish/30 bg-bullish/5 p-8">
        <h3 className="font-serif text-[22px] text-navy">
          Thank you for signing up!
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-ink/85">
          We'll get back to you within 24 hours to activate your
          subscription.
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
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="First name"
          name="firstName"
          type="text"
          autoComplete="given-name"
          required
          error={fieldErrors.firstName}
        />
        <Field
          label="Last name"
          name="lastName"
          type="text"
          autoComplete="family-name"
          required
          error={fieldErrors.lastName}
        />
      </div>

      <Field
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        required
        error={fieldErrors.email}
      />

      {/* Single plan — surfaced as a static summary so applicants see
          exactly what they're signing up for. */}
      <div className="rounded-lg border border-gold/40 bg-gold/5 px-4 py-4">
        <div className="text-[11px] uppercase tracking-[0.18em] text-gold-dark">
          Your plan
        </div>
        <div className="mt-1 flex items-baseline justify-between gap-3">
          <span className="font-serif text-[18px] text-navy">
            US Tech Growth
          </span>
          <span className="text-[13px] text-secondary">
            $49 / month · $490 / year
          </span>
        </div>
        <p className="mt-2 text-[12px] text-muted">
          30-day free trial. Cancel anytime.
        </p>
      </div>

      <Field
        label="Phone number (optional)"
        name="phone"
        type="tel"
        autoComplete="tel"
        error={fieldErrors.phone}
      />

      <label className="flex flex-col gap-2">
        <span className="text-[11px] uppercase tracking-[0.18em] text-secondary">
          How did you hear about stockpost.ai?
          <span className="ml-2 normal-case tracking-normal text-muted">
            (optional)
          </span>
        </span>
        <textarea
          name="referral"
          rows={4}
          className={inputClass(!!fieldErrors.referral)}
        />
      </label>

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
        {submitting ? "Sending …" : "Start free trial"}
      </button>

      <p className="text-[12px] leading-relaxed text-muted">
        After you submit, we'll reach out within 24 hours to activate your
        subscription. By submitting you accept our{" "}
        <a className="underline underline-offset-2 hover:text-navy" href="/terms">
          Terms
        </a>{" "}
        and{" "}
        <a className="underline underline-offset-2 hover:text-navy" href="/privacy">
          Privacy Policy
        </a>
        .
      </p>
    </form>
  );
}

// ---------------------------------------------------------------------------
// Small presentational helpers
// ---------------------------------------------------------------------------

function inputClass(hasError: boolean): string {
  // 16px on mobile prevents iOS Safari from auto-zooming on focus.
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
