import type { Metadata } from "next";

import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Glossary — stockpost.ai",
  description:
    "Investing terms explained simply: backtest, benchmark, breakout, CAGR, drawdown, rebalancing, Sharpe ratio, Nasdaq 100, survivorship bias, volatility, 60/40 portfolio.",
};

interface Entry {
  term: string;
  body: string;
}

const ENTRIES: Entry[] = [
  {
    term: "Backtest",
    body: "A backtest simulates how an investment strategy would have performed in the past if you had actually applied it, using real historical price data. A good backtest covers different market regimes — rallies, crashes and sideways periods. Important: a backtest is not a guarantee of future results, but it shows whether a strategy works under realistic conditions.",
  },
  {
    term: "Benchmark",
    body: "The yardstick a strategy is measured against. For US tech stocks that's typically the Nasdaq 100; for the broad market it's the S&P 500. A good strategy should beat its benchmark over the long run.",
  },
  {
    term: "Breakout",
    body: "An upward price move after a stock has traded sideways in a narrow range for a while. Breakouts often signal the start of a new uptrend and are the foundation of our momentum strategy.",
  },
  {
    term: "Buy & Hold",
    body: "The simplest investment strategy: buy and hold for the long term without actively trading. In our comparisons it serves as the reference point — \"what if I had just bought the index and held it.\"",
  },
  {
    term: "CAGR (return p.a.)",
    body: "Compound Annual Growth Rate — the average annual return, adjusted for compounding. For example, +859% over 10 years works out to a CAGR of about 24.8% per year.",
  },
  {
    term: "Drawdown / max drawdown",
    body: "The largest drop from a peak to a trough over a given period. A drawdown of -30% means the portfolio fell 30% from its peak before recovering. The smaller the drawdown, the smoother the ride.",
  },
  {
    term: "Rebalancing",
    body: "Periodically adjusting the portfolio. Our strategy is signal-based: positions are added or removed when the rules trigger, rather than on a fixed calendar.",
  },
  {
    term: "Sharpe ratio",
    body: "A measure of risk-adjusted return. The higher the Sharpe ratio, the more return a strategy earns per unit of risk taken. Values above 1.0 are considered good, above 1.5 very good.",
  },
  {
    term: "Nasdaq 100",
    body: "An index of the 100 largest non-financial companies listed on the Nasdaq stock exchange — heavily weighted toward technology names like Apple, Microsoft, Nvidia, Amazon and Meta. It's the benchmark for our US Tech Growth strategy.",
  },
  {
    term: "Survivorship bias",
    body: "A statistical distortion in backtests: only stocks that are in the index today are considered. Companies that went bankrupt, were acquired or dropped from the index over the last 10 years are missing. This can make backtest results look a little too optimistic.",
  },
  {
    term: "Volatility",
    body: "The size of price swings. High volatility means big swings (and higher risk); low volatility means calmer price action. Tech stocks tend to be more volatile than the broad market.",
  },
  {
    term: "60/40 portfolio",
    body: "The classic \"balanced\" allocation: 60% stocks, 40% bonds. Offered by many advisors as a standard product. Lower risk than 100% stocks — but also lower returns.",
  },
];

export default function GlossaryPage() {
  return (
    <PageShell>
      <section className="border-b border-line">
        <div className="container py-10 sm:py-16 lg:py-20">
          <span className="eyebrow">Glossary</span>
          <h1 className="mt-6 font-serif text-[30px] leading-[1.1] text-navy sm:text-[42px] sm:leading-[1.08] lg:text-[54px]">
            Terms <span className="italic">explained simply</span>.
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-secondary sm:text-lg">
            The key terms around investment strategies, backtests and risk —
            short, precise and free of Wall Street jargon.
          </p>
        </div>
      </section>

      <section>
        <div className="container py-10 sm:py-14 lg:py-20">
          <dl className="mx-auto max-w-3xl divide-y divide-line">
            {ENTRIES.map((e) => (
              <div
                key={e.term}
                className="grid gap-3 py-7 md:grid-cols-[220px_1fr] md:gap-8"
              >
                <dt className="font-serif text-[20px] text-navy">{e.term}</dt>
                <dd className="text-[15px] leading-relaxed text-ink/85">
                  {e.body}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </PageShell>
  );
}
