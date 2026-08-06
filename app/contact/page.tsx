import type { Metadata } from "next";

import { ContactForm } from "@/components/contact-form";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Contact — stockpost.ai",
  description:
    "Questions about the strategy, your subscription, or executing the signals? We usually reply within 24 hours.",
};

export default function ContactPage() {
  return (
    <PageShell>
      <section className="border-b border-line">
        <div className="container py-10 sm:py-16 lg:py-20">
          <span className="eyebrow">Contact</span>
          <h1 className="mt-6 font-serif text-[30px] leading-[1.1] text-navy sm:text-[42px] sm:leading-[1.08] lg:text-[54px]">
            Get in <span className="italic">touch</span>.
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-secondary sm:text-lg">
            Have questions about the strategy, your subscription, or how to
            execute the signals? Drop us a line — we usually reply within 24
            hours.
          </p>
        </div>
      </section>

      <section>
        <div className="container py-10 sm:py-14 lg:py-20">
          <div className="mx-auto max-w-2xl">
            <ContactForm />

            <p className="mt-8 text-center text-sm text-secondary">
              Or email us directly:{" "}
              <a
                href="mailto:info@stockpost.ai"
                className="font-medium text-navy underline underline-offset-2 hover:text-gold"
              >
                info@stockpost.ai
              </a>
            </p>

            <p className="mx-auto mt-10 max-w-xl rounded-lg border border-line bg-cream-dark/30 px-6 py-5 text-center text-sm italic leading-relaxed text-secondary">
              Please note: we don't offer phone support or individual
              investment advice. We're happy to answer questions about how the
              strategy and the service work by email.
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
