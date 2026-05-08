import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Sparkles } from "lucide-react";
import { plans } from "@/lib/mock";
import { Disclaimer } from "@/components/Disclaimer";

export default function Billing() {
  return (
    <div className="space-y-6 max-w-7xl">
      <div>
        <h1 className="font-display text-2xl md:text-3xl font-semibold">Plans & Billing</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Founder Access pricing. No real payments yet — UI preview only.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        {plans.map((p) => (
          <Card
            key={p.id}
            className={`p-5 border ${
              p.highlight
                ? "bg-gradient-card border-primary/60 shadow-elegant relative"
                : "bg-gradient-card border-border/60"
            }`}
          >
            {p.highlight && (
              <Badge className="absolute -top-2 right-4 bg-gradient-primary text-primary-foreground border-0">
                <Sparkles className="h-3 w-3 mr-1" /> Most popular
              </Badge>
            )}
            <div className="font-display font-semibold text-lg">{p.name}</div>
            <div className="mt-3">
              <span className="font-display text-3xl font-semibold">{p.price}</span>
              <span className="text-xs text-muted-foreground ml-1">{p.period}</span>
            </div>
            <p className="text-xs text-muted-foreground mt-2 min-h-[2.5rem]">{p.description}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2 items-start">
                  <Check className="h-4 w-4 text-success mt-0.5 shrink-0" />
                  <span className="text-foreground/90">{f}</span>
                </li>
              ))}
            </ul>
            <Button
              className={`mt-5 w-full ${p.highlight ? "bg-gradient-primary text-primary-foreground hover:opacity-90" : ""}`}
              variant={p.highlight ? "default" : "outline"}
            >
              {p.cta}
            </Button>
          </Card>
        ))}
      </div>

      <Disclaimer compact />
    </div>
  );
}
