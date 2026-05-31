import type { Metadata } from "next";
import Link from "next/link";

import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Example signal — stockpost.ai",
  description:
    "This is what a stockpost.ai signal looks like. Clearly laid out, with ticker, price and recommended share count — ready to place the order with your broker.",
};

export default function ExampleSignalPage() {
  return (
    <PageShell>
      <section className="border-b border-line">
        <div className="container py-10 sm:py-16 lg:py-20">
          <span className="eyebrow">Example signal</span>
          <h1 className="mt-5 font-serif text-[30px] leading-[1.1] text-navy sm:mt-6 sm:text-[42px] sm:leading-[1.08] lg:text-[54px]">
            This is what a <span className="italic">signal</span> looks like.
          </h1>
          <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-secondary sm:mt-6 sm:text-base lg:text-lg">
            Every trading day after the close, our system analyzes the
            market. When something changes in your strategy, you get an email
            like this:
          </p>
        </div>
      </section>

      <section>
        <div className="container py-10 sm:py-14 lg:py-20">
          <div className="mx-auto max-w-2xl overflow-hidden rounded-xl border border-line bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_20px_40px_-20px_rgba(15,23,42,0.15)]">
            {/* Email header */}
            <header className="space-y-2 border-b border-line bg-cream-dark/40 px-4 py-4 text-sm sm:px-7 sm:py-5">
              <EmailHeaderRow
                label="From"
                value="signals@stockpost.ai"
              />
              <EmailHeaderRow
                label="Subject"
                value="stockpost.ai — 1 new signal (US Tech Growth)"
              />
            </header>

            {/* Body */}
            <div className="space-y-5 px-4 py-5 text-[15px] leading-relaxed text-ink/85 sm:px-7 sm:py-7">
              <p>Good evening,</p>
              <p>Here's your signal for today:</p>

              <div className="rounded-lg border border-gold/40 bg-gold/5 p-4 sm:p-5">
                <div className="text-[11px] uppercase tracking-[0.2em] text-gold-dark">
                  Buy
                </div>
                <div className="mt-1 font-serif text-[20px] leading-tight text-navy sm:text-[24px]">
                  NVDA — NVIDIA Corp.
                </div>
                <dl className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                  <SignalField label="Strategy" value="US Tech Growth" />
                  <SignalField label="Current price" value="$128.40" />
                  <SignalField
                    label="Recommended shares"
                    value="117 shares (for $15,000)"
                  />
                  <SignalField
                    label="Open positions"
                    value="3 of 5"
                  />
                </dl>
              </div>

              <p>
                Questions? Email us at{" "}
                <a
                  className="text-navy underline underline-offset-2 hover:text-gold"
                  href="mailto:info@stockpost.ai"
                >
                  info@stockpost.ai
                </a>
              </p>
              <p>
                Best regards,
                <br />
                stockpost.ai
              </p>

              <p className="border-t border-line pt-4 text-xs italic text-muted">
                This is an automatically generated signal. Not investment
                advice.
              </p>
            </div>
          </div>

          <p className="mx-auto mt-8 max-w-2xl text-[15px] leading-relaxed text-secondary sm:mt-10">
            As you can see: no jargon, no complicated analysis. A clear signal
            with everything you need — ticker, action, price. Placing the
            trade with your broker takes less than 5 minutes.
          </p>

          <div className="mt-8 flex justify-center sm:mt-10">
            <Link
              href="/#pricing"
              className="inline-flex min-h-[48px] w-full max-w-[420px] items-center justify-center rounded-md bg-gold px-6 py-3.5 text-base font-medium text-white transition-colors hover:bg-gold-dark sm:w-auto sm:text-[15px]"
            >
              Get started — from $49 / month
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function EmailHeaderRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[80px_1fr] gap-3 text-[13px]">
      <span className="font-medium uppercase tracking-[0.15em] text-muted">
        {label}
      </span>
      <span className="text-ink">{value}</span>
    </div>
  );
}

function SignalField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[11px] uppercase tracking-[0.15em] text-muted">
        {label}
      </dt>
      <dd className="mt-1 font-serif text-[15px] text-navy">{value}</dd>
    </div>
  );
}
