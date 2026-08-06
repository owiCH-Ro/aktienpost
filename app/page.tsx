import Link from "next/link";

import { EmailCapture } from "@/components/email-capture";
import { Faq } from "@/components/faq";
import { Footer } from "@/components/footer";
import { HeroChart } from "@/components/hero-chart";
import { Nav } from "@/components/nav";
import { StrategyTabs } from "@/components/strategy-tabs";

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function Home() {
  return (
    <main className="min-h-screen">
      <Nav />

      <Hero />
      <MetricsBar />
      <StrategyTabs />
      <HowItWorks />
      <AdvisorComparison />
      <Pricing />
      <FaqSection />
      <FinalCta />
      <Footer />
    </main>
  );
}

// ---------------------------------------------------------------------------
// Section: Hero
// ---------------------------------------------------------------------------

function Hero() {
  return (
    <section className="border-b border-line">
      <div className="container grid gap-10 py-10 sm:gap-12 sm:py-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-24">
        <div className="flex flex-col justify-center">
          <span className="eyebrow">Nasdaq signals, built on rules</span>

          <h1 className="mt-5 font-serif text-[30px] leading-[1.1] text-navy sm:mt-6 sm:text-[44px] sm:leading-[1.08] lg:text-[62px]">
            +859% with the Nasdaq 100.
            <br />
            <span className="italic">One strategy that beats the index.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-secondary sm:mt-7 sm:text-lg">
            <span className="font-medium text-navy">Free:</span>{" "}
            Weekly market signals + a full strategy teardown of our
            US Tech Growth model.
          </p>

          <div className="mt-7 sm:mt-9">
            <EmailCapture
              source="homepage"
              ctaLabel="Get started free"
              successText="Thanks! You'll receive the market signals and the teardown by email shortly."
              className="max-w-xl"
            />
            <p className="mt-3 text-[12px] leading-snug text-muted">
              No spam. Unsubscribe anytime. You'll also receive the free
              strategy teardown.
            </p>
            <p className="mt-3 text-[13px] text-secondary">
              <Link
                href="/performance"
                className="underline underline-offset-2 hover:text-navy"
              >
                See the performance →
              </Link>
            </p>
          </div>
        </div>

        <div className="flex items-center">
          <HeroChart />
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Section: Metrics bar
// ---------------------------------------------------------------------------

function MetricsBar() {
  const items = [
    { value: "+859%", label: "over 10 years (US Tech Growth)" },
    { value: "5 min.", label: "of effort per signal" },
    { value: "$490", label: "per year — flat" },
    { value: "30 days", label: "free trial" },
  ];
  return (
    <section className="border-b border-line bg-cream-dark/60">
      <div className="container grid grid-cols-2 gap-6 py-8 sm:gap-8 sm:py-10 md:grid-cols-4">
        {items.map((it) => (
          <div key={it.label} className="flex flex-col gap-1">
            <span className="font-serif text-[22px] text-navy sm:text-[28px]">
              {it.value}
            </span>
            <span className="text-[11px] uppercase tracking-[0.15em] text-secondary sm:text-xs">
              {it.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Section: How it works
// ---------------------------------------------------------------------------

function HowItWorks() {
  const steps = [
    {
      n: "01",
      title: "Get the signal",
      body: "Every evening after the market closes, our algorithm analyzes the Nasdaq 100. When there's a buy or sell signal, you get an email with the ticker, the recommended action and the current price. On average this happens every 4 to 6 weeks.",
    },
    {
      n: "02",
      title: "Place the trade",
      body: "Log in to your brokerage and place the buy or sell. It takes less than 5 minutes. You don't need any special knowledge — just an ordinary brokerage account, like the ones at Schwab, Fidelity, Vanguard or Interactive Brokers.",
    },
    {
      n: "03",
      title: "Sit back",
      body: "The algorithm monitors your positions around the clock. It only reaches out when action is needed — a sell signal, a protective trigger, or a new buying opportunity. You don't have to watch the market every day.",
    },
  ];
  return (
    <section className="border-b border-line">
      <div className="container py-12 sm:py-16 lg:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">How it works</span>
          <h2 className="mt-5 font-serif text-[26px] leading-tight text-navy sm:mt-6 sm:text-[34px] lg:text-[44px]">
            Three steps to better{" "}
            <span className="italic">investment decisions</span>.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-secondary sm:mt-5 sm:text-base lg:text-lg">
            No expertise required. No software to install. No daily
            monitoring.
          </p>
        </div>

        <div className="mt-10 grid gap-8 sm:mt-16 sm:gap-10 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="relative flex flex-col gap-4">
              <div className="flex items-baseline gap-4">
                <span className="font-serif text-[36px] leading-none text-gold sm:text-[42px]">
                  {s.n}
                </span>
                <div className="h-px flex-1 bg-line" />
              </div>
              <h3 className="font-serif text-[20px] text-navy sm:text-[22px]">{s.title}</h3>
              <p className="text-[15px] leading-relaxed text-secondary">
                {s.body}
              </p>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center font-serif text-base italic text-navy sm:mt-16 sm:text-lg">
          Your total effort: about 15 minutes a month.
        </p>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Section: Advisor / robo comparison
// ---------------------------------------------------------------------------

function AdvisorComparison() {
  const rows = [
    {
      label: "Cost (on $100,000)",
      us: "$490 / year (flat)",
      bank: "$1,000 – $1,500 / year",
    },
    {
      label: "Return p.a. (10 yrs)",
      us: "24.8%",
      bank: "7 – 10%",
    },
    {
      label: "Your time",
      us: "~15 min / month",
      bank: "none",
    },
    {
      label: "Transparency",
      us: "Every signal visible",
      bank: "Quarterly report",
    },
    {
      label: "Minimum investment",
      us: "none",
      bank: "often $100,000+",
    },
  ];

  return (
    <section className="border-b border-line bg-cream-dark/40">
      <div className="container py-12 sm:py-16 lg:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Comparison</span>
          <h2 className="mt-5 font-serif text-[26px] leading-tight text-navy sm:mt-6 sm:text-[34px] lg:text-[44px]">
            stockpost.ai vs. a typical{" "}
            <span className="italic">advisor</span>.
          </h2>
        </div>

        {/* Mobile: stacked cards (one per row). Desktop (sm+): 3-col table. */}
        <div className="mx-auto mt-8 flex max-w-4xl flex-col gap-3 sm:hidden">
          {rows.map((r) => (
            <div
              key={r.label}
              className="rounded-lg border border-line bg-white p-4"
            >
              <div className="text-[11px] uppercase tracking-[0.18em] text-secondary">
                {r.label}
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3 text-[14px]">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-gold">
                    stockpost.ai
                  </div>
                  <div className="mt-1 text-ink">{r.us}</div>
                </div>
                <div className="border-l border-line pl-3">
                  <div className="text-[10px] uppercase tracking-[0.18em] text-secondary">
                    Typical advisor
                  </div>
                  <div className="mt-1 text-secondary">{r.bank}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-12 hidden max-w-4xl overflow-hidden rounded-xl border border-line bg-white sm:block">
          <div className="grid grid-cols-3 border-b border-line bg-cream-dark/60 text-[11px] uppercase tracking-[0.18em] text-secondary">
            <div className="px-5 py-4 md:px-7" />
            <div className="border-l border-line px-5 py-4 md:px-7">
              stockpost.ai
            </div>
            <div className="border-l border-line px-5 py-4 md:px-7">
              Typical advisor
            </div>
          </div>
          {rows.map((r, i) => (
            <div
              key={r.label}
              className={`grid grid-cols-3 text-sm ${
                i % 2 === 1 ? "bg-cream-dark/20" : ""
              }`}
            >
              <div className="px-5 py-4 font-serif text-navy md:px-7">
                {r.label}
              </div>
              <div className="border-l border-line px-5 py-4 text-ink md:px-7">
                {r.us}
              </div>
              <div className="border-l border-line px-5 py-4 text-secondary md:px-7">
                {r.bank}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Section: Pricing
// ---------------------------------------------------------------------------

function Pricing() {
  const features = [
    "Daily signals for the US Tech Growth strategy (after market close)",
    "Online dashboard with charts and live equity curve",
    "Performance overview, YTD to 10 years",
    "Weekly market commentary",
    "Priority email support",
  ];

  return (
    <section id="pricing" className="border-b border-line">
      <div className="container py-12 sm:py-16 lg:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Pricing</span>
          <p className="mt-5 text-[14px] uppercase tracking-[0.18em] text-gold">
            Ready for every signal in real time?
          </p>
          <h2 className="mt-3 font-serif text-[26px] leading-tight text-navy sm:text-[34px] lg:text-[44px]">
            Transparent. Fair.{" "}
            <span className="italic">No hidden costs.</span>
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-secondary sm:mt-5 sm:text-base lg:text-lg">
            One simple plan. Annual billing saves you 2 months. 30-day free
            trial.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-md sm:mt-14">
          <div className="relative flex flex-col rounded-xl border border-gold bg-white p-7 shadow-[0_8px_40px_-8px_rgba(197,151,62,0.35)] sm:p-9">
            <div>
              <h3 className="font-serif text-[24px] text-navy sm:text-[28px]">
                US Tech Growth
              </h3>
              <div className="mt-4 flex items-baseline gap-1 sm:mt-5">
                <span className="font-serif text-[36px] text-navy sm:text-[44px]">
                  $49
                </span>
                <span className="text-sm text-secondary">/ month</span>
              </div>
              <div className="mt-1 text-sm text-secondary">
                Or $490 / year (2 months free)
              </div>
            </div>

            <ul className="mt-7 flex flex-col gap-3 text-[15px] sm:mt-8 sm:text-sm">
              {features.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <svg
                    className="mt-0.5 h-4 w-4 flex-none text-gold"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.704 5.29a1 1 0 010 1.42l-7.5 7.5a1 1 0 01-1.42 0l-3.5-3.5a1 1 0 111.42-1.42l2.79 2.79 6.79-6.79a1 1 0 011.42 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-ink/90">{f}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:mt-10">
              <Link
                href="/signup"
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-md bg-gold px-5 py-3 text-base font-medium text-white transition-colors hover:bg-gold-dark sm:text-sm"
              >
                Unlock all signals
              </Link>
              <span className="text-center text-xs text-muted">
                30-day free trial
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Section: FAQ
// ---------------------------------------------------------------------------

function FaqSection() {
  return (
    <section id="faq" className="border-b border-line bg-cream-dark/40">
      <div className="container py-12 sm:py-16 lg:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Frequently asked</span>
          <h2 className="mt-5 font-serif text-[26px] leading-tight text-navy sm:mt-6 sm:text-[34px] lg:text-[44px]">
            What you <span className="italic">should know</span>.
          </h2>
        </div>
        <div className="mx-auto mt-10 max-w-3xl sm:mt-14">
          <Faq />
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Section: Final CTA
// ---------------------------------------------------------------------------

function FinalCta() {
  return (
    <section className="bg-navy">
      <div className="container py-12 text-center sm:py-16 lg:py-28">
        <h2 className="mx-auto max-w-3xl font-serif text-[28px] leading-tight text-cream sm:text-[36px] lg:text-[48px]">
          Try it out — with no{" "}
          <span className="italic text-gold">risk</span>.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-cream/70 sm:mt-6 sm:text-base lg:text-lg">
          30-day free trial. No risk. Cancel anytime.
        </p>
        <div className="mt-8 sm:mt-10">
          <a
            href="#pricing"
            className="inline-flex min-h-[48px] w-full max-w-[420px] items-center justify-center rounded-md bg-gold px-7 py-4 text-base font-medium text-white transition-colors hover:bg-gold-dark sm:w-auto sm:text-[15px]"
          >
            Get started — from $49 / month
          </a>
        </div>
      </div>
    </section>
  );
}
