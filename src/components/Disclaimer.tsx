import { ShieldAlert } from "lucide-react";

export function Disclaimer({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <p className="text-xs text-muted-foreground flex items-start gap-2">
        <ShieldAlert className="h-3.5 w-3.5 mt-0.5 shrink-0 text-warning" />
        Analytics and educational purposes only. Not individual investment advice.
      </p>
    );
  }
  return (
    <div className="rounded-lg border border-border bg-muted/40 p-4 flex gap-3">
      <ShieldAlert className="h-5 w-5 text-warning shrink-0 mt-0.5" />
      <div className="text-sm text-muted-foreground">
        <span className="font-medium text-foreground">Disclaimer.</span> Sentinel Markets AI provides analytical
        scenarios, risk and confidence scoring for educational and research purposes only. Nothing here is
        individual investment advice, a recommendation to buy or sell, or a guarantee of any outcome.
      </div>
    </div>
  );
}
