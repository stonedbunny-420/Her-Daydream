"use client";

import Link from "next/link";
import { getDailyPrompt } from "@/lib/constants";
import Card from "@/components/ui/Card";

export default function JournalPrompt() {
  const prompt = getDailyPrompt();

  return (
    <Link href="/journal">
      <Card
        className="mb-4 animate-fade-in hover:shadow-lifted transition-shadow duration-300"
        style={{ animationDelay: "0.5s" }}
      >
        <p className="text-xs text-espresso/50 font-body mb-2">
          Journal Prompt
        </p>
        <p className="font-heading text-base text-espresso italic">
          &ldquo;{prompt}&rdquo;
        </p>
        <p className="text-xs text-rose/60 font-body mt-2">
          Tap to reflect...
        </p>
      </Card>
    </Link>
  );
}
