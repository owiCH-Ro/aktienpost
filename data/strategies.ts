/** Central strategy data — shared between the landing page and the
 * /strategy/[slug] detail page. Keeping everything in one module means
 * the numbers printed on cards always match the numbers on the detail
 * page, and there's one place to update when the live backtest
 * refreshes.
 *
 * stockpost.ai launches with a single strategy: US Tech Growth, which
 * trades the Nasdaq 100. */

export type PerformanceRow = {
  period: string;
  strat: { return: string; pa: string; maxDd: string };
  bench: { return: string; pa: string; maxDd: string };
};

export type KeyFacts = {
  market: string;
  type: "Offensive" | "Defensive";
  positions: string;
  rebalancing: string;
  trades: string;
  benchmark: string;
  backtest: string;
};

export type Strategy = {
  slug: string;
  name: string;
  tagline: string; // e.g. "Nasdaq 100"
  /** Short all-caps subtitle shown in the strategy section, e.g. "NASDAQ 100 GROWTH". */
  subtitle: string;
  /** One-line bold claim for the highlight box in the strategy section. */
  highlight: string;

  // Landing page fields
  pa: string;
  total: string;
  benchLabel: string;
  benchTotal: string;
  maxDd: string;
  benchDd: string;
  shortDescription: string;

  // Detail page fields
  detailHeadline: string;
  longDescription: string[];
  keyTakeaways: string[];
  /** Header metric: trades per year. */
  tradesPerYear: string;
  /** Optional note rendered under the performance table. */
  performanceNote?: string;
  performanceTable: PerformanceRow[];
  keyFacts: KeyFacts;
  // Real equity curves live in data/chart_data.json, keyed by slug, and
  // are loaded by the chart + sparkline components directly. Keeping
  // them out of this module means the strategy metadata file stays
  // readable.
};

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

export const STRATEGIES: Strategy[] = [
  {
    slug: "us-tech-growth",
    name: "US Tech Growth",
    tagline: "Nasdaq 100",
    subtitle: "Nasdaq 100 Growth",
    highlight: "Beats the Nasdaq 100 by nearly 300 points: +859% vs +571%",
    pa: "24.8% / yr",
    total: "+859%",
    benchLabel: "Nasdaq 100",
    benchTotal: "+571%",
    maxDd: "-30.8%",
    benchDd: "-35.6%",
    shortDescription:
      "For investors who want growth, but don't want to chase every trend blindly.",
    detailHeadline: "US Tech Growth — Capture the growth of the tech giants",
    longDescription: [
      "The Nasdaq 100 brings together the 100 largest non-financial companies on the Nasdaq: Apple, Microsoft, Nvidia, Amazon, Meta and many more. These companies have created enormous value over the past decades — but the ride has rarely been smooth.",
      "Our US Tech Growth strategy specifically looks for technology stocks breaking out of a consolidation phase with strength. A market filter makes sure we only invest in uptrends: when the Nasdaq 100 is in a downtrend, no new positions are opened.",
      "The strategy also has a protection mechanism for unusually strong rallies. When the portfolio rises fast and far (as it did during the 2024 AI rally), gains are locked in with a trailing stop. That way profits aren't realized too early, but a larger pullback is contained.",
      "The result: +859% over 10 years. The Nasdaq 100 itself returned +571% in the same window. The maximum drawdown, at -31%, was meaningfully smaller than the index's -36%.",
    ],
    keyTakeaways: [
      "Our highest-returning strategy: +859% over 10 years.",
      "Beats the Nasdaq 100 by almost 300 percentage points.",
      "Built for investors with a higher risk tolerance and a time horizon of at least 5 years.",
    ],
    tradesPerYear: "~12",
    performanceTable: [
      { period: "YTD", strat: { return: "+2.1%", pa: "+12.3%", maxDd: "-2.7%" }, bench: { return: "+5.8%", pa: "+36.4%", maxDd: "-9.4%" } },
      { period: "1 Year", strat: { return: "+27.5%", pa: "+22.7%", maxDd: "-12.8%" }, bench: { return: "+23.7%", pa: "+19.6%", maxDd: "-22.9%" } },
      { period: "2 Years", strat: { return: "+41.1%", pa: "+17.0%", maxDd: "-30.4%" }, bench: { return: "+49.7%", pa: "+20.2%", maxDd: "-22.9%" } },
      { period: "5 Years", strat: { return: "+73.6%", pa: "+11.2%", maxDd: "-26.3%" }, bench: { return: "+94.1%", pa: "+13.6%", maxDd: "-35.6%" } },
      { period: "10 Years", strat: { return: "+858.5%", pa: "+24.8%", maxDd: "-30.8%" }, bench: { return: "+571.0%", pa: "+20.6%", maxDd: "-35.6%" } },
    ],
    keyFacts: {
      market: "Nasdaq 100",
      type: "Offensive",
      positions: "max. 5",
      rebalancing: "Signal-based",
      trades: "approx. 12 / year",
      benchmark: "Nasdaq 100 Total Return",
      backtest: "2016 – 2026",
    },
  },
];

export function getStrategyBySlug(slug: string): Strategy | undefined {
  return STRATEGIES.find((s) => s.slug === slug);
}
