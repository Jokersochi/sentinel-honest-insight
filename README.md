# Sentinel Insights

Build a production-quality MVP web application for “Sentinel Markets AI” based on this SPEC Plan v1.0.

Project type: Telegram-first + Web SaaS product for AI market intelligence. The app is NOT an investment adviser, NOT a broker, NOT a trading bot, and must not promise profits. It is a research, analytics, and risk-control tool.

Core positioning:
Sentinel Markets AI is an honest AI terminal for financial market analytics. It explains market movements, shows risks, calculates confidence, checks setups historically, keeps a transparent signal history, and delivers reports through Web and later Telegram.

Target users:
1. Crypto traders.
2. Private investors.
3. Active traders.
4. Telegram channel owners.
5. Investment clubs.
6. Financial education schools.
7. B2B partners.

MVP features to build in the web app:
1. Landing page:
   - Hero: “The honest AI market intelligence terminal.”
   - Explain that it provides market analysis, risk scoring, confidence scoring, daily briefs, Trust Ledger, and B2B reports.
   - CTA buttons: “Open Dashboard”, “Join Founder Access”, “View Trust Ledger”.
   - Clear disclaimer: “Analytics and educational purposes only. Not investment advice.”

2. Dashboard:
   - Market status card: risk-on / risk-off / mixed.
   - Daily brief section.
   - Watchlist cards for BTC, ETH, SOL, SPY, QQQ, NVDA, AAPL, XAU/USD, WTI, EUR/USD.
   - Top risks of the day.
   - Recent reports.
   - Usage/plan card.

3. Analyze Asset page:
   - User can select an asset from MVP list.
   - Show AI analysis result with:
     - Scenario: bullish / bearish / neutral / mixed.
     - Confidence score.
     - Risk score.
     - Data quality.
     - Bullish factors.
     - Bearish factors.
     - What to watch.
     - Disclaimer.
   - Use mock/demo data only for now.

4. Trust Ledger page:
   - Public signal history table.
   - Columns: date, asset, scenario, confidence, risk score, outcome 1D/7D/30D, status.
   - Filters by asset, scenario, outcome.
   - Explain that signals are not edited retroactively.

5. Portfolio MRI page:
   - Simple manual portfolio input mock UI.
   - Show concentration risk, sector exposure, asset correlation placeholder, total risk score.
   - Must be framed as risk analytics, not personal recommendation.

6. Reports page:
   - List previous AI reports.
   - Detail view with agent outputs: Price Agent, News Agent, Macro Agent, Crypto Agent, Risk Agent, Synthesis Agent, Compliance Guard.
   - Show Signal Quality Label: data quality, agent agreement, event risk, confidence cap.

7. Billing page:
   - Plans: Free, Pro, Trader, Quant, B2B.
   - Prices:
     - Free: 0 ₽
     - Pro: 2 490 ₽/month
     - Trader: 6 990 ₽/month
     - Quant: 24 990 ₽/month
     - B2B: from 100 000 ₽/month
   - Show plan limits and CTA buttons.
   - No real payment integration yet; just UI.

8. Admin page:
   - Mock admin dashboard with users, jobs, reports, errors, B2B clients, cost dashboard.
   - Admin should be visually separated from user dashboard.

9. B2B Reports page:
   - Create mock branded report for Telegram channels/investment clubs.
   - Fields: client name, logo URL, assets, report type.
   - Preview branded daily brief.

10. Legal/disclaimer pages:
   - Risk Disclosure draft.
   - Privacy Policy draft.
   - Offer draft.
   - Always state: “Not individual investment advice.”

Design requirements:
- Premium fintech style.
- Dark mode first.
- Clean dashboard layout.
- Use cards, tables, badges, risk indicators, confidence meters.
- Colors: dark background, white text, muted gray cards, green for positive, red for risk, amber for caution, blue/purple AI accents.
- Professional, not casino-like.
- No hype, no “get rich” language.
- Mobile responsive.

Data model mock entities:
- User: id, name, email, plan, createdAt.
- Asset: symbol, name, category, price, change24h.
- Report: id, asset, scenario, confidence, riskScore, dataQuality, summary, bullishFactors, bearishFactors, risks, createdAt.
- Signal: id, asset, scenario, confidence, riskScore, date, outcome1d, outcome7d, outcome30d, status.
- B2BClient: id, name, plan, brandColor, logoUrl.

Important compliance rules:
- Never display direct “buy now” or “sell now” commands.
- Avoid guaranteed profit language.
- Every analysis/report page must include disclaimer.
- Use wording like “analytical scenario”, “risk is elevated”, “data quality”, “confidence is limited”.

Navigation:
- Landing
- Dashboard
- Analyze
- Trust Ledger
- Reports
- Portfolio MRI
- Billing
- B2B Reports
- Admin
- Legal

Build the full frontend MVP with mock data and polished UI. No real trading. No real broker integration. No real payment integration. The goal is to have a beautiful, clickable MVP prototype ready for review and investor/demo presentation.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/112b9ae4-d59c-4183-b869-b721ab9bcdab).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
