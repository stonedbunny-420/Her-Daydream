"use client";

import PageShell from "@/components/layout/PageShell";
import Card from "@/components/ui/Card";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Ritual, Task, JournalEntry, Goal } from "@/types";
import { getTodayString } from "@/lib/constants";

const FLOWER_TYPES = [
  { name: "Peony", emoji: "🌸", color: "#F5D5D5", bloomPoints: 0 },
  { name: "Daisy", emoji: "🌼", color: "#FDF6F0", bloomPoints: 25 },
  { name: "Tulip", emoji: "🌷", color: "#D4A5A5", bloomPoints: 50 },
  { name: "Rose", emoji: "🌹", color: "#D4A5A5", bloomPoints: 100 },
  { name: "Sunflower", emoji: "🌻", color: "#E8C07D", bloomPoints: 200 },
  { name: "Lotus", emoji: "🪷", color: "#D6CCDF", bloomPoints: 350 },
  { name: "Cherry Blossom", emoji: "🌸", color: "#F5D5D5", bloomPoints: 500 },
  { name: "Lavender", emoji: "💜", color: "#D6CCDF", bloomPoints: 750 },
];

const GARDEN_BADGES = [
  { name: "First Seed", icon: "🌱", requirement: "Earn your first Bloom Point", threshold: 1 },
  { name: "First Sprout", icon: "🌿", requirement: "Complete your first week", threshold: 7 },
  { name: "Garden Starter", icon: "🌷", requirement: "Earn 50 Bloom Points", threshold: 50 },
  { name: "In Full Bloom", icon: "🌸", requirement: "Earn 100 Bloom Points", threshold: 100 },
  { name: "Green Thumb", icon: "🪴", requirement: "Earn 250 Bloom Points", threshold: 250 },
  { name: "Garden Keeper", icon: "🌻", requirement: "Earn 500 Bloom Points", threshold: 500 },
  { name: "Bloom Queen", icon: "👑", requirement: "Earn 1000 Bloom Points", threshold: 1000 },
];

const SEASONS = [
  { name: "Spring Bloom", icon: "🌸", months: [2, 3, 4], bg: "from-petal/20 to-sage/10" },
  { name: "Summer Haze", icon: "☀️", months: [5, 6, 7], bg: "from-amber/15 to-cream" },
  { name: "Golden Autumn", icon: "🍂", months: [8, 9, 10], bg: "from-amber/20 to-rose/10" },
  { name: "Winter Soft", icon: "❄️", months: [11, 0, 1], bg: "from-lavender/20 to-cloud" },
];

function getCurrentSeason() {
  const month = new Date().getMonth();
  return SEASONS.find((s) => s.months.includes(month)) || SEASONS[0];
}

