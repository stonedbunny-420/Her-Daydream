"use client";

import { useState, useEffect } from "react";
import PageShell from "@/components/layout/PageShell";
import Card from "@/components/ui/Card";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Ritual, Task, JournalEntry, Goal, GardenState } from "@/types";
import { getTodayString } from "@/lib/constants";
import { initializeGardenFromRituals, calculateStreak, getSeasonalBackground } from "@/lib/garden-utils";
import FlowerSVG from "@/components/garden/FlowerSVG";
import { Sparkles, TrendingUp, Award, Flame, Calendar, TreeDeciduous } from "lucide-react";

const GARDEN_BADGES = [
  { name: "First Seed", icon: Sparkles, requirement: "Earn your first Bloom Point", threshold: 1 },
  { name: "First Sprout", icon: TreeDeciduous, requirement: "Complete your first week", threshold: 7 },
  { name: "Garden Starter", icon: Flame, requirement: "Earn 50 Bloom Points", threshold: 50 },
  { name: "In Full Bloom", icon: Award, requirement: "Earn 100 Bloom Points", threshold: 100 },
  { name: "Green Thumb", icon: TreeDeciduous, requirement: "Earn 250 Bloom Points", threshold: 250 },
  { name: "Garden Keeper", icon: TrendingUp, requirement: "Earn 500 Bloom Points", threshold: 500 },
  { name: "Bloom Queen", icon: Award, requirement: "Earn 1000 Bloom Points", threshold: 1000 },
];

