"use client";

import PageShell from "@/components/layout/PageShell";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export default function ClubPage() {
  return (
    <PageShell>
      <div className="mb-6 animate-fade-in">
        <h1 className="font-heading text-2xl font-semibold text-espresso">
          The Daydreamers Club
        </h1>
        <p className="text-xs text-espresso/50 font-body mt-1">
          Exclusive content for dreamers
        </p>
      </div>

      {/* Hero card */}
      <Card className="mb-5 text-center bg-gradient-to-b from-petal/30 to-cloud animate-fade-in">
        <div className="text-4xl mb-3">💌</div>
        <h2 className="font-heading text-xl font-semibold text-espresso mb-2">
          Join the Daydreamers Club
        </h2>
        <p className="text-sm text-espresso/60 font-body mb-4">
          Unlock aesthetic templates, guided journal series, exclusive content,
          and so much more.
        </p>
        <p className="text-2xl font-heading font-bold text-espresso mb-1">
          $6.99
          <span className="text-sm font-body font-normal text-espresso/50">
            /month
          </span>
        </p>
        <p className="text-xs text-espresso/40 font-body mb-4">
          or $59/year (save 30%)
        </p>
        <Button fullWidth>Start Your Daydream</Button>
      </Card>

      {/* Features */}
      <div className="space-y-3">
        {[
          {
            icon: "🎨",
            title: "Monthly Aesthetic Drop",
            desc: "Canva templates, wallpapers & desktop bundles",
          },
          {
            icon: "📓",
            title: "Guided Journal Series",
            desc: "30-day themed journal journeys like '30 Days of Softness'",
          },
          {
            icon: "📖",
            title: "The Reading Room",
            desc: "Curated soft-life reading lists and mini essays",
          },
          {
            icon: "🌸",
            title: "Seasonal Collections",
            desc: "Unlock new aesthetic themes every season",
          },
          {
            icon: "✨",
            title: "200+ Journal Prompts",
            desc: "Full library of reflection prompts across 5 categories",
          },
          {
            icon: "🖼️",
            title: "Monthly Mood Board",
            desc: "A beautiful visual board for each month's theme",
          },
          {
            icon: "📋",
            title: "Notion Templates",
            desc: "Seasonal planning templates synced to your workspace",
          },
          {
            icon: "🌟",
            title: "Year in Bloom",
            desc: "A gorgeous annual recap of your growth journey",
          },
        ].map((feature) => (
          <Card key={feature.title} className="flex items-start gap-3 animate-fade-in">
            <span className="text-2xl flex-shrink-0">{feature.icon}</span>
            <div>
              <p className="text-sm font-body font-medium text-espresso">
                {feature.title}
              </p>
              <p className="text-xs text-espresso/50 font-body">
                {feature.desc}
              </p>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-6 mb-4 text-center">
        <Button fullWidth>Start Your Daydream</Button>
        <p className="text-xs text-espresso/30 font-body mt-2">
          Cancel anytime. No pressure, ever.
        </p>
      </div>
    </PageShell>
  );
}
