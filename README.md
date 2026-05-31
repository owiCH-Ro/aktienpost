# stockpost.ai

Landing site for **stockpost.ai** — Nasdaq trading signals for everyday US
investors. This is the English, US-market re-launch of aktienpost.ch,
focused on a single strategy: **US Tech Growth** (Nasdaq 100).

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** with a private-banking palette (navy / gold / cream)
- **Recharts** for the hero equity-curve chart
- **Google Fonts**: Source Serif 4 (display) + Inter (body)

## Getting started

```bash
npm install
npm run dev
```

Opens on http://localhost:3000.

## Build

```bash
npm run build
npm run start
```

## Deployment

Deployed on Vercel. Connect the `owiCH-Ro/aktienpost` repository in Vercel and
set the custom domain `stockpost.ai`. Note: the Resend sender domain
(`stockpost.ai`) must be verified in the Resend dashboard, and the
contact/signup/signal email addresses (`contact@`, `signups@`, `signals@`,
`info@stockpost.ai`) must exist before the forms work in production.

## Structure

- `app/layout.tsx` — root layout with fonts + SEO metadata
- `app/page.tsx` — single-page landing composing every section (Hero, Metrics,
  Strategy, How-it-works, Comparison, Pricing, FAQ, Final CTA, Footer)
- `components/` — `nav`, `hero-chart`, `sparkline`, `faq`, …

All copy is in US English; all performance numbers are hardcoded from the
10-year backtest of the US Tech Growth strategy (Nasdaq 100).
