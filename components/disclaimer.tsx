/** Canonical legal disclaimer used across the site (footer + /legal
 * + /privacy + /terms). Keep this as the single source of truth so
 * the four surfaces can't drift apart. When legal counsel updates the
 * wording, only this file changes. */

/** The disclaimer as an array of paragraphs — rendered differently per
 * context (footer squeezes everything into one block; the legal pages
 * break it into paragraphs for readability). */
export const DISCLAIMER_PARAGRAPHS: readonly string[] = [
  "stockpost.ai is an information service operated by OWITA AG and does not provide investment advice, brokerage, or asset management. The signals, analyses, and information provided are based on the largely automated trading strategies developed by OWITA AG. This information does not take into account the personal investment objectives, financial situation, or particular needs of any specific recipient. An investment decision should never be based solely on this information.",
  "The information provided does not constitute an offer or solicitation to buy or sell any security and carries no guarantee regarding future market developments or the performance of any particular security. In particular, the information provided is no substitute for your own research and your own independent judgment and decision-making.",
  "The backtests and performance figures shown are based on historical data and are calculated retroactively. Past performance is not a reliable indicator of future results. Backtest results are subject to survivorship bias.",
  "Investment decisions should always be made in the context of your overall portfolio and should take into account your personal situation, risk tolerance, and risk capacity. Every decision to transact or not to transact is made on your own responsibility. We recommend consulting a qualified investment, tax, or legal professional where appropriate.",
  "stockpost.ai is not a registered investment adviser and is not subject to prudential supervision. OWITA AG reserves the right to further develop the trading strategies at any time and without prior notice. The information and opinions presented may change at any time.",
] as const;

/** Single flat paragraph (paragraphs joined with a space). Use in the
 * footer where we want one dense block of legalese. */
export const DISCLAIMER_TEXT: string = DISCLAIMER_PARAGRAPHS.join(" ");

/** Paragraph-broken disclaimer for the dedicated legal pages. */
export function DisclaimerParagraphs({
  className = "mt-4",
}: {
  /** Applied to each <p>. Defaults match the legal pages' spacing. */
  className?: string;
}) {
  return (
    <>
      {DISCLAIMER_PARAGRAPHS.map((p, i) => (
        <p key={i} className={className}>
          {p}
        </p>
      ))}
    </>
  );
}
