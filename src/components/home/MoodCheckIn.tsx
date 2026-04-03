"use client";

import { useLocalStorage } from "@/hooks/useLocalStorage";
import { MoodEntry, MOOD_OPTIONS, Mood } from "@/types";
import { getTodayString } from "@/lib/constants";
import Card from "@/components/ui/Card";

export default function MoodCheckIn() {
  const today = getTodayString();
  const [mood, setMood] = useLocalStorage<MoodEntry | null>(
    `daydream:mood:${today}`,
    null
  );

  const handleSelect = (m: Mood) => {
    setMood({ date: today, mood: m, time: new Date().toLocaleTimeString() });
  };

  return (
    <Card className="mb-4 animate-fade-in" style={{ animationDelay: "0.2s" }}>
      <p className="text-xs text-espresso/50 font-body mb-3">
        How are you feeling?
      </p>
      <div className="flex justify-between">
        {MOOD_OPTIONS.map((opt) => (
          <button
            key={opt.mood}
            onClick={() => handleSelect(opt.mood)}
            className={`
              flex flex-col items-center gap-1 px-2 py-2 rounded-card transition-all duration-200
              ${
                mood?.mood === opt.mood
                  ? "bg-petal/50 scale-110"
                  : "hover:bg-petal/20"
              }
            `}
          >
            <span className="text-2xl">{opt.icon}</span>
            <span className="text-[10px] text-espresso/50 font-body">
              {opt.label}
            </span>
          </button>
        ))}
      </div>
    </Card>
  );
}
