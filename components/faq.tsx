"use client";

import { useState } from "react";

interface Item {
  q: string;
  a: string;
}

const ITEMS: Item[] = [
  {
    q: "Do I need investing experience?",
    a: "No. You only need to know how to buy or sell a stock in your brokerage account. Our signals tell you exactly which stock and when. The algorithm handles everything else.",
  },
  {
    q: "How often do I have to trade?",
    a: "On average about 12 times a year — roughly every 4 to 6 weeks. Plan on about 5 minutes per signal to place the order with your broker.",
  },
  {
    q: "Can I use any broker?",
    a: "Yes. You just need a brokerage account with access to US-listed stocks (Nasdaq) — for example Charles Schwab, Fidelity, Vanguard, Interactive Brokers or Robinhood. Every major US broker covers this by default.",
  },
  {
    q: "How much money do I need to start?",
    a: "We recommend at least $25,000 in investable capital so transaction costs stay small relative to your positions. There is no formal minimum, though.",
  },
  {
    q: "Is this investment advice?",
    a: "No. stockpost.ai is an information service only. We do not provide individual recommendations and we don't know your personal financial situation. All investment decisions are yours alone.",
  },
  {
    q: "What does the “30-day free trial” mean?",
    a: "Your first 30 days are completely free. You get every signal, the full dashboard and all reports. You're only billed after the 30 days are up. You can cancel anytime during the trial — just email info@stockpost.ai.",
  },
  {
    q: "How timely are the signals?",
    a: "Signals are generated every trading day after the close and sent by email, usually within a couple of hours of the close. You then have until the next market open to place your order.",
  },
  {
    q: "What happens in a crash?",
    a: "The strategy has built-in protection. A market filter stops opening new positions when the Nasdaq 100 is in a downtrend, and a trailing stop locks in gains after strong rallies. These mechanisms proved themselves in the 2020 Covid crash and the 2022 bear market.",
  },
  {
    q: "Why only the Nasdaq strategy?",
    a: "We're launching in the US with our highest-conviction model: US Tech Growth, which trades the Nasdaq 100. It returned +859% over the last 10 years versus +571% for the index. Focusing on one strategy keeps it simple — one email, one decision.",
  },
  {
    q: "What is a backtest — and can I trust the numbers?",
    a: "A backtest simulates how a strategy would have performed in the past. Ours covers 10 years (2016–2026), including several crisis periods. Important: a backtest is not a guarantee of future results. It does show that a strategy works under realistic conditions. We're also open about the limits — for example survivorship bias (see the glossary).",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-line border-y border-line">
      {ITEMS.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="py-1">
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left sm:gap-6 sm:py-5"
              aria-expanded={isOpen}
            >
              <span className="font-serif text-[17px] leading-snug text-navy sm:text-xl">
                {item.q}
              </span>
              <span
                className={`relative grid h-8 w-8 flex-none place-items-center rounded-full border border-line transition-transform ${
                  isOpen ? "rotate-45" : ""
                }`}
                aria-hidden
              >
                <span className="block h-px w-3 bg-navy" />
                <span className="absolute block h-3 w-px bg-navy" />
              </span>
            </button>
            <div
              className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="pb-5 pr-2 text-[15px] leading-relaxed text-secondary sm:pr-12">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
