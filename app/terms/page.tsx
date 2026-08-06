import type { Metadata } from "next";

import { DisclaimerParagraphs } from "@/components/disclaimer";
import { DraftBanner, PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Terms of Service — stockpost.ai",
  description:
    "Terms of Service for the stockpost.ai information service, operated by OWITA AG.",
};

export default function TermsPage() {
  return (
    <PageShell>
      <DraftBanner />

      <section className="border-b border-line">
        <div className="container py-10 sm:py-14 lg:py-20">
          <span className="eyebrow">Legal</span>
          <h1 className="mt-6 font-serif text-[30px] leading-[1.1] text-navy sm:text-[42px] sm:leading-[1.08] lg:text-[54px]">
            Terms of <span className="italic">Service</span>
          </h1>
          <p className="mt-5 max-w-3xl text-sm text-secondary">
            Summary version. The full version will follow after legal review.
          </p>
        </div>
      </section>

      <section>
        <div className="container max-w-3xl space-y-10 py-14 text-[15px] leading-relaxed text-ink/85 lg:py-20">
          <Clause n="1" heading="Subject">
            <p>
              These Terms govern the subscriber's access to the stockpost.ai
              information service, operated by OWITA AG. The service consists
              of rules-based stock trading signals and accompanying
              informational material.
            </p>
          </Clause>

          <Clause n="2" heading="Not investment advice">
            <p>
              stockpost.ai is an information service only. It does not provide
              investment advice, brokerage, or asset management. No guarantee
              is given as to any particular return or the success of any
              investment strategy.
            </p>
          </Clause>

          <Clause n="3" heading="Term and cancellation">
            <p>
              The subscription is offered as a monthly or annual plan. It can
              be canceled at any time, effective at the end of the current
              billing period. Cancellation is possible by email to
              info@stockpost.ai.
            </p>
          </Clause>

          <Clause n="4" heading="Free trial">
            <p>
              The first 30 days after signing up are free. Billing begins only
              after this trial period ends. During the 30 days the subscriber
              may cancel at any time, for any reason, by emailing
              info@stockpost.ai — in which case no charges apply.
            </p>
          </Clause>

          <Clause n="5" heading="Limitation of liability">
            <p>
              OWITA AG is not liable for losses arising from investment
              decisions made on the basis of the signals provided. Every
              investment decision is made by the subscriber on their own
              responsibility. Past performance is not an indicator of future
              results.
            </p>
          </Clause>

          <Clause n="6" heading="Privacy">
            <p>
              The handling of personal data is governed by our{" "}
              <a
                className="text-navy underline underline-offset-2 hover:text-gold"
                href="/privacy"
              >
                Privacy Policy
              </a>
              .
            </p>
          </Clause>

          <Clause n="7" heading="Governing law">
            <p>
              These Terms are governed by Swiss law. The exclusive place of
              jurisdiction for any dispute arising out of or in connection with
              these Terms is the registered seat of OWITA AG.
            </p>
          </Clause>

          <Clause n="8" heading="Disclaimer">
            <DisclaimerParagraphs className="mt-4 first:mt-0" />
          </Clause>
        </div>
      </section>
    </PageShell>
  );
}

function Clause({
  n,
  heading,
  children,
}: {
  n: string;
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="flex items-baseline gap-4 font-serif text-[22px] text-navy">
        <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-gold">
          § {n}
        </span>
        {heading}
      </h2>
      <div className="mt-4">{children}</div>
    </div>
  );
}
