import { Link, useParams } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Bot, Newspaper, Globe2, Coins, ShieldAlert, Workflow, Scale } from "lucide-react";
import { reports } from "@/lib/mock";
import { ScenarioBadge } from "@/components/ScenarioBadge";
import { ScoreMeter } from "@/components/ScoreMeter";
import { Disclaimer } from "@/components/Disclaimer";

export default function Reports() {
  const { id } = useParams();
  const report = id ? reports.find((r) => r.id === id) : null;

  if (!report) {
    return (
      <div className="space-y-6 max-w-6xl">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-semibold">Reports</h1>
          <p className="text-sm text-muted-foreground mt-1">Recent multi-agent AI reports across your watchlist.</p>
        </div>
        <div className="grid gap-3">
          {reports.map((r) => (
            <Link to={`/app/reports/${r.id}`} key={r.id}>
              <Card className="bg-gradient-card border-border/60 p-5 hover:border-primary/50 transition">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-display font-semibold text-lg">{r.asset}</span>
                      <ScenarioBadge scenario={r.scenario} />
                      <span className="text-xs text-muted-foreground">{new Date(r.createdAt).toLocaleDateString()}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2 max-w-3xl">{r.summary}</p>
                  </div>
                  <div className="w-48 shrink-0 space-y-1.5">
                    <ScoreMeter label="Confidence" value={r.confidence} />
                    <ScoreMeter label="Risk" value={r.riskScore} tone="risk" />
                    <ScoreMeter label="Data quality" value={r.dataQuality} tone="quality" />
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  const agents = [
    { key: "price", icon: Bot, name: "Price Agent" },
    { key: "news", icon: Newspaper, name: "News Agent" },
    { key: "macro", icon: Globe2, name: "Macro Agent" },
    { key: "crypto", icon: Coins, name: "Crypto Agent" },
    { key: "risk", icon: ShieldAlert, name: "Risk Agent" },
    { key: "synthesis", icon: Workflow, name: "Synthesis Agent" },
    { key: "compliance", icon: Scale, name: "Compliance Guard" },
  ] as const;

  return (
    <div className="space-y-6 max-w-6xl">
      <Link to="/app/reports" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> All reports
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="font-display text-2xl md:text-3xl font-semibold">{report.asset}</h1>
            <ScenarioBadge scenario={report.scenario} />
          </div>
          <div className="text-xs text-muted-foreground mt-1">Report {report.id} · {new Date(report.createdAt).toLocaleString()}</div>
        </div>
        <Button variant="outline">Export PDF (mock)</Button>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="bg-gradient-card border-border/60 p-5 lg:col-span-2">
          <h3 className="font-display font-semibold mb-2">Synthesis</h3>
          <p className="text-sm text-foreground/90 leading-relaxed">{report.summary}</p>
        </Card>
        <Card className="bg-gradient-card border-border/60 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-semibold">Signal Quality Label</h3>
            <Badge variant="outline" className="text-[10px]">SQL</Badge>
          </div>
          <ScoreMeter label="Data quality" value={report.dataQuality} tone="quality" />
          <ScoreMeter label="Agent agreement" value={68} tone="quality" />
          <ScoreMeter label="Event risk" value={55} tone="risk" />
          <ScoreMeter label="Confidence (capped)" value={report.confidence} />
        </Card>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {agents.map((a) => (
          <Card key={a.key} className="bg-gradient-card border-border/60 p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="h-7 w-7 rounded-md bg-primary/10 text-primary grid place-items-center">
                <a.icon className="h-4 w-4" />
              </div>
              <h4 className="font-display font-semibold text-sm">{a.name}</h4>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">{report.agents[a.key]}</p>
          </Card>
        ))}
      </div>

      <Disclaimer />
    </div>
  );
}
