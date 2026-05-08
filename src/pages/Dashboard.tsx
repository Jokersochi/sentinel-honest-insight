import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowDownRight, AlertTriangle, Sparkles, ArrowRight } from "lucide-react";
import { assets, dailyBrief, reports } from "@/lib/mock";
import { Disclaimer } from "@/components/Disclaimer";
import { ScenarioBadge } from "@/components/ScenarioBadge";
import { ScoreMeter } from "@/components/ScoreMeter";

const statusMap = {
  "risk-on": { label: "Risk-On", cls: "bg-success/15 text-success border-success/30" },
  "risk-off": { label: "Risk-Off", cls: "bg-destructive/15 text-destructive border-destructive/30" },
  mixed: { label: "Mixed", cls: "bg-warning/15 text-warning border-warning/30" },
};

export default function Dashboard() {
  const status = statusMap[dailyBrief.marketStatus];
  return (
    <div className="space-y-6 max-w-7xl">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-semibold">Terminal</h1>
          <p className="text-sm text-muted-foreground mt-1">Today's market context, watchlist and risk view.</p>
        </div>
        <Link to="/app/analyze">
          <Button className="bg-gradient-primary text-primary-foreground hover:opacity-90">
            <Sparkles className="h-4 w-4 mr-2" /> Analyze an asset
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Market status */}
        <Card className="bg-gradient-card p-5 border-border/60 lg:col-span-1">
          <div className="text-xs text-muted-foreground uppercase tracking-wider">Market status</div>
          <div className="mt-3 flex items-center gap-3">
            <Badge variant="outline" className={`border ${status.cls} text-base px-3 py-1`}>{status.label}</Badge>
            <span className="text-xs text-muted-foreground">as of {dailyBrief.date}</span>
          </div>
          <p className="mt-4 text-sm text-foreground/90 leading-relaxed">{dailyBrief.headline}</p>
          <div className="mt-4 grid grid-cols-3 gap-3">
            <div>
              <div className="text-[10px] uppercase text-muted-foreground tracking-wider">Breadth</div>
              <div className="font-mono text-sm">52%</div>
            </div>
            <div>
              <div className="text-[10px] uppercase text-muted-foreground tracking-wider">Vol</div>
              <div className="font-mono text-sm">14.2</div>
            </div>
            <div>
              <div className="text-[10px] uppercase text-muted-foreground tracking-wider">DXY</div>
              <div className="font-mono text-sm">106.8</div>
            </div>
          </div>
        </Card>

        {/* Daily brief */}
        <Card className="bg-gradient-card p-5 border-border/60 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div className="text-xs text-muted-foreground uppercase tracking-wider">Daily brief</div>
            <Badge variant="outline" className="text-[10px]">AI synthesis</Badge>
          </div>
          <h3 className="mt-2 font-display text-lg font-semibold">{dailyBrief.headline}</h3>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{dailyBrief.body}</p>
          <Disclaimer compact />
        </Card>
      </div>

      {/* Watchlist */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-semibold">Watchlist</h2>
          <Link to="/app/analyze" className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1">
            Analyze <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {assets.map((a) => {
            const up = a.change24h >= 0;
            return (
              <Link to={`/app/analyze?symbol=${a.symbol}`} key={a.symbol}>
                <Card className="bg-gradient-card border-border/60 p-4 hover:border-primary/50 transition cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-display font-semibold">{a.symbol}</div>
                      <div className="text-[11px] text-muted-foreground">{a.name}</div>
                    </div>
                    <Badge variant="outline" className="text-[10px] uppercase">{a.category}</Badge>
                  </div>
                  <div className="mt-3 flex items-baseline justify-between">
                    <div className="font-mono text-sm">
                      {a.price.toLocaleString(undefined, { maximumFractionDigits: 4 })}
                    </div>
                    <div className={`inline-flex items-center text-xs font-mono ${up ? "text-success" : "text-destructive"}`}>
                      {up ? <ArrowUpRight className="h-3 w-3 mr-0.5" /> : <ArrowDownRight className="h-3 w-3 mr-0.5" />}
                      {up ? "+" : ""}{a.change24h.toFixed(2)}%
                    </div>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Top risks */}
        <Card className="bg-gradient-card border-border/60 p-5 lg:col-span-1">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-warning" />
            <h3 className="font-display font-semibold">Top risks today</h3>
          </div>
          <ul className="mt-3 space-y-2.5 text-sm">
            {dailyBrief.topRisks.map((r, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-warning mt-1">•</span>
                <span className="text-foreground/90">{r}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Recent reports */}
        <Card className="bg-gradient-card border-border/60 p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-display font-semibold">Recent reports</h3>
            <Link to="/app/reports" className="text-xs text-muted-foreground hover:text-foreground">View all</Link>
          </div>
          <div className="space-y-3">
            {reports.map((r) => (
              <Link to={`/app/reports/${r.id}`} key={r.id} className="block">
                <div className="flex items-center justify-between gap-4 p-3 rounded-lg border border-border/60 hover:border-primary/40 hover:bg-muted/30 transition">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-display font-semibold">{r.asset}</span>
                      <ScenarioBadge scenario={r.scenario} />
                    </div>
                    <div className="text-xs text-muted-foreground mt-1 truncate">{r.summary}</div>
                  </div>
                  <div className="hidden md:block w-40 shrink-0 space-y-1">
                    <ScoreMeter label="Confidence" value={r.confidence} />
                    <ScoreMeter label="Risk" value={r.riskScore} tone="risk" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Card>
      </div>

      {/* Usage */}
      <Card className="bg-gradient-card border-border/60 p-5">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider">Your plan</div>
            <div className="mt-1 font-display font-semibold">Founder Access · Pro</div>
            <div className="text-xs text-muted-foreground mt-1">22 / 50 analyses used today</div>
          </div>
          <div className="flex-1 max-w-md">
            <ScoreMeter label="Daily quota" value={44} />
          </div>
          <Link to="/app/billing">
            <Button variant="outline" size="sm">Manage plan</Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
