import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { signals, assets, type Outcome } from "@/lib/mock";
import { ScenarioBadge } from "@/components/ScenarioBadge";
import { ShieldCheck } from "lucide-react";

const outcomeMap: Record<Outcome, string> = {
  hit: "bg-success/15 text-success border-success/30",
  miss: "bg-destructive/15 text-destructive border-destructive/30",
  partial: "bg-warning/15 text-warning border-warning/30",
  pending: "bg-muted text-muted-foreground border-border",
};

function OutcomeCell({ o }: { o: Outcome }) {
  return <Badge variant="outline" className={`border ${outcomeMap[o]} capitalize`}>{o}</Badge>;
}

export default function TrustLedger() {
  const [asset, setAsset] = useState("all");
  const [scenario, setScenario] = useState("all");
  const [outcome, setOutcome] = useState("all");

  const filtered = useMemo(() => {
    return signals.filter((s) =>
      (asset === "all" || s.asset === asset) &&
      (scenario === "all" || s.scenario === scenario) &&
      (outcome === "all" || s.outcome7d === outcome)
    );
  }, [asset, scenario, outcome]);

  const stats = useMemo(() => {
    const closed = signals.filter((s) => s.status === "closed");
    const hit7 = signals.filter((s) => s.outcome7d === "hit").length;
    const miss7 = signals.filter((s) => s.outcome7d === "miss").length;
    return { total: signals.length, closed: closed.length, hit7, miss7 };
  }, []);

  return (
    <div className="space-y-6 max-w-7xl">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-semibold flex items-center gap-2">
            <ShieldCheck className="h-6 w-6 text-primary" /> Trust Ledger
          </h1>
          <p className="text-sm text-muted-foreground mt-1 max-w-2xl">
            A public record of every analytical scenario we publish. Entries are never edited retroactively —
            outcomes are recorded as the market plays out.
          </p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-4">
        {[
          { label: "Total signals", value: stats.total },
          { label: "Closed", value: stats.closed },
          { label: "7D hit", value: stats.hit7 },
          { label: "7D miss", value: stats.miss7 },
        ].map((s) => (
          <Card key={s.label} className="bg-gradient-card border-border/60 p-4">
            <div className="text-xs text-muted-foreground uppercase tracking-wider">{s.label}</div>
            <div className="font-display text-2xl font-semibold mt-1">{s.value}</div>
          </Card>
        ))}
      </div>

      <Card className="bg-gradient-card border-border/60 p-5">
        <div className="flex flex-wrap gap-3 mb-4">
          <Select value={asset} onValueChange={setAsset}>
            <SelectTrigger className="w-44"><SelectValue placeholder="Asset" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All assets</SelectItem>
              {assets.map((a) => <SelectItem key={a.symbol} value={a.symbol}>{a.symbol}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={scenario} onValueChange={setScenario}>
            <SelectTrigger className="w-44"><SelectValue placeholder="Scenario" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All scenarios</SelectItem>
              <SelectItem value="bullish">Bullish</SelectItem>
              <SelectItem value="bearish">Bearish</SelectItem>
              <SelectItem value="neutral">Neutral</SelectItem>
              <SelectItem value="mixed">Mixed</SelectItem>
            </SelectContent>
          </Select>
          <Select value={outcome} onValueChange={setOutcome}>
            <SelectTrigger className="w-44"><SelectValue placeholder="Outcome 7D" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All outcomes</SelectItem>
              <SelectItem value="hit">Hit</SelectItem>
              <SelectItem value="partial">Partial</SelectItem>
              <SelectItem value="miss">Miss</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Asset</TableHead>
                <TableHead>Scenario</TableHead>
                <TableHead>Confidence</TableHead>
                <TableHead>Risk</TableHead>
                <TableHead>1D</TableHead>
                <TableHead>7D</TableHead>
                <TableHead>30D</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((s) => (
                <TableRow key={s.id}>
                  <TableCell className="font-mono text-xs text-muted-foreground">{s.date}</TableCell>
                  <TableCell className="font-display font-semibold">{s.asset}</TableCell>
                  <TableCell><ScenarioBadge scenario={s.scenario} /></TableCell>
                  <TableCell className="font-mono">{s.confidence}</TableCell>
                  <TableCell className="font-mono">{s.riskScore}</TableCell>
                  <TableCell><OutcomeCell o={s.outcome1d} /></TableCell>
                  <TableCell><OutcomeCell o={s.outcome7d} /></TableCell>
                  <TableCell><OutcomeCell o={s.outcome30d} /></TableCell>
                  <TableCell>
                    <Badge variant="outline" className="capitalize">{s.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 && (
                <TableRow><TableCell colSpan={9} className="text-center text-muted-foreground py-8">No signals match your filters.</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </Card>

      <p className="text-xs text-muted-foreground">
        Past outcomes do not predict future results. The Trust Ledger exists to show real-world performance of
        analytical scenarios — not to imply a guaranteed edge.
      </p>
    </div>
  );
}
