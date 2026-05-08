import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from "lucide-react";
import { ScoreMeter } from "@/components/ScoreMeter";
import { Disclaimer } from "@/components/Disclaimer";
import { Badge } from "@/components/ui/badge";

interface Holding {
  id: string;
  symbol: string;
  weight: number;
  sector: string;
}

const initial: Holding[] = [
  { id: "1", symbol: "BTC", weight: 35, sector: "Crypto" },
  { id: "2", symbol: "ETH", weight: 15, sector: "Crypto" },
  { id: "3", symbol: "NVDA", weight: 20, sector: "Tech" },
  { id: "4", symbol: "SPY", weight: 20, sector: "Equity Index" },
  { id: "5", symbol: "XAU/USD", weight: 10, sector: "Commodity" },
];

export default function PortfolioMRI() {
  const [holdings, setHoldings] = useState<Holding[]>(initial);

  const total = holdings.reduce((s, h) => s + h.weight, 0);
  const top = [...holdings].sort((a, b) => b.weight - a.weight)[0];
  const concentration = top ? Math.round((top.weight / Math.max(total, 1)) * 100) : 0;
  const sectorMap = holdings.reduce<Record<string, number>>((acc, h) => {
    acc[h.sector] = (acc[h.sector] || 0) + h.weight;
    return acc;
  }, {});
  const cryptoShare = (sectorMap["Crypto"] || 0) / Math.max(total, 1) * 100;
  const totalRisk = Math.min(100, Math.round(concentration * 0.5 + cryptoShare * 0.5));

  const update = (id: string, patch: Partial<Holding>) =>
    setHoldings((hs) => hs.map((h) => (h.id === id ? { ...h, ...patch } : h)));
  const remove = (id: string) => setHoldings((hs) => hs.filter((h) => h.id !== id));
  const add = () => setHoldings((hs) => [...hs, { id: Math.random().toString(36).slice(2), symbol: "NEW", weight: 5, sector: "Equity" }]);

  return (
    <div className="space-y-6 max-w-6xl">
      <div>
        <h1 className="font-display text-2xl md:text-3xl font-semibold">Portfolio MRI</h1>
        <p className="text-sm text-muted-foreground mt-1 max-w-2xl">
          A risk-only X-ray of your holdings. We do not recommend allocations — we surface concentration,
          exposure and structural risk.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="bg-gradient-card border-border/60 p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold">Holdings</h3>
            <Button size="sm" variant="outline" onClick={add}><Plus className="h-4 w-4 mr-1" /> Add</Button>
          </div>
          <div className="space-y-2">
            <div className="grid grid-cols-12 gap-2 text-[10px] uppercase text-muted-foreground tracking-wider px-2">
              <div className="col-span-3">Symbol</div>
              <div className="col-span-3">Sector</div>
              <div className="col-span-4">Weight %</div>
              <div className="col-span-2 text-right">Action</div>
            </div>
            {holdings.map((h) => (
              <div key={h.id} className="grid grid-cols-12 gap-2 items-center">
                <Input className="col-span-3 font-mono" value={h.symbol} onChange={(e) => update(h.id, { symbol: e.target.value.toUpperCase() })} />
                <Input className="col-span-3" value={h.sector} onChange={(e) => update(h.id, { sector: e.target.value })} />
                <Input className="col-span-4 font-mono" type="number" value={h.weight} onChange={(e) => update(h.id, { weight: Number(e.target.value) || 0 })} />
                <div className="col-span-2 text-right">
                  <Button size="icon" variant="ghost" onClick={() => remove(h.id)}>
                    <Trash2 className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </div>
              </div>
            ))}
            <div className="text-xs text-muted-foreground pt-2 px-2">Total weight: <span className="font-mono">{total}%</span></div>
          </div>
        </Card>

        <Card className="bg-gradient-card border-border/60 p-5 space-y-4">
          <div>
            <div className="text-xs uppercase text-muted-foreground tracking-wider">Total risk score</div>
            <div className="font-display text-3xl font-semibold mt-1">{totalRisk}</div>
            <ScoreMeter label="Risk" value={totalRisk} tone="risk" className="mt-2" />
          </div>
          <div className="pt-2 border-t border-border/60 space-y-3">
            <ScoreMeter label="Concentration risk" value={concentration} tone="risk" />
            <ScoreMeter label="Crypto exposure" value={Math.round(cryptoShare)} tone="risk" />
            <ScoreMeter label="Asset correlation (placeholder)" value={62} tone="risk" />
          </div>
        </Card>
      </div>

      <Card className="bg-gradient-card border-border/60 p-5">
        <h3 className="font-display font-semibold mb-3">Sector exposure</h3>
        <div className="space-y-2">
          {Object.entries(sectorMap).map(([sector, w]) => (
            <div key={sector} className="flex items-center gap-3">
              <Badge variant="outline" className="w-32 justify-start">{sector}</Badge>
              <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-gradient-primary" style={{ width: `${(w / Math.max(total, 1)) * 100}%` }} />
              </div>
              <span className="font-mono text-xs w-12 text-right">{Math.round((w / Math.max(total, 1)) * 100)}%</span>
            </div>
          ))}
        </div>
      </Card>

      <Disclaimer />
    </div>
  );
}
