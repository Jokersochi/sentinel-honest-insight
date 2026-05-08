export type Scenario = "bullish" | "bearish" | "neutral" | "mixed";
export type Outcome = "hit" | "miss" | "partial" | "pending";

export interface Asset {
  symbol: string;
  name: string;
  category: "crypto" | "equity" | "etf" | "commodity" | "fx";
  price: number;
  change24h: number;
}

export interface Report {
  id: string;
  asset: string;
  scenario: Scenario;
  confidence: number;
  riskScore: number;
  dataQuality: number;
  summary: string;
  bullishFactors: string[];
  bearishFactors: string[];
  watch: string[];
  createdAt: string;
  agents: {
    price: string;
    news: string;
    macro: string;
    crypto: string;
    risk: string;
    synthesis: string;
    compliance: string;
  };
}

export interface Signal {
  id: string;
  asset: string;
  scenario: Scenario;
  confidence: number;
  riskScore: number;
  date: string;
  outcome1d: Outcome;
  outcome7d: Outcome;
  outcome30d: Outcome;
  status: "open" | "closed";
}

export const assets: Asset[] = [
  { symbol: "BTC", name: "Bitcoin", category: "crypto", price: 96420.13, change24h: 1.42 },
  { symbol: "ETH", name: "Ethereum", category: "crypto", price: 3380.55, change24h: -0.87 },
  { symbol: "SOL", name: "Solana", category: "crypto", price: 184.22, change24h: 3.11 },
  { symbol: "SPY", name: "S&P 500 ETF", category: "etf", price: 612.4, change24h: 0.34 },
  { symbol: "QQQ", name: "Nasdaq 100 ETF", category: "etf", price: 548.9, change24h: 0.56 },
  { symbol: "NVDA", name: "NVIDIA", category: "equity", price: 142.18, change24h: -1.22 },
  { symbol: "AAPL", name: "Apple", category: "equity", price: 229.47, change24h: 0.18 },
  { symbol: "XAU/USD", name: "Gold", category: "commodity", price: 2680.5, change24h: 0.42 },
  { symbol: "WTI", name: "Crude Oil", category: "commodity", price: 71.85, change24h: -1.05 },
  { symbol: "EUR/USD", name: "Euro / US Dollar", category: "fx", price: 1.0512, change24h: -0.12 },
];

export const dailyBrief = {
  date: new Date().toISOString().slice(0, 10),
  marketStatus: "mixed" as "risk-on" | "risk-off" | "mixed",
  headline: "Mixed tape: equities resilient, crypto cooling, dollar firm",
  body:
    "Macro flow is mixed. US equity indices stay near range highs while crypto majors digest gains. Dollar strength weighs on metals; oil softens on demand worries. Volatility is contained, but event risk into the next CPI print is rising.",
  topRisks: [
    "Higher-than-expected CPI print could re-price rate cuts.",
    "BTC dominance climbing — potential pressure on alts.",
    "Geopolitical headlines around oil supply remain a tail risk.",
  ],
};

export const reports: Report[] = [
  {
    id: "r-001",
    asset: "BTC",
    scenario: "mixed",
    confidence: 62,
    riskScore: 48,
    dataQuality: 88,
    summary:
      "BTC trades inside a contracting range. Spot flows are neutral, derivatives funding mildly positive. Confidence is limited until a clean break of the prior swing.",
    bullishFactors: [
      "Spot ETF net inflows positive 4 of last 5 sessions",
      "On-chain accumulation by mid-tier wallets",
      "Macro liquidity proxy trending up",
    ],
    bearishFactors: [
      "Funding skews long — crowded positioning",
      "Lower highs on 4H momentum",
    ],
    watch: ["Daily close vs prior swing high", "US CPI print", "ETF flow tape"],
    createdAt: "2026-05-08T08:30:00Z",
    agents: {
      price: "Range-bound; momentum neutral on 4H/1D.",
      news: "Headline flow neutral. No regulatory catalysts.",
      macro: "Liquidity supportive; rate path uncertain.",
      crypto: "Stablecoin supply expanding modestly.",
      risk: "Crowded longs, watch funding reset.",
      synthesis: "Mixed setup; await confirmation.",
      compliance: "Educational analysis only. Not advice.",
    },
  },
  {
    id: "r-002",
    asset: "NVDA",
    scenario: "bearish",
    confidence: 58,
    riskScore: 64,
    dataQuality: 82,
    summary:
      "NVDA shows distribution signatures into resistance. Risk is elevated; data quality acceptable but agent agreement is moderate.",
    bullishFactors: ["Secular AI capex remains strong"],
    bearishFactors: ["Bearish RSI divergence on 1D", "Sector rotation away from semis", "Options skew deteriorating"],
    watch: ["Break of recent low", "Sector ETF (SMH) behavior"],
    createdAt: "2026-05-07T15:10:00Z",
    agents: {
      price: "Bearish divergence; lower highs structure.",
      news: "Mixed; cautious sell-side notes.",
      macro: "Higher real yields a headwind.",
      crypto: "N/A.",
      risk: "Elevated. Confidence capped.",
      synthesis: "Bearish bias with limited conviction.",
      compliance: "Educational only.",
    },
  },
];

