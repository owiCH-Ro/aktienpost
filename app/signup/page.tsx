import type { Metadata } from "next";

import { PageShell } from "@/components/page-shell";
import { RegisterForm } from "@/components/register-form";

export const metadata: Metadata = {
  title: "Sign up — stockpost.ai",
  description:
    "Sign up for stockpost.ai. The US Tech Growth Nasdaq 100 strategy, 30-day free trial, $49/month.",
};

interface Props {
  searchParams?: { plan?: string | string[] };
}

export default function SignupPage({ searchParams }: Props) {
  const rawPlan = searchParams?.plan;
  const defaultPlan = Array.isArray(rawPlan) ? rawPlan[0] : rawPlan;

  return (
    <PageShell>
      <section className="border-b border-line">
        <div className="container py-10 sm:py-16 lg:py-20">
          <span className="eyebrow">Sign up</span>
          <h1 className="mt-6 font-serif text-[30px] leading-[1.1] text-navy sm:text-[42px] sm:leading-[1.08] lg:text-[54px]">
            Get <span className="italic">started</span>.
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-secondary sm:text-lg">
            Fill out the form — we'll reach out within 24 hours to activate
            your subscription. 30-day free trial, cancel anytime.
          </p>
        </div>
      </section>

      <section>
        <div className="container py-10 sm:py-14 lg:py-20">
          <div className="mx-auto max-w-2xl">
            <RegisterForm defaultPlan={defaultPlan} />

            {/* Expectation-setter below the form — spells out the
                onboarding flow so the applicant knows what happens
                between "Submit" and "first signal email". Reduces
                the drop-off where people expect an instant login. */}
            <div className="mt-8 rounded-xl border border-line bg-cream-dark/30 p-7">
              <h2 className="font-serif text-[20px] leading-tight text-navy sm:text-[22px]">
                What happens after you sign up
              </h2>
              <ol className="mt-5 space-y-4 text-[14.5px] leading-relaxed text-ink/85">
                {[
                  "Within 24 hours you'll receive a personal email from Oliver Widmer with an overview of all currently open positions.",
                  "Your first 30 days are a free trial. You're only billed after that, by email (OWITA AG) — pay by invoice, no credit card required. You can cancel anytime during the trial, no questions asked.",
                  "Once your access is active, you'll get your personal portfolio report by email every morning before the market opens.",
                  "When there are new buy or sell signals, you'll be notified right away.",
                ].map((step, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-gold/15 font-serif text-[13px] font-semibold text-gold">
                      {i + 1}
                    </span>
                    <span className="pt-[2px]">{step}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 border-t border-line pt-4 text-center text-[13px] font-medium text-navy">
                30-day free trial — no strings attached.
              </p>
            </div>

            <p className="mt-8 text-center text-sm text-secondary">
              Questions before you sign up?{" "}
              <a
                href="/contact"
                className="font-medium text-navy underline underline-offset-2 hover:text-gold"
              >
                Contact us
              </a>
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
