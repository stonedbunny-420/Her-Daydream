"use client";

import { useState } from "react";
import PageShell from "@/components/layout/PageShell";
import Card from "@/components/ui/Card";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { JournalEntry, MoodEntry, MOOD_OPTIONS } from "@/types";
import { getTodayString, getDailyPrompt } from "@/lib/constants";

export default function JournalPage() {
  const today = getTodayString();
  const [entries, setEntries] = useLocalStorage<Record<string, JournalEntry>>(
    "daydream:journal",
    {}
  );
  const [mood] = useLocalStorage<MoodEntry | null>(
    `daydream:mood:${today}`,
    null
  );
  const [viewingDate, setViewingDate] = useState(today);
  const [showArchive, setShowArchive] = useState(false);

  const entry = entries[viewingDate] || {
    date: viewingDate,
    reflection: "",
    gratitude: ["", "", ""],
    mood: mood?.mood,
    prompt: getDailyPrompt(),
  };

  const isToday = viewingDate === today;
  const prompt = isToday
    ? getDailyPrompt()
    : entry.prompt || getDailyPrompt();

  const updateEntry = (updates: Partial<JournalEntry>) => {
    setEntries((prev) => ({
      ...prev,
      [viewingDate]: { ...entry, ...updates, date: viewingDate },
    }));
  };

  const updateGratitude = (index: number, value: string) => {
    const newGratitude = [...(entry.gratitude || ["", "", ""])];
    newGratitude[index] = value;
    updateEntry({ gratitude: newGratitude });
  };

  const moodInfo = MOOD_OPTIONS.find((m) => m.mood === (entry.mood || mood?.mood));

  // Get past entries for archive
  const pastDates = Object.keys(entries)
    .filter((d) => d !== today)
    .sort((a, b) => b.localeCompare(a));

  return (
    <PageShell>
      <div className="mb-6 animate-fade-in">
        <h1 className="font-heading text-2xl font-semibold text-espresso">
          Journal
        </h1>
        <p className="text-xs text-espresso/50 font-body mt-1">
          A quiet space for your thoughts
        </p>
      </div>

      {!showArchive ? (
        <>
          {/* Date indicator */}
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-espresso/60 font-body">
              {isToday
                ? "Today"
                : new Date(viewingDate + "T12:00:00").toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                  })}
            </p>
            <button
              onClick={() => setShowArchive(true)}
              className="text-xs text-rose/60 hover:text-rose font-body transition-colors"
            >
              Past entries
            </button>
          </div>

          {/* Mood recap */}
          {moodInfo && (
            <Card className="mb-4 animate-fade-in">
              <p className="text-xs text-espresso/50 font-body mb-1">
                Your mood
              </p>
              <div className="flex items-center gap-2">
                <span className="text-2xl">{moodInfo.icon}</span>
                <span className="text-sm font-body text-espresso">
                  {moodInfo.label}
                </span>
              </div>
            </Card>
          )}

          {/* Journal Prompt */}
          <Card className="mb-4 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <p className="text-xs text-espresso/50 font-body mb-2">
              Prompt of the Day
            </p>
            <p className="font-heading text-base text-espresso italic mb-3">
              &ldquo;{prompt}&rdquo;
            </p>
            <textarea
              placeholder="Let your thoughts flow..."
              value={entry.reflection}
              onChange={(e) => updateEntry({ reflection: e.target.value })}
              className="w-full bg-cream border-none rounded-card px-4 py-3 font-body text-sm text-espresso placeholder:text-rose/30 placeholder:italic focus:ring-2 focus:ring-rose/30 transition-all resize-none min-h-[120px]"
            />
          </Card>

          {/* Gratitude */}
          <Card className="mb-4 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <p className="text-xs text-espresso/50 font-body mb-3">
              Three small things I noticed today...
            </p>
            <div className="space-y-2">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-rose/40 text-sm">🌷</span>
                  <input
                    type="text"
                    placeholder={
                      i === 0
                        ? "Something that made me smile..."
                        : i === 1
                        ? "A moment of peace..."
                        : "A small kindness..."
                    }
                    value={entry.gratitude?.[i] || ""}
                    onChange={(e) => updateGratitude(i, e.target.value)}
                    className="flex-1 bg-transparent border-none text-sm font-body text-espresso placeholder:text-rose/25 placeholder:italic focus:outline-none"
                  />
                </div>
              ))}
            </div>
          </Card>

          {/* Free space */}
          <Card className="mb-4 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <p className="text-xs text-espresso/50 font-body mb-2">
              Open Space
            </p>
            <textarea
              placeholder="Write freely... this is just for you."
              className="w-full bg-transparent border-none font-body text-sm text-espresso placeholder:text-rose/30 placeholder:italic focus:outline-none resize-none min-h-[100px]"
            />
          </Card>
        </>
      ) : (
        /* Archive view */
        <>
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-espresso/60 font-body">Past Entries</p>
            <button
              onClick={() => {
                setShowArchive(false);
                setViewingDate(today);
              }}
              className="text-xs text-rose/60 hover:text-rose font-body transition-colors"
            >
              Back to today
            </button>
          </div>

          {pastDates.length === 0 ? (
            <Card>
              <p className="text-sm text-espresso/40 italic font-body text-center">
                Your journal story begins today.
              </p>
            </Card>
          ) : (
            <div className="space-y-3">
              {pastDates.map((date) => {
                const e = entries[date];
                const mInfo = MOOD_OPTIONS.find((m) => m.mood === e.mood);
                return (
                  <button
                    key={date}
                    onClick={() => {
                      setViewingDate(date);
                      setShowArchive(false);
                    }}
                    className="w-full text-left"
                  >
                    <Card className="hover:shadow-lifted transition-shadow">
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-espresso/50 font-body">
                          {new Date(date + "T12:00:00").toLocaleDateString("en-US", {
                            weekday: "short",
                            month: "short",
                            day: "numeric",
                          })}
                        </p>
                        {mInfo && <span>{mInfo.icon}</span>}
                      </div>
                      {e.reflection && (
                        <p className="text-sm text-espresso/70 font-body mt-1 line-clamp-2">
                          {e.reflection}
                        </p>
                      )}
                    </Card>
                  </button>
                );
              })}
            </div>
          )}
        </>
      )}
    </PageShell>
  );
}
