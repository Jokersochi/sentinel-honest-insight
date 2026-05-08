import { cn } from "@/lib/utils";

interface ScoreMeterProps {
  label: string;
  value: number; // 0-100
  tone?: "primary" | "risk" | "quality";
  className?: string;
}

export function ScoreMeter({ label, value, tone = "primary", className }: ScoreMeterProps) {
  const v = Math.max(0, Math.min(100, value));
  const barColor =
    tone === "risk"
      ? v >= 66
        ? "bg-destructive"
        : v >= 33
        ? "bg-warning"
        : "bg-success"
      : tone === "quality"
      ? v >= 66
        ? "bg-success"
        : v >= 33
        ? "bg-warning"
        : "bg-destructive"
      : "bg-gradient-primary";

  return (
    <div className={cn("space-y-1.5", className)}>
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-mono font-medium text-foreground">{v}</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
        <div className={cn("h-full rounded-full transition-all", barColor)} style={{ width: `${v}%` }} />
      </div>
    </div>
  );
}