export const signals: Signal[] = [
  { id: "s-001", asset: "BTC", scenario: "bullish", confidence: 71, riskScore: 42, date: "2026-04-12", outcome1d: "hit", outcome7d: "hit", outcome30d: "partial", status: "closed" },
  { id: "s-002", asset: "ETH", scenario: "neutral", confidence: 55, riskScore: 50, date: "2026-04-15", outcome1d: "partial", outcome7d: "miss", outcome30d: "miss", status: "closed" },
  { id: "s-003", asset: "SOL", scenario: "bullish", confidence: 68, riskScore: 58, date: "2026-04-22", outcome1d: "hit", outcome7d: "partial", outcome30d: "pending", status: "open" },
  { id: "s-004", asset: "SPY", scenario: "bullish", confidence: 64, riskScore: 35, date: "2026-04-25", outcome1d: "hit", outcome7d: "hit", outcome30d: "pending", status: "open" },
  { id: "s-005", asset: "NVDA", scenario: "bearish", confidence: 58, riskScore: 64, date: "2026-04-28", outcome1d: "partial", outcome7d: "pending", outcome30d: "pending", status: "open" },
  { id: "s-006", asset: "XAU/USD", scenario: "bullish", confidence: 73, riskScore: 38, date: "2026-05-01", outcome1d: "hit", outcome7d: "pending", outcome30d: "pending", status: "open" },
  { id: "s-007", asset: "WTI", scenario: "bearish", confidence: 52, riskScore: 60, date: "2026-05-03", outcome1d: "miss", outcome7d: "pending", outcome30d: "pending", status: "open" },
  { id: "s-008", asset: "EUR/USD", scenario: "neutral", confidence: 49, riskScore: 45, date: "2026-05-05", outcome1d: "partial", outcome7d: "pending", outcome30d: "pending", status: "open" },
];

export const plans = [
  {
    id: "free",
    name: "Free",
    price: "0 ₽",
    period: "/ forever",
    description: "Explore the terminal with limited daily analyses.",
    features: ["3 analyses / day", "Daily brief", "Public Trust Ledger", "Community access"],
    cta: "Start free",
    highlight: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: "2 490 ₽",
    period: "/ month",
    description: "For private investors who want deeper context.",
    features: ["50 analyses / day", "Full watchlist (10 assets)", "Weekly portfolio brief", "Email reports"],
    cta: "Upgrade to Pro",
    highlight: false,
  },
  {
    id: "trader",
    name: "Trader",
    price: "6 990 ₽",
    period: "/ month",
    description: "For active traders who need risk-aware analytics every session.",
    features: ["Unlimited analyses", "Portfolio MRI", "Telegram alerts (beta)", "Priority data quality"],
    cta: "Go Trader",
    highlight: true,
  },
  {
    id: "quant",
    name: "Quant",
    price: "24 990 ₽",
    period: "/ month",
    description: "For quant-leaning users and small funds.",
    features: ["Multi-portfolio MRI", "Agent transparency logs", "Backtested signal exports", "API early access"],
    cta: "Go Quant",
    highlight: false,
  },
  {
    id: "b2b",
    name: "B2B",
    price: "from 100 000 ₽",
    period: "/ month",
    description: "For Telegram channels, clubs and education brands.",
    features: ["Branded daily briefs", "Custom asset lists", "White-label reports", "Dedicated support"],
    cta: "Talk to sales",
    highlight: false,
  },
];

export const adminStats = {
  users: 1284,
  activeJobs: 17,
  reportsToday: 482,
  errors24h: 3,
  b2bClients: 8,
  cost24h: "$42.18",
};

export const b2bClients = [
  { id: "b-001", name: "AlphaCircle Club", plan: "B2B", brandColor: "#7c3aed", logoUrl: "" },
  { id: "b-002", name: "MoscowTraders TG", plan: "B2B", brandColor: "#0ea5e9", logoUrl: "" },
];
