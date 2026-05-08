import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Building2 } from "lucide-react";
import { Disclaimer } from "@/components/Disclaimer";
import { Badge } from "@/components/ui/badge";

export default function B2BReports() {
  const [client, setClient] = useState("AlphaCircle Club");
  const [logo, setLogo] = useState("");
  const [assetsList, setAssetsList] = useState("BTC, ETH, SOL, SPY");
  const [type, setType] = useState("daily-brief");
  const [brand, setBrand] = useState("#7c3aed");

  return (
    <div className="space-y-6 max-w-7xl">
      <div>
        <h1 className="font-display text-2xl md:text-3xl font-semibold flex items-center gap-2">
          <Building2 className="h-6 w-6 text-primary" /> B2B Reports
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Build branded daily briefs for Telegram channels, investment clubs and education brands.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="bg-gradient-card border-border/60 p-5 space-y-4">
          <h3 className="font-display font-semibold">Configure</h3>
          <div className="space-y-1.5">
            <Label>Client name</Label>
            <Input value={client} onChange={(e) => setClient(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label>Logo URL</Label>
            <Input value={logo} onChange={(e) => setLogo(e.target.value)} placeholder="https://…/logo.png" />
          </div>
          <div className="space-y-1.5">
            <Label>Brand color</Label>
            <div className="flex gap-2 items-center">
              <Input type="color" value={brand} onChange={(e) => setBrand(e.target.value)} className="w-16 h-10 p-1" />
              <Input value={brand} onChange={(e) => setBrand(e.target.value)} className="font-mono" />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Assets (comma separated)</Label>
            <Input value={assetsList} onChange={(e) => setAssetsList(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label>Report type</Label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="daily-brief">Daily brief</SelectItem>
                <SelectItem value="weekly-recap">Weekly recap</SelectItem>
                <SelectItem value="risk-pulse">Risk pulse</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button className="w-full bg-gradient-primary text-primary-foreground hover:opacity-90">Generate preview</Button>
        </Card>

        <Card className="bg-gradient-card border-border/60 overflow-hidden">
          <div className="p-4 flex items-center gap-3 border-b border-border/60" style={{ backgroundColor: `${brand}15` }}>
            <div className="h-10 w-10 rounded-md grid place-items-center text-white font-display font-semibold" style={{ backgroundColor: brand }}>
              {logo ? <img src={logo} alt="logo" className="h-10 w-10 object-contain" /> : client.slice(0, 1)}
            </div>
            <div>
              <div className="font-display font-semibold">{client}</div>
              <div className="text-[11px] text-muted-foreground">Powered by Sentinel Markets AI</div>
            </div>
            <Badge variant="outline" className="ml-auto capitalize">{type.replace("-", " ")}</Badge>
          </div>
          <div className="p-5 space-y-4">
            <div>
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Today's read</div>
              <p className="text-sm mt-1 leading-relaxed">
                Mixed tape across {assetsList}. Equities resilient, crypto cooling, dollar firm. Confidence is
                limited ahead of the next CPI print.
              </p>
            </div>
            <div className="grid gap-2">
              {assetsList.split(",").map((a) => a.trim()).filter(Boolean).map((a) => (
                <div key={a} className="flex items-center justify-between p-2.5 rounded-md border border-border/60">
                  <div className="font-display font-semibold">{a}</div>
                  <div className="flex items-center gap-2 text-xs">
                    <Badge variant="outline" className="border-warning/30 text-warning">Mixed</Badge>
                    <span className="font-mono text-muted-foreground">conf 62 · risk 48</span>
                  </div>
                </div>
              ))}
            </div>
            <Disclaimer compact />
          </div>
        </Card>
      </div>
    </div>
  );
}
