"use client";

import { AnimatedLineChart, type CurvePoint } from "@/components/animated-line-chart";
import chartData from "@/data/chart_data.json";

/** Hero chart — full US Tech Growth backtest, 2016 → 2026, pulled
 * directly from the shared chart_data.json so the landing page, the
 * strategy section and the detail page never drift apart. */
export function HeroChart() {
  const nasdaq = chartData["us-tech-growth"];
  return (
    <div className="rounded-xl border border-line bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_30px_-8px_rgba(15,23,42,0.08)] sm:p-6">
      <div className="mb-3 flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-muted">
        <span>2016 — 2026</span>
        <span>10-year backtest</span>
      </div>
      <AnimatedLineChart
        data={nasdaq.data as CurvePoint[]}
        strategyLabel={nasdaq.name}
        benchmarkLabel={nasdaq.benchmarkLabel}
        height={380}
      />
    </div>
  );
}
