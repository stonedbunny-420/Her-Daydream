"use client";

import { useState } from "react";
import PageShell from "@/components/layout/PageShell";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { User } from "@/types";

export default function ClubPage() {
  const [user, setUser] = useLocalStorage<User | null>("daydream:user", null);
  const [, setEmails] = useLocalStorage<string[]>(
    "daydream:collected-emails",
    []
  );
  const [joinEmail, setJoinEmail] = useState(user?.email || "");
  const [emailSaved, setEmailSaved] = useState(false);

  const handleSaveEmail = () => {
    if (!joinEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(joinEmail))
      return;
    setEmails((prev) => {
      if (prev.includes(joinEmail)) return prev;
      return [...prev, joinEmail];
    });
    if (user) {
      setUser({ ...user, email: joinEmail });
    }
    setEmailSaved(true);
  };

  return (
    <PageShell>
      <div className="mb-6 animate-fade-in">
        <h1 className="font-heading text-2xl font-semibold text-espresso">
          The Daydreamers Club
        </h1>
        <p className="text-xs text-espresso/50 font-body mt-1">
          Your premium soft-life upgrade
        </p>
      </div>

      {/* Hero */}
      <Card className="mb-5 text-center bg-gradient-to-b from-petal/30 to-cloud animate-fade-in">
        <div className="text-4xl mb-3">💌</div>
        <h2 className="font-heading text-xl font-semibold text-espresso mb-2">
          Upgrade Your Daydream
        </h2>
        <p className="text-sm text-espresso/60 font-body mb-6">
          Unlock every feature, every template, every gentle tool.
          <br />
          The full Her DayDream experience.
        </p>

        {/* Pricing options */}
        <div className="space-y-3 mb-6">
          <div className="bg-petal/20 rounded-card p-4 border-2 border-rose/30">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-body font-medium text-rose bg-rose/10 px-2 py-0.5 rounded-card">
                Most Popular
              </span>
              <span className="text-[10px] text-espresso/40 font-body">
                First month FREE
              </span>
            </div>
            <p className="text-2xl font-heading font-bold text-espresso">
              $10
              <span className="text-sm font-body font-normal text-espresso/50">
                /month
              </span>
            </p>
            <p className="text-xs text-espresso/40 font-body mt-1 mb-3">
              Cancel anytime. No pressure, ever.
            </p>
            {/* Stripe Buy Button - Monthly */}
            <div
              dangerouslySetInnerHTML={{
                __html: `<stripe-buy-button
                  buy-button-id="buy_btn_1THyTrBcE949Iq4UunfQNHQh"
                  publishable-key="pk_live_51TGYY8BcE949Iq4Uwd0WIQjdh0nIpXHUzVjGS14iPh8Gb4Rx8Jt8mvJ7SsIN4uPBeSS2sYkeoZp8ELpiGm3gkD4h00f804DbEv"
                ></stripe-buy-button>`,
              }}
            />
          </div>

          <div className="bg-cloud rounded-card p-4 border border-petal/30">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-body font-medium text-sage bg-sage/10 px-2 py-0.5 rounded-card">
                Best Value
              </span>
              <span className="text-[10px] text-espresso/40 font-body">
                Save $70/year
              </span>
            </div>
            <p className="text-2xl font-heading font-bold text-espresso">
              $50
              <span className="text-sm font-body font-normal text-espresso/50">
                /year
              </span>
            </p>
            <p className="text-xs text-espresso/40 font-body mt-1 mb-3">
              That&apos;s just $4.17/month
            </p>
            {/* Stripe Buy Button - Annual */}
            <div
              dangerouslySetInnerHTML={{
                __html: `<stripe-buy-button
                  buy-button-id="buy_btn_1THye4BcE949Iq4UaP8zORqb"
                  publishable-key="pk_live_51TGYY8BcE949Iq4Uwd0WIQjdh0nIpXHUzVjGS14iPh8Gb4Rx8Jt8mvJ7SsIN4uPBeSS2sYkeoZp8ELpiGm3gkD4h00f804DbEv"
                ></stripe-buy-button>`,
              }}
            />
          </div>
        </div>
      </Card>

      {/* Email signup for updates */}
      <Card className="mb-5 animate-fade-in" style={{ animationDelay: "0.1s" }}>
        <div className="text-center">
          <p className="text-xs text-espresso/50 font-body mb-2">
            Get notified about new templates & features
          </p>
          {emailSaved ? (
            <div className="bg-sage/10 rounded-card p-3">
              <p className="text-sm font-body text-sage">
                🌸 You&apos;re on the list! We&apos;ll keep you in the loop.
              </p>
            </div>
          ) : (
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Your email..."
                value={joinEmail}
                onChange={(e) => setJoinEmail(e.target.value)}
                className="flex-1"
              />
              <Button onClick={handleSaveEmail} className="flex-shrink-0">
                Join
              </Button>
            </div>
          )}
        </div>
      </Card>

      {/* What's included */}
      <p className="text-xs text-espresso/50 font-body mb-3">
        What&apos;s included
      </p>
      <div className="space-y-3 mb-6">
        {[
          {
            icon: "📖",
            title: "Book & Movie Trackers",
            desc: "Track your reading and watching with reviews and ratings",
          },
          {
            icon: "📚",
            title: "Class Dashboard",
            desc: "Full student system with assignments, grades, and notes",
          },
          {
            icon: "🎯",
            title: "Goals & Growth System",
            desc: "Set and track goals with gentle progress reflections",
          },
          {
            icon: "🧹",
            title: "Cleaning & Life Reset",
            desc: "Daily, weekly, monthly tasks plus reset routines",
          },
          {
            icon: "🌸",
            title: "Bloom Garden",
            desc: "Grow your virtual garden by completing habits and tasks",
          },
          {
            icon: "🌙",
            title: "Soft Reset Modes",
            desc: "Overwhelmed, low-energy, and reset day views",
          },
          {
            icon: "✨",
            title: "200+ Guided Journal Prompts",
            desc: "Five curated collections for deep self-reflection",
          },
          {
            icon: "🎨",
            title: "Monthly Aesthetic Drops",
            desc: "Canva templates, wallpapers, and desktop bundles",
          },
          {
            icon: "📋",
            title: "Notion Templates",
            desc: "Seasonal planning templates synced to your workspace",
          },
          {
            icon: "🌟",
            title: "Year in Bloom Recap",
            desc: "A gorgeous annual recap of your growth journey",
          },
        ].map((feature) => (
          <Card
            key={feature.title}
            className="flex items-start gap-3 animate-fade-in"
          >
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

      <div className="text-center pb-4">
        <p className="text-xs text-espresso/20 font-body">
          Questions? Reach out at hello@herdaydream.com
        </p>
      </div>
    </PageShell>
  );
}
