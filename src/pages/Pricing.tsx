import { useState } from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

type Currency = "USD" | "KSH";

interface Tier {
  key: string;
  name: string;
  usd: number | null;
  ksh: number | null;
  desc: string;
  features: string[];
  highlight: boolean;
  cta: string;
  planParam?: string;
}

const tiers: Tier[] = [
  {
    key: "starter",
    name: "Starter",
    usd: 20,
    ksh: 2600,
    desc: "For owners taking their first portfolio digital.",
    features: [
      "Up to 20 units",
      "Tenant ledger and invoicing",
      "Limited document storage",
      "Email support",
    ],
    highlight: false,
    cta: "Start with Starter",
    planParam: "starter",
  },
  {
    key: "investor",
    name: "Investor",
    usd: 8,
    ksh: 1040,
    desc: "For overseas owners managing their own investment properties.",
    features: [
      "Up to 2 users (Landlord & Tenant)",
      "Analytics and reports",
      "Limited document storage",
      "Access to service providers",
      "Priority support",
      "Service provision connection",
    ],
    highlight: false,
    cta: "Start with Investor",
    planParam: "investor",
  },
  {
    key: "professional",
    name: "Professional",
    usd: 60,
    ksh: 7800,
    desc: "For growing landlords with active operations.",
    features: [
      "Up to 100 units",
      "Caretaker & service-provider workflows",
      "Financial reporting suite",
      "Reminder automation",
      "Priority support",
    ],
    highlight: true,
    cta: "Start with Professional",
    planParam: "professional",
  },
  {
    key: "enterprise",
    name: "Enterprise",
    usd: null,
    ksh: null,
    desc: "For institutional portfolios with bespoke needs.",
    features: [
      "Unlimited users and units",
      "Custom integrations",
      "SSO & advanced permissions",
      "99% uptime SLA",
      "Dedicated Customer Success Manager",
    ],
    highlight: false,
    cta: "Talk to us",
  },
];

function formatPrice(tier: Tier, currency: Currency) {
  if (tier.usd == null) return { price: "Custom", cadence: "" };
  if (currency === "USD") {
    return { price: `USD ${tier.usd.toLocaleString()}`, cadence: "/ month" };
  }
  return { price: `KSh ${tier.ksh!.toLocaleString()}`, cadence: "/ month" };
}

export default function Pricing() {
  const [currency, setCurrency] = useState<Currency>("USD");

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteHeader />

      <section className="py-10 lg:py-12 bg-subtle">
        <div className="container-narrow text-center">
          <div className="flex items-center justify-center gap-3 mb-4 text-accent text-xs uppercase tracking-[0.25em]">
            <span className="gold-rule" /><span>Pricing</span><span className="gold-rule" />
          </div>
          <h1 className="font-serif text-5xl md:text-6xl text-balance mb-6">
            Plans that scale with the portfolio.
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8">
            Transparent, per-month pricing. No setup fees. Cancel any time.
          </p>

          <div className="flex justify-center">
            <Tabs value={currency} onValueChange={(v) => setCurrency(v as Currency)}>
              <TabsList>
                <TabsTrigger value="USD">USD ($)</TabsTrigger>
                <TabsTrigger value="KSH">KSH (KSh)</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-wide grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {tiers.map((t) => {
            const { price, cadence } = formatPrice(t, currency);
            return (
              <div
                key={t.key}
                className={`flex flex-col p-8 lg:p-10 border ${
                  t.highlight
                    ? "border-accent bg-card shadow-elegant relative"
                    : "border-border bg-card"
                }`}
              >
                {t.highlight && (
                  <div className="absolute -top-3 left-8 bg-accent text-accent-foreground text-xs uppercase tracking-widest px-3 py-1 font-medium">
                    Most chosen
                  </div>
                )}
                <h3 className="font-serif text-2xl mb-2">{t.name}</h3>
                <p className="text-sm text-muted-foreground mb-6 min-h-[3rem]">{t.desc}</p>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="font-serif text-4xl">{price}</span>
                  <span className="text-muted-foreground text-sm">{cadence}</span>
                </div>
                <ul className="space-y-3 mb-10 flex-1">
                  {t.features.map((f) => (
                    <li key={f} className="flex gap-3 text-sm">
                      <Check className="h-5 w-5 text-accent shrink-0" strokeWidth={2} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  size="lg"
                  variant={t.highlight ? "default" : "outline"}
                  className="w-full"
                >
                  <Link
                    to={
                      t.planParam
                        ? `/auth?mode=register&plan=${t.planParam}&currency=${currency}`
                        : "/auth?mode=register"
                    }
                  >
                    {t.cta}
                  </Link>
                </Button>
              </div>
            );
          })}
        </div>
        <p className="container-narrow text-xs text-muted-foreground text-center mt-10">
          USD prices are indicative. Payments are processed in KSh via M-PESA at checkout.
        </p>
      </section>

      <SiteFooter />
    </div>
  );
}
