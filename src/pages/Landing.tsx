import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Sparkles,
  ShieldCheck,
  Activity,
  Eye,
  Gauge,
  ScrollText,
  ArrowRight,
  Bot,
  LineChart,
  Building2,
} from "lucide-react";
import { Disclaimer } from "@/components/Disclaimer";

const features = [
  { icon: Activity, title: "Market Analysis", text: "Multi-agent AI explains why a market is moving — not just where." },
  { icon: Gauge, title: "Risk Score", text: "Every analysis is graded for risk, so you know when caution is warranted." },
  { icon: Bot, title: "Confidence Score", text: "We tell you how certain — and how uncertain — our scenarios are." },
  { icon: ScrollText, title: "Trust Ledger", text: "A public, immutable history of past signals and how they played out." },
  { icon: LineChart, title: "Daily Briefs", text: "A clean, professional brief every day for your watchlist." },
  { icon: Building2, title: "B2B Reports", text: "White-label briefs for Telegram channels, clubs and schools." },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <header className="sticky top-0 z-30 border-b border-border/60 bg-background/70 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-primary grid place-items-center shadow-glow">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-display font-semibold">Sentinel <span className="text-muted-foreground font-normal">Markets AI</span></span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition">Features</a>
            <Link to="/app/ledger" className="hover:text-foreground transition">Trust Ledger</Link>
            <Link to="/app/billing" className="hover:text-foreground transition">Pricing</Link>
            <Link to="/app/legal" className="hover:text-foreground transition">Legal</Link>
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/app">
              <Button variant="ghost" size="sm">Open Dashboard</Button>
            </Link>
            <Link to="/app/billing">
              <Button size="sm" className="bg-gradient-primary hover:opacity-90 text-primary-foreground">
                Join Founder Access
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="container relative py-20 md:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-3 py-1 text-xs text-muted-foreground mb-6">
              <ShieldCheck className="h-3.5 w-3.5 text-success" />
              Built on transparency. Not a trading bot.
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-semibold leading-[1.05] tracking-tight">
              The honest <span className="text-gradient">AI market intelligence</span> terminal.
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-2xl">
              Sentinel Markets AI explains market movements, scores risk and confidence, checks setups against
              history and keeps a public Trust Ledger of every signal — so you can decide with clear context.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/app">
                <Button size="lg" className="bg-gradient-primary hover:opacity-90 text-primary-foreground shadow-elegant">
                  Open Dashboard <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/app/billing">
                <Button size="lg" variant="outline">Join Founder Access</Button>
              </Link>
              <Link to="/app/ledger">
                <Button size="lg" variant="ghost">
                  <Eye className="mr-2 h-4 w-4" /> View Trust Ledger
                </Button>
              </Link>
            </div>
            <div className="mt-10 max-w-xl">
              <Disclaimer />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="container py-16 md:py-24">
        <div className="max-w-2xl mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-semibold">Designed for clarity, not hype.</h2>
          <p className="mt-3 text-muted-foreground">
            Every output is framed as an analytical scenario with explicit confidence and risk — never a buy or
            sell command.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <Card key={f.title} className="bg-gradient-card p-6 border-border/60 hover:border-primary/40 transition">
              <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary grid place-items-center mb-4">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="font-display font-semibold mb-1.5">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.text}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-y border-border/60 bg-muted/20">
        <div className="container py-10 grid gap-8 md:grid-cols-3 text-sm">
          <div>
            <div className="text-3xl font-display font-semibold text-gradient">100%</div>
            <div className="text-muted-foreground mt-1">Of signals published to the public Trust Ledger.</div>
          </div>
          <div>
            <div className="text-3xl font-display font-semibold text-gradient">7</div>
            <div className="text-muted-foreground mt-1">Specialized AI agents collaborate on every report.</div>
          </div>
          <div>
            <div className="text-3xl font-display font-semibold text-gradient">0</div>
            <div className="text-muted-foreground mt-1">Promises of profit. We sell clarity, not certainty.</div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container py-20 text-center">
        <h2 className="font-display text-3xl md:text-4xl font-semibold max-w-2xl mx-auto">
          Stop guessing the narrative. Start reading the tape with context.
        </h2>
        <div className="mt-8 flex flex-wrap gap-3 justify-center">
          <Link to="/app">
            <Button size="lg" className="bg-gradient-primary hover:opacity-90 text-primary-foreground">
              Open Dashboard
            </Button>
          </Link>
          <Link to="/app/billing">
            <Button size="lg" variant="outline">See plans</Button>
          </Link>
        </div>
      </section>

      <footer className="border-t border-border/60">
        <div className="container py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} Sentinel Markets AI. Analytics for educational purposes only.</div>
          <div className="flex gap-4">
            <Link to="/app/legal" className="hover:text-foreground">Risk Disclosure</Link>
            <Link to="/app/legal" className="hover:text-foreground">Privacy</Link>
            <Link to="/app/legal" className="hover:text-foreground">Offer</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
