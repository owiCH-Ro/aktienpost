import type { Metadata } from "next";

import { DisclaimerParagraphs } from "@/components/disclaimer";
import { DraftBanner, PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Privacy Policy — stockpost.ai",
  description:
    "stockpost.ai privacy policy. What data we collect, why, and the rights you have.",
};

export default function PrivacyPage() {
  return (
    <PageShell>
      <DraftBanner />

      <section className="border-b border-line">
        <div className="container py-10 sm:py-14 lg:py-20">
          <span className="eyebrow">Legal</span>
          <h1 className="mt-6 font-serif text-[30px] leading-[1.1] text-navy sm:text-[42px] sm:leading-[1.08] lg:text-[54px]">
            Privacy Policy
          </h1>
          <p className="mt-5 max-w-3xl text-sm text-secondary">
            This privacy policy explains how we handle your personal
            information.
          </p>
        </div>
      </section>

      <section>
        <div className="container max-w-3xl space-y-10 py-14 text-[15px] leading-relaxed text-ink/85 lg:py-20">
          <Block heading="Who we are">
            <address className="not-italic font-serif text-[17px] leading-relaxed text-navy">
              OWITA AG
              <br />
              Obertor 8
              <br />
              4915 St. Urban
              <br />
              Switzerland
            </address>
            <p className="mt-3">
              Email:{" "}
              <a
                className="text-navy underline underline-offset-2 hover:text-gold"
                href="mailto:info@stockpost.ai"
              >
                info@stockpost.ai
              </a>
            </p>
          </Block>

          <Block heading="Data we collect">
            <p>
              In the course of providing our service, we collect the
              following data:
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-6">
              <li>Email address (for sending signals and logging in)</li>
              <li>Name (for billing)</li>
              <li>Payment information (via our payment processor)</li>
              <li>Technical log data (IP address, browser, timestamp)</li>
            </ul>
          </Block>

          <Block heading="How we use your data">
            <p>
              The data we collect is used solely to provide the service:
              sending signals, managing your subscription, billing, and
              ensuring the technical security of our systems.
            </p>
          </Block>

          <Block heading="Sharing with third parties">
            <p>
              We do not share your data with third parties, except for our
              payment processor (to process payments) and, where legally
              required, with the relevant authorities. We never share your
              data for advertising purposes.
            </p>
          </Block>

          <Block heading="Cookies">
            <p>
              We use strictly necessary cookies (for example, to keep you
              logged in). We may use a marketing pixel to measure the
              effectiveness of our advertising. We do not sell your personal
              information.
            </p>
          </Block>

          <Block heading="Your rights">
            <p>
              You have the right at any time to access, correct and delete
              your personal data, and to object to its processing. To exercise
              these rights, email{" "}
              <a
                className="text-navy underline underline-offset-2 hover:text-gold"
                href="mailto:info@stockpost.ai"
              >
                info@stockpost.ai
              </a>
              .
            </p>
          </Block>

          <Block heading="Disclaimer">
            <DisclaimerParagraphs className="mt-4 first:mt-0" />
          </Block>
        </div>
      </section>
    </PageShell>
  );
}

function Block({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="text-[11px] uppercase tracking-[0.2em] text-secondary">
        {heading}
      </h2>
      <div className="mt-4">{children}</div>
    </div>
  );
}
