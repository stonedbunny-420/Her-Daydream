"use client";

import { useLocalStorage } from "@/hooks/useLocalStorage";
import { DailyIntention } from "@/types";
import { getTodayString } from "@/lib/constants";
import Card from "@/components/ui/Card";

export default function IntentionCard() {
  const today = getTodayString();
  const [intention, setIntention] = useLocalStorage<DailyIntention | null>(
    `daydream:intention:${today}`,
    null
  );

  return (
    <Card className="mb-4 animate-fade-in" style={{ animationDelay: "0.1s" }}>
      <p className="text-xs text-espresso/50 font-body mb-2">
        Daily Intention
      </p>
      {intention?.text ? (
        <p className="font-heading text-lg text-espresso italic">
          &ldquo;{intention.text}&rdquo;
        </p>
      ) : (
        <input
          type="text"
          placeholder="Today I choose..."
          className="w-full bg-transparent border-none font-heading text-lg text-espresso italic placeholder:text-rose/30 focus:outline-none"
          onKeyDown={(e) => {
            if (e.key === "Enter" && e.currentTarget.value.trim()) {
              setIntention({ date: today, text: e.currentTarget.value.trim() });
            }
          }}
          onBlur={(e) => {
            if (e.currentTarget.value.trim()) {
              setIntention({ date: today, text: e.currentTarget.value.trim() });
            }
          }}
        />
      )}
    </Card>
  );
}
