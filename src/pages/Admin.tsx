import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ShieldCheck, Users, Activity, FileBarChart2, AlertTriangle, Building2, DollarSign } from "lucide-react";
import { adminStats, b2bClients } from "@/lib/mock";

const stats = [
  { icon: Users, label: "Users", value: adminStats.users },
  { icon: Activity, label: "Active jobs", value: adminStats.activeJobs },
  { icon: FileBarChart2, label: "Reports today", value: adminStats.reportsToday },
  { icon: AlertTriangle, label: "Errors 24h", value: adminStats.errors24h },
  { icon: Building2, label: "B2B clients", value: adminStats.b2bClients },
  { icon: DollarSign, label: "Cost 24h", value: adminStats.cost24h },
];

export default function Admin() {
  return (
    <div className="space-y-6 max-w-7xl">
      <div className="rounded-lg border border-accent/30 bg-accent/5 p-4 flex items-start gap-3">
        <ShieldCheck className="h-5 w-5 text-accent shrink-0 mt-0.5" />
        <div>
          <div className="font-display font-semibold text-sm">Admin console</div>
          <div className="text-xs text-muted-foreground">Internal tooling. Visually separated from user dashboard. Read-only mock for the MVP.</div>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {stats.map((s) => (
          <Card key={s.label} className="bg-gradient-card border-border/60 p-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <s.icon className="h-4 w-4" />
              <span className="text-[10px] uppercase tracking-wider">{s.label}</span>
            </div>
            <div className="font-display text-2xl font-semibold mt-2">{s.value}</div>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="bg-gradient-card border-border/60 p-5">
          <h3 className="font-display font-semibold mb-3">Job queue</h3>
          <Table>
            <TableHeader><TableRow><TableHead>ID</TableHead><TableHead>Type</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
            <TableBody>
              <TableRow><TableCell className="font-mono text-xs">job_8281</TableCell><TableCell>analysis.btc</TableCell><TableCell><Badge variant="outline" className="border-success/30 text-success">running</Badge></TableCell></TableRow>
              <TableRow><TableCell className="font-mono text-xs">job_8282</TableCell><TableCell>brief.daily</TableCell><TableCell><Badge variant="outline">queued</Badge></TableCell></TableRow>
              <TableRow><TableCell className="font-mono text-xs">job_8275</TableCell><TableCell>b2b.report</TableCell><TableCell><Badge variant="outline" className="border-success/30 text-success">done</Badge></TableCell></TableRow>
              <TableRow><TableCell className="font-mono text-xs">job_8270</TableCell><TableCell>signal.outcome</TableCell><TableCell><Badge variant="outline" className="border-destructive/30 text-destructive">retry</Badge></TableCell></TableRow>
            </TableBody>
          </Table>
        </Card>

        <Card className="bg-gradient-card border-border/60 p-5">
          <h3 className="font-display font-semibold mb-3">B2B clients</h3>
          <Table>
            <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Plan</TableHead><TableHead>Brand</TableHead></TableRow></TableHeader>
            <TableBody>
              {b2bClients.map((c) => (
                <TableRow key={c.id}>
                  <TableCell className="font-medium">{c.name}</TableCell>
                  <TableCell><Badge variant="outline">{c.plan}</Badge></TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full" style={{ backgroundColor: c.brandColor }} />
                      <span className="font-mono text-xs text-muted-foreground">{c.brandColor}</span>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>

      <Card className="bg-gradient-card border-border/60 p-5">
        <h3 className="font-display font-semibold mb-3">Cost dashboard (mock)</h3>
        <div className="grid gap-3 sm:grid-cols-3">
          <div><div className="text-xs text-muted-foreground">Inference 24h</div><div className="font-mono text-lg">$28.40</div></div>
          <div><div className="text-xs text-muted-foreground">Data feeds 24h</div><div className="font-mono text-lg">$11.78</div></div>
          <div><div className="text-xs text-muted-foreground">Storage 24h</div><div className="font-mono text-lg">$2.00</div></div>
        </div>
      </Card>
    </div>
  );
}
