"use client";

import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Ritual } from "@/types";
import { getTodayString } from "@/lib/constants";
import Card from "@/components/ui/Card";
import ProgressRing from "@/components/ui/ProgressRing";

export default function HabitRings() {
  const [rituals] = useLocalStorage<Ritual[]>("daydream:rituals", []);
  const today = getTodayString();

  if (rituals.length === 0) {
    return (
      <Card className="mb-4 animate-fade-in" style={{ animationDelay: "0.4s" }}>
        <p className="text-xs text-espresso/50 font-body mb-2">
          Ritual Progress
        </p>
        <p className="text-sm text-espresso/40 italic font-body">
          Set up your first rituals in the Rituals tab.
        </p>
      </Card>
    );
  }

  const completedToday = rituals.filter((r) =>
    r.completedDates.includes(today)
  ).length;
  const progress = rituals.length > 0 ? completedToday / rituals.length : 0;

  return (
    <Card className="mb-4 animate-fade-in" style={{ animationDelay: "0.4s" }}>
      <p className="text-xs text-espresso/50 font-body mb-3">
        Ritual Progress
      </p>
      <div className="flex items-center gap-4">
        <ProgressRing progress={progress} size={56} strokeWidth={5}>
          <span className="text-xs font-body text-espresso/70">
            {Math.round(progress * 100)}%
          </span>
        </ProgressRing>
        <div>
          <p className="text-sm font-body text-espresso">
            {completedToday} of {rituals.length} rituals
          </p>
          <p className="text-xs text-espresso/40 font-body">
            {progress === 1
              ? "You're in full bloom today!"
              : progress > 0.5
              ? "You're doing beautifully."
              : "Every small step counts."}
          </p>
        </div>
      </div>
    </Card>
  );
}