function GardenPlot({
  flowers,
  totalPoints,
}: {
  flowers: typeof FLOWER_TYPES;
  totalPoints: number;
}) {
  // Build a grid of what's planted based on points
  const planted = flowers.filter((f) => totalPoints >= f.bloomPoints);

  return (
    <div className="relative bg-gradient-to-b from-sage/10 to-cream rounded-card-lg p-6 min-h-[220px] overflow-hidden">
      {/* Sky */}
      <div className="absolute top-2 right-4 text-xl opacity-50">
        {getCurrentSeason().icon}
      </div>

      {/* Ground */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-sage/20 to-transparent rounded-b-card-lg" />

      {/* Flowers growing from bottom */}
      <div className="absolute bottom-6 left-0 right-0 flex items-end justify-center gap-3 px-4">
        {planted.length === 0 ? (
          <div className="text-center pb-4">
            <div className="text-3xl mb-2 opacity-30">🌱</div>
            <p className="text-xs text-espresso/30 font-body">
              Complete habits to grow your garden
            </p>
          </div>
        ) : (
          planted.map((flower, i) => {
            const height = 40 + (i * 15);
            const sway = i % 2 === 0 ? "hover:-rotate-3" : "hover:rotate-3";
            return (
              <div
                key={flower.name + i}
                className={`flex flex-col items-center transition-all duration-500 ${sway}`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <span
                  className="animate-bloom"
                  style={{
                    fontSize: `${Math.min(28 + i * 2, 40)}px`,
                    animationDelay: `${i * 0.15}s`,
                  }}
                >
                  {flower.emoji}
                </span>
                <div
                  className="w-0.5 bg-sage/40 rounded-full"
                  style={{ height: `${height}px` }}
                />
              </div>
            );
          })
        )}
      </div>

      {/* Points display */}
      <div className="relative z-10">
        <p className="text-xs text-espresso/40 font-body">Bloom Points</p>
        <p className="font-heading text-3xl font-bold text-espresso">
          {totalPoints}
        </p>
      </div>
    </div>
  );
}

export default function GardenPage() {
  const [rituals] = useLocalStorage<Ritual[]>("daydream:rituals", []);
  const [tasks] = useLocalStorage<Task[]>("daydream:tasks", []);
  const [journal] = useLocalStorage<Record<string, JournalEntry>>(
    "daydream:journal",
    {}
  );
  const [goals] = useLocalStorage<Goal[]>("daydream:goals", []);
  const today = getTodayString();
  const season = getCurrentSeason();

  // Calculate Bloom Points
  // +1 per completed ritual, +1 per completed task, +2 per journal entry, +5 per completed goal
  const ritualPoints = rituals.reduce(
    (sum, r) => sum + r.completedDates.length,
    0
  );
  const taskPoints = tasks.filter((t) => t.completed).length;
  const journalPoints = Object.keys(journal).length * 2;
  const goalPoints = goals.filter((g) => g.progress >= 100).length * 5;

  const totalPoints = ritualPoints + taskPoints + journalPoints + goalPoints;

  // Today's earnings
  const todayRitualPoints = rituals.filter((r) =>
    r.completedDates.includes(today)
  ).length;
  const todayTaskPoints = tasks.filter(
    (t) => t.date === today && t.completed
  ).length;
  const todayJournalPoints = journal[today] ? 2 : 0;
  const todayTotal = todayRitualPoints + todayTaskPoints + todayJournalPoints;

  // Badges earned
  const nextBadge = GARDEN_BADGES.find((b) => totalPoints < b.threshold);

  // Next flower to unlock
  const nextFlower = FLOWER_TYPES.find((f) => totalPoints < f.bloomPoints);

  return (
    <PageShell>
      <div className="mb-6 animate-fade-in">
        <h1 className="font-heading text-2xl font-semibold text-espresso">
          Bloom Garden
        </h1>
        <p className="text-xs text-espresso/50 font-body mt-1">
          {season.icon} {season.name} — watch your garden grow
        </p>
      </div>

      {/* Garden visualization */}
      <div className="mb-5 animate-fade-in">
        <GardenPlot flowers={FLOWER_TYPES} totalPoints={totalPoints} />
      </div>

      {/* Today's bloom */}
      <Card
        className="mb-4 animate-fade-in"
        style={{ animationDelay: "0.1s" }}
      >
        <p className="text-xs text-espresso/50 font-body mb-3">
          Today&apos;s Bloom
        </p>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div>
            <p className="text-lg font-heading font-bold text-espresso">
              {todayRitualPoints}
            </p>
            <p className="text-[10px] text-espresso/40 font-body">Rituals</p>
          </div>
          <div>
            <p className="text-lg font-heading font-bold text-espresso">
              {todayTaskPoints}
            </p>
            <p className="text-[10px] text-espresso/40 font-body">Tasks</p>
          </div>
          <div>
            <p className="text-lg font-heading font-bold text-espresso">
              {todayJournalPoints}
            </p>
            <p className="text-[10px] text-espresso/40 font-body">Journal</p>
          </div>
        </div>
        <div className="mt-3 pt-3 border-t border-petal/30 text-center">
          <p className="text-sm font-body text-espresso">
            <span className="font-medium">+{todayTotal}</span> Bloom Points
            today
          </p>
        </div>
      </Card>

      {/* Point breakdown */}
      <Card
        className="mb-4 animate-fade-in"
        style={{ animationDelay: "0.15s" }}
      >
        <p className="text-xs text-espresso/50 font-body mb-3">
          How You Bloom
        </p>
        <div className="space-y-2 text-sm font-body">
          <div className="flex justify-between">
            <span className="text-espresso/60">🌿 Rituals completed</span>
            <span className="text-espresso font-medium">{ritualPoints} pts</span>
          </div>
          <div className="flex justify-between">
            <span className="text-espresso/60">✅ Tasks done</span>
            <span className="text-espresso font-medium">{taskPoints} pts</span>
          </div>
          <div className="flex justify-between">
            <span className="text-espresso/60">📓 Journal entries</span>
            <span className="text-espresso font-medium">{journalPoints} pts</span>
          </div>
          <div className="flex justify-between">
            <span className="text-espresso/60">🎯 Goals achieved</span>
            <span className="text-espresso font-medium">{goalPoints} pts</span>
          </div>
        </div>
      </Card>

      {/* Next unlock */}
      {nextFlower && (
        <Card
          className="mb-4 animate-fade-in"
          style={{ animationDelay: "0.2s" }}
        >
          <p className="text-xs text-espresso/50 font-body mb-2">
            Next flower to unlock
          </p>
          <div className="flex items-center gap-3">
            <span className="text-3xl opacity-40">{nextFlower.emoji}</span>
            <div className="flex-1">
              <p className="text-sm font-body font-medium text-espresso">
                {nextFlower.name}
              </p>
              <div className="w-full h-1.5 bg-petal/30 rounded-full mt-1 overflow-hidden">
                <div
                  className="h-full bg-rose/60 rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.min(
                      (totalPoints / nextFlower.bloomPoints) * 100,
                      100
                    )}%`,
                  }}
                />
              </div>
              <p className="text-[10px] text-espresso/30 font-body mt-0.5">
                {nextFlower.bloomPoints - totalPoints} more points to go
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Badges */}
      <Card
        className="mb-4 animate-fade-in"
        style={{ animationDelay: "0.25s" }}
      >
        <p className="text-xs text-espresso/50 font-body mb-3">
          Petal Badges
        </p>
        <div className="grid grid-cols-4 gap-2">
          {GARDEN_BADGES.map((badge) => {
            const earned = totalPoints >= badge.threshold;
            return (
              <div
                key={badge.name}
                className={`flex flex-col items-center gap-1 p-2 rounded-card transition-all ${
                  earned ? "bg-petal/30" : "opacity-30"
                }`}
              >
                <span className={`text-2xl ${earned ? "animate-bloom" : ""}`}>
                  {badge.icon}
                </span>
                <span className="text-[8px] text-espresso/60 font-body text-center leading-tight">
                  {badge.name}
                </span>
              </div>
            );
          })}
        </div>
        {nextBadge && (
          <p className="text-xs text-espresso/40 font-body mt-3 text-center italic">
            Next: {nextBadge.icon} {nextBadge.name} — {nextBadge.requirement}
          </p>
        )}
      </Card>

      {/* No leaderboards notice */}
      <div className="text-center py-4">
        <p className="text-xs text-espresso/30 font-body italic">
          No leaderboards. No comparisons. No pressure.
          <br />
          This garden grows at your pace.
        </p>
      </div>
    </PageShell>
  );
}
