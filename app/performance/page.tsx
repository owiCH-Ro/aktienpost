import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

import { EmailCapture } from "@/components/email-capture";
import { MonthlyReturnsHeatmap } from "@/components/monthly-returns-heatmap";
import { PageShell } from "@/components/page-shell";
import { PerformanceEquityChart } from "@/components/performance-equity-chart";

export const metadata: Metadata = {
  title: "Performance — stockpost.ai",
  description:
    "US Tech Growth 10-year backtest. Monthly returns, equity curve and "
    + "key metrics for our Nasdaq 100 strategy.",
};

interface PerfData {
  stats: {
    cagr: number;
    sharpe: number;
    max_dd: number;
    total_return: number;
    live_start: string;
    start_date: string;
    end_date: string;
  };
  monthly_returns: Array<{
    month: string;
    strategy: number | null;
    benchmark: number | null;
  }>;
}

function loadPerf(): PerfData {
  // Read at build/request time from the public folder. This keeps the
  // file in /public so the `compute` script on the engine side can
  // overwrite it without going through a separate import path.
  const p = path.join(process.cwd(), "public", "nasdaq_performance.json");
  return JSON.parse(fs.readFileSync(p, "utf-8")) as PerfData;
}

export default function PerformancePage() {
  const data = loadPerf();
  const { stats, monthly_returns } = data;

  return (
    <PageShell>
      <section className="border-b border-line">
        <div className="container py-10 sm:py-16 lg:py-20">
          <span className="eyebrow">Performance</span>
          <h1 className="mt-5 font-serif text-[30px] leading-[1.1] text-navy sm:mt-6 sm:text-[42px] sm:leading-[1.08] lg:text-[54px]">
            US Tech Growth — <span className="italic">10-year</span> backtest.
          </h1>
          <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-secondary sm:mt-6 sm:text-base lg:text-lg">
            Performance data for the US Tech Growth strategy, which trades the
            Nasdaq 100. A full 10-year backtest from 2016 through 2026.
          </p>
        </div>
      </section>

      {/* Equity curve */}
      <section className="border-b border-line">
        <div className="container py-10 sm:py-14 lg:py-20">
          <PerformanceEquityChart
            monthly={monthly_returns}
            liveStart={stats.live_start}
          />
        </div>
      </section>

      {/* Key metrics */}
      <section className="border-b border-line bg-cream-dark/30">
        <div className="container py-10 sm:py-14 lg:py-20">
          <h2 className="font-serif text-[22px] leading-tight text-navy sm:text-[26px] lg:text-[30px]">
            Key metrics
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5 md:grid-cols-4">
            <KpiTile
              label="Total return"
              value={`+${stats.total_return.toFixed(0)}%`}
              tone="navy"
              benchmark="vs. Nasdaq 100: +541%"
            />
            <KpiTile
              label="CAGR"
              value={`${stats.cagr.toFixed(1)}% p.a.`}
              tone="navy"
              benchmark="vs. Nasdaq 100: ~20.6% p.a."
            />
            <KpiTile
              label="Sharpe ratio"
              value={stats.sharpe.toFixed(2)}
              tone="navy"
              benchmark="risk-adjusted"
            />
            <KpiTile
              label="Max drawdown"
              value={`${stats.max_dd.toFixed(1)}%`}
              tone="redbrown"
              benchmark="vs. Nasdaq 100: ~-36%"
            />
          </div>
        </div>
      </section>

      {/* Monthly returns heatmap */}
      <section className="border-b border-line">
        <div className="container py-10 sm:py-14 lg:py-20">
          <h2 className="font-serif text-[22px] leading-tight text-navy sm:text-[26px] lg:text-[30px]">
            Monthly returns
          </h2>
          <p className="mt-4 max-w-2xl text-[14px] leading-relaxed text-secondary">
            Strategy returns per month, in percent. Green = positive, red =
            negative. The last column is the compounded annual return.
          </p>
          <div className="mt-6">
            <MonthlyReturnsHeatmap monthly={monthly_returns} />
          </div>
        </div>
      </section>

      {/* Email capture (dark background, mirrors FinalCta) */}
      <section className="bg-navy">
        <div className="container py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-[26px] leading-tight text-cream sm:text-[32px] lg:text-[40px]">
              Get the{" "}
              <span className="italic text-gold">free strategy teardown</span>{" "}
              by email
            </h2>
            <ul className="mx-auto mt-7 flex max-w-xl flex-col gap-3 text-left text-[15px] leading-relaxed text-cream/80">
              <li className="flex gap-3">
                <span className="mt-[7px] h-[6px] w-[6px] flex-none rounded-full bg-gold" aria-hidden />
                <span>Every backtest metric in detail (2016–2026)</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-[7px] h-[6px] w-[6px] flex-none rounded-full bg-gold" aria-hidden />
                <span>Comparison: US Tech Growth vs. buy &amp; hold Nasdaq 100</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-[7px] h-[6px] w-[6px] flex-none rounded-full bg-gold" aria-hidden />
                <span>
                  Crisis behavior in 2020 and 2022 — what did the strategy do?
                </span>
              </li>
            </ul>
            <div className="mt-8">
              <EmailCapture
                source="performance_page"
                theme="dark"
                ctaLabel="Get it free"
                successText="Thanks! You'll receive the teardown by email shortly."
              />
            </div>
            <p className="mt-4 text-[12px] text-cream/50">
              No spam. Unsubscribe anytime with one click.
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function KpiTile({
  label,
  value,
  tone,
  benchmark,
}: {
  label: string;
  value: string;
  tone: "navy" | "redbrown";
  benchmark: string;
}) {
  return (
    <div className="rounded-xl border border-line bg-white p-5 sm:p-6">
      <div className="text-[10px] uppercase tracking-[0.18em] text-secondary sm:text-[11px]">
        {label}
      </div>
      <div
        className={
          "mt-2 font-serif text-[24px] leading-none tabular-nums sm:text-[28px] lg:text-[34px] " +
          (tone === "redbrown" ? "text-redbrown" : "text-navy")
        }
      >
        {value}
      </div>
      <div className="mt-3 text-[11px] leading-snug text-muted sm:text-[12px]">
        {benchmark}
      </div>
    </div>
  );
}
