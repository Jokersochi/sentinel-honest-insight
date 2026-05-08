import { Badge } from "@/components/ui/badge";
import type { Scenario } from "@/lib/mock";
import { cn } from "@/lib/utils";

const map: Record<Scenario, { label: string; cls: string }> = {
  bullish: { label: "Bullish", cls: "bg-success/15 text-success border-success/30" },
  bearish: { label: "Bearish", cls: "bg-destructive/15 text-destructive border-destructive/30" },
  neutral: { label: "Neutral", cls: "bg-muted text-muted-foreground border-border" },
  mixed: { label: "Mixed", cls: "bg-warning/15 text-warning border-warning/30" },
};

export function ScenarioBadge({ scenario, className }: { scenario: Scenario; className?: string }) {
  const m = map[scenario];
  return (
    <Badge variant="outline" className={cn("font-medium border", m.cls, className)}>
      {m.label}
    </Badge>
  );
}