function AnimatedGarden({ gardenState, rituals }: { gardenState: GardenState; rituals: Ritual[] }) {
  const season = getSeasonalBackground();
  
  return (
    <div className={`relative bg-gradient-to-b ${season.gradient} rounded-xl p-4 min-h-[280px] overflow-hidden border border-border`}>
      {/* Sky elements */}
      <div className="absolute top-3 right-4 flex items-center gap-2">
        <span className="text-xs text-muted-foreground font-body">{season.name}</span>
      </div>
      
      {/* Clouds */}
      <div className="absolute top-6 left-8 w-12 h-4 bg-white/40 rounded-full blur-sm" />
      <div className="absolute top-10 left-16 w-8 h-3 bg-white/30 rounded-full blur-sm" />
      <div className="absolute top-8 right-20 w-10 h-3 bg-white/35 rounded-full blur-sm" />
      
      {/* Ground */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-green-100/60 to-transparent rounded-b-xl" />
      <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-amber-100/40 to-transparent rounded-b-xl" />
      
      {/* Flowers */}
      <div className="absolute bottom-8 left-0 right-0 flex items-end justify-center gap-1 px-2">
        {gardenState.flowers.length === 0 ? (
          <div className="text-center pb-8">
            <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-muted/30 flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-muted-foreground/40" />
            </div>
            <p className="text-sm text-muted-foreground font-body">
              Complete rituals to grow your garden
            </p>
            <p className="text-xs text-muted-foreground/60 font-body mt-1">
              Each ritual becomes a flower
            </p>
          </div>
        ) : (
          gardenState.flowers.map((flower, index) => {
            const ritual = rituals.find(r => r.id === flower.ritualId);
            return (
              <div
                key={flower.id}
                className="relative group cursor-pointer"
                style={{
                  transform: `rotate(${flower.rotation}deg)`,
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                <FlowerSVG
                  type={flower.type}
                  color={flower.color}
                  stage={flower.stage}
                  isWilting={flower.isWilting}
                  scale={flower.scale}
                />
                {/* Tooltip on hover */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-card rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10 border border-border">
                  <p className="text-xs font-medium text-foreground">{ritual?.name || "Ritual"}</p>
                  <p className="text-[10px] text-muted-foreground">
                    {calculateStreak(ritual?.completedDates || [])} day streak
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>
      
      {/* Stats overlay */}
      <div className="relative z-10">
        <p className="text-xs text-muted-foreground font-body">Bloom Points</p>
        <p className="font-heading text-3xl font-bold text-foreground">
          {gardenState.totalBlooms * 10 + gardenState.currentStreak}
        </p>
      </div>
      
      {/* Sparkle effects for active garden */}
      {gardenState.flowers.length > 0 && (
        <>
          <div className="absolute top-1/3 left-1/4 w-1 h-1 bg-primary rounded-full animate-sparkle" style={{ animationDelay: "0s" }} />
          <div className="absolute top-1/2 right-1/3 w-1 h-1 bg-primary rounded-full animate-sparkle" style={{ animationDelay: "0.5s" }} />
          <div className="absolute top-2/3 left-1/2 w-1 h-1 bg-primary rounded-full animate-sparkle" style={{ animationDelay: "1s" }} />
        </>
      )}
    </div>
  );
}

export default function GardenPage() {
  const [rituals] = useLocalStorage<Ritual[]>("daydream:rituals", []);
  const [tasks] = useLocalStorage<Task[]>("daydream:tasks", []);
  const [journal] = useLocalStorage<Record<string, JournalEntry>>("daydream:journal", {});
  const [goals] = useLocalStorage<Goal[]>("daydream:goals", []);
  const [gardenState, setGardenState] = useLocalStorage<GardenState>("daydream:garden", {
    flowers: [],
    lastUpdated: getTodayString(),
    totalBlooms: 0,
    currentStreak: 0,
  });
  
  const today = getTodayString();

  // Update garden state when rituals change
  useEffect(() => {
    const newGardenState = initializeGardenFromRituals(rituals, gardenState);
    if (JSON.stringify(newGardenState.flowers) !== JSON.stringify(gardenState.flowers)) {
      setGardenState(newGardenState);
    }
  }, [rituals]);

  // Calculate Bloom Points
  const ritualPoints = rituals.reduce((sum, r) => sum + r.completedDates.length, 0);
  const taskPoints = tasks.filter((t) => t.completed).length;
  const journalPoints = Object.keys(journal).length * 2;
  const goalPoints = goals.filter((g) => g.progress >= 100).length * 5;
  const totalPoints = ritualPoints + taskPoints + journalPoints + goalPoints;

  // Today's earnings
  const todayRitualPoints = rituals.filter((r) => r.completedDates.includes(today)).length;
  const todayTaskPoints = tasks.filter((t) => t.date === today && t.completed).length;
  const todayJournalPoints = journal[today] ? 2 : 0;
  const todayTotal = todayRitualPoints + todayTaskPoints + todayJournalPoints;

  // Badges
  const nextBadge = GARDEN_BADGES.find((b) => totalPoints < b.threshold);
  const earnedBadges = GARDEN_BADGES.filter((b) => totalPoints >= b.threshold);

  return (
    <PageShell>
      <div className="mb-6 animate-fade-in">
        <h1 className="font-heading text-2xl font-semibold text-foreground">
          Bloom Garden
        </h1>
        <p className="text-xs text-muted-foreground font-body mt-1">
          Watch your garden grow with each completed ritual
        </p>
      </div>

      {/* Animated Garden */}
      <div className="mb-5 animate-fade-in">
        <AnimatedGarden gardenState={gardenState} rituals={rituals} />
      </div>

      {/* Today's bloom */}
      <Card className="mb-4 animate-fade-in" style={{ animationDelay: "0.1s" }}>
        <div className="flex items-center gap-2 mb-3">
          <Calendar className="w-4 h-4 text-primary" />
          <p className="text-xs text-muted-foreground font-body">Today&apos;s Bloom</p>
        </div>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div>
            <p className="text-lg font-heading font-bold text-foreground">{todayRitualPoints}</p>
            <p className="text-[10px] text-muted-foreground font-body">Rituals</p>
          </div>
          <div>
            <p className="text-lg font-heading font-bold text-foreground">{todayTaskPoints}</p>
            <p className="text-[10px] text-muted-foreground font-body">Tasks</p>
          </div>
          <div>
            <p className="text-lg font-heading font-bold text-foreground">{todayJournalPoints}</p>
            <p className="text-[10px] text-muted-foreground font-body">Journal</p>
          </div>
        </div>
        <div className="mt-3 pt-3 border-t border-border text-center">
          <p className="text-sm font-body text-foreground">
            <span className="font-medium text-primary">+{todayTotal}</span> Bloom Points today
          </p>
        </div>
      </Card>

      {/* Flower legend */}
      <Card className="mb-4 animate-fade-in" style={{ animationDelay: "0.15s" }}>
        <div className="flex items-center gap-2 mb-3">
          <TreeDeciduous className="w-4 h-4 text-primary" />
          <p className="text-xs text-muted-foreground font-body">Growth Stages</p>
        </div>
        <div className="grid grid-cols-6 gap-2">
          {["Seed", "Sprout", "Bud", "Bloom", "Full", "Tree"].map((stage, i) => (
            <div key={stage} className="text-center">
              <div className="w-8 h-8 mx-auto mb-1 rounded-full bg-muted/30 flex items-center justify-center text-xs">
                {i + 1}
              </div>
              <p className="text-[9px] text-muted-foreground">{stage}</p>
            </div>
          ))}
        </div>
        <p className="text-[10px] text-muted-foreground/60 mt-3 text-center">
          Flowers grow based on your ritual streak length
        </p>
      </Card>

      {/* Point breakdown */}
      <Card className="mb-4 animate-fade-in" style={{ animationDelay: "0.2s" }}>
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="w-4 h-4 text-primary" />
          <p className="text-xs text-muted-foreground font-body">How You Bloom</p>
        </div>
        <div className="space-y-2 text-sm font-body">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Rituals completed</span>
            <span className="text-foreground font-medium">{ritualPoints} pts</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Tasks done</span>
            <span className="text-foreground font-medium">{taskPoints} pts</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Journal entries</span>
            <span className="text-foreground font-medium">{journalPoints} pts</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Goals achieved</span>
            <span className="text-foreground font-medium">{goalPoints} pts</span>
          </div>
          <div className="flex justify-between pt-2 border-t border-border">
            <span className="font-medium text-foreground">Total</span>
            <span className="font-bold text-primary">{totalPoints} pts</span>
          </div>
        </div>
      </Card>

      {/* Badges */}
      <Card className="mb-4 animate-fade-in" style={{ animationDelay: "0.25s" }}>
        <div className="flex items-center gap-2 mb-3">
          <Award className="w-4 h-4 text-primary" />
          <p className="text-xs text-muted-foreground font-body">Petal Badges</p>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {GARDEN_BADGES.map((badge) => {
            const earned = totalPoints >= badge.threshold;
            const IconComponent = badge.icon;
            return (
              <div
                key={badge.name}
                className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all ${
                  earned ? "bg-primary/20" : "opacity-30"
                }`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  earned ? "bg-primary/30" : "bg-muted"
                }`}>
                  <IconComponent className={`w-4 h-4 ${earned ? "text-primary" : "text-muted-foreground"}`} />
                </div>
                <span className="text-[8px] text-card-foreground font-body text-center leading-tight">
                  {badge.name}
                </span>
              </div>
            );
          })}
        </div>
        {nextBadge && (
          <div className="mt-3 pt-3 border-t border-border">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Next badge:</span>
              <span className="text-foreground font-medium">{nextBadge.name}</span>
            </div>
            <div className="w-full h-1.5 bg-muted rounded-full mt-2 overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-500"
                style={{ width: `${Math.min((totalPoints / nextBadge.threshold) * 100, 100)}%` }}
              />
            </div>
            <p className="text-[10px] text-muted-foreground mt-1">
              {nextBadge.threshold - totalPoints} more points to go
            </p>
          </div>
        )}
      </Card>

      {/* Motivation */}
      <div className="text-center py-4">
        <p className="text-xs text-muted-foreground font-body italic">
          No leaderboards. No comparisons. No pressure.
          <br />
          This garden grows at your pace.
        </p>
      </div>
    </PageShell>
  );
}
