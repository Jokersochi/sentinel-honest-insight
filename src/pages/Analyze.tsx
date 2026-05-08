import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Loader2, TrendingUp, TrendingDown, Eye } from "lucide-react";
import { assets, reports } from "@/lib/mock";
import { ScenarioBadge } from "@/components/ScenarioBadge";
import { ScoreMeter } from "@/components/ScoreMeter";
import { Disclaimer } from "@/components/Disclaimer";

export default function Analyze() {
  const [params, setParams] = useSearchParams();
  const initial = params.get("symbol") || "BTC";
  const [symbol, setSymbol] = useState(initial);
  const [loading, setLoading] = useState(false);
  const [shown, setShown] = useState(true);

  const asset = assets.find((a) => a.symbol === symbol)!;
  const report = useMemo(() => {
    return reports.find((r) => r.asset === symbol) || { ...reports[0], asset: symbol };
  }, [symbol]);

  const runAnalysis = () => {
    setLoading(true);
    setShown(false);
    setTimeout(() => {
      setLoading(false);
      setShown(true);
    }, 900);
  };

  return (
    <div className="space-y-6 max-w-6xl">
      <div>
        <h1 className="font-display text-2xl md:text-3xl font-semibold">Analyze asset</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Multi-agent analysis with explicit confidence and risk. Mock data for the MVP.
        </p>
      </div>

      <Card className="bg-gradient-card border-border/60 p-5">
        <div className="flex flex-wrap gap-3 items-end">
          <div className="space-y-1.5">
            <label className="text-xs text-muted-foreground">Asset</label>
            <Select
              value={symbol}
              onValueChange={(v) => {
                setSymbol(v);
                setParams({ symbol: v });
              }}
            >
              <SelectTrigger className="w-56"><SelectValue /></SelectTrigger>
              <SelectContent>
                {assets.map((a) => (
                  <SelectItem key={a.symbol} value={a.symbol}>
                    {a.symbol} — {a.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs text-muted-foreground">Horizon</label>
            <Select defaultValue="1d">
              <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="1d">Intraday / 1D</SelectItem>
                <SelectItem value="7d">Swing / 7D</SelectItem>
                <SelectItem value="30d">Position / 30D</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="ml-auto">
            <Button onClick={runAnalysis} disabled={loading} className="bg-gradient-primary text-primary-foreground hover:opacity-90">
              {loading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Sparkles className="h-4 w-4 mr-2" />}
              Run analysis
            </Button>
          </div>
        </div>
      </Card>

      {loading && (
        <Card className="bg-gradient-card border-border/60 p-8 grid place-items-center text-sm text-muted-foreground">
          <Loader2 className="h-6 w-6 animate-spin mb-2 text-primary" />
          Agents collaborating: Price · News · Macro · Risk · Synthesis…
        </Card>
      )}

      {shown && !loading && (
        <>
          <div className="grid gap-4 lg:grid-cols-3">
            <Card className="bg-gradient-card border-border/60 p-5 lg:col-span-2">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="font-display text-xl font-semibold">{asset.symbol} — {asset.name}</h2>
                    <ScenarioBadge scenario={report.scenario} />
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">Analytical scenario · {new Date().toLocaleString()}</div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-lg">{asset.price.toLocaleString(undefined, { maximumFractionDigits: 4 })}</div>
                  <div className={`text-xs font-mono ${asset.change24h >= 0 ? "text-success" : "text-destructive"}`}>
                    {asset.change24h >= 0 ? "+" : ""}{asset.change24h.toFixed(2)}% 24h
                  </div>
                </div>
              </div>
              <p className="mt-4 text-sm text-foreground/90 leading-relaxed">{report.summary}</p>
            </Card>

            <Card className="bg-gradient-card border-border/60 p-5 space-y-4">
              <ScoreMeter label="Confidence" value={report.confidence} />
              <ScoreMeter label="Risk score" value={report.riskScore} tone="risk" />
              <ScoreMeter label="Data quality" value={report.dataQuality} tone="quality" />
              <div className="pt-2 border-t border-border/60 text-xs text-muted-foreground">
                Confidence cap applied when agent agreement &lt; 70% or event risk is elevated.
              </div>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <Card className="bg-gradient-card border-border/60 p-5">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="h-4 w-4 text-success" />
                <h3 className="font-display font-semibold">Bullish factors</h3>
              </div>
              <ul className="space-y-2 text-sm">
                {report.bullishFactors.map((f, i) => (
                  <li key={i} className="flex gap-2"><span className="text-success">•</span>{f}</li>
                ))}
              </ul>
            </Card>
            <Card className="bg-gradient-card border-border/60 p-5">
              <div className="flex items-center gap-2 mb-3">
                <TrendingDown className="h-4 w-4 text-destructive" />
                <h3 className="font-display font-semibold">Bearish factors</h3>
              </div>
              <ul className="space-y-2 text-sm">
                {report.bearishFactors.map((f, i) => (
                  <li key={i} className="flex gap-2"><span className="text-destructive">•</span>{f}</li>
                ))}
              </ul>
            </Card>
            <Card className="bg-gradient-card border-border/60 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Eye className="h-4 w-4 text-primary" />
                <h3 className="font-display font-semibold">What to watch</h3>
              </div>
              <ul className="space-y-2 text-sm">
                {report.watch.map((f, i) => (
                  <li key={i} className="flex gap-2"><span className="text-primary">•</span>{f}</li>
                ))}
              </ul>
            </Card>
          </div>

          <Disclaimer />
          <Badge variant="outline" className="text-[10px]">No buy/sell command. Analytical scenario only.</Badge>
        </>
      )}
    </div>
  );
}
