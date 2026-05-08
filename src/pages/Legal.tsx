import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Scale } from "lucide-react";

const sections = {
  risk: [
    {
      h: "1. Nature of the service",
      p: "Sentinel Markets AI is an analytical and educational tool. It provides AI-generated scenarios, risk and confidence scores, and historical signal records. It is not a broker, dealer, investment adviser, or trading bot.",
    },
    {
      h: "2. No individual investment advice",
      p: "Nothing produced by the service constitutes individual investment advice or a personal recommendation. We do not know your financial situation, risk tolerance, or objectives.",
    },
    {
      h: "3. Risk of loss",
      p: "Trading and investing in financial instruments — including crypto, equities, FX and commodities — involves substantial risk and can result in the loss of all invested capital.",
    },
    {
      h: "4. No guarantees",
      p: "We do not guarantee accuracy, completeness, or any specific outcome. Past performance shown in the Trust Ledger does not predict future results.",
    },
    {
      h: "5. Your responsibility",
      p: "All trading and investment decisions are made by you alone. Consider consulting a licensed financial professional in your jurisdiction.",
    },
  ],
  privacy: [
    { h: "1. Data we collect", p: "Account data (email, plan), usage data (analyses run, pages viewed), and content you submit (e.g. portfolio inputs). We do not request brokerage credentials." },
    { h: "2. How we use it", p: "To operate the service, deliver reports, improve models, and meet legal obligations." },
    { h: "3. Sharing", p: "We do not sell personal data. We use processors strictly to operate the service." },
    { h: "4. Retention", p: "We retain data for as long as needed to provide the service or as required by law." },
    { h: "5. Your rights", p: "You may request access, correction, or deletion of your personal data." },
  ],
  offer: [
    { h: "1. Subject", p: "By using Sentinel Markets AI you accept this public offer. Plans, prices and limits are listed on the Billing page." },
    { h: "2. Payments", p: "Subscriptions are billed monthly. Refunds follow applicable consumer law." },
    { h: "3. Acceptable use", p: "You will not resell, scrape, reverse-engineer, or use the service for unlawful activity." },
    { h: "4. Termination", p: "We may suspend access for breach of these terms. You may cancel at any time." },
    { h: "5. Liability", p: "To the maximum extent permitted by law, we are not liable for trading losses, missed opportunities, or indirect damages." },
  ],
};

export default function Legal() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="font-display text-2xl md:text-3xl font-semibold flex items-center gap-2">
          <Scale className="h-6 w-6 text-primary" /> Legal
        </h1>
        <p className="text-sm text-muted-foreground mt-1">Drafts for review. Not individual investment advice.</p>
      </div>

      <Tabs defaultValue="risk">
        <TabsList>
          <TabsTrigger value="risk">Risk Disclosure</TabsTrigger>
          <TabsTrigger value="privacy">Privacy Policy</TabsTrigger>
          <TabsTrigger value="offer">Offer</TabsTrigger>
        </TabsList>
        {(Object.keys(sections) as Array<keyof typeof sections>).map((k) => (
          <TabsContent key={k} value={k}>
            <Card className="bg-gradient-card border-border/60 p-6 space-y-5">
              {sections[k].map((s) => (
                <div key={s.h}>
                  <h3 className="font-display font-semibold mb-1.5">{s.h}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.p}</p>
                </div>
              ))}
              <div className="text-xs text-muted-foreground border-t border-border/60 pt-4">
                Draft v0.1 — for demo and review. Always state: not individual investment advice.
              </div>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
