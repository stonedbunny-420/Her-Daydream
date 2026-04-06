"use client";

import { useState } from "react";
import PageShell from "@/components/layout/PageShell";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Ritual, TimeOfDay } from "@/types";
import { getTodayString, generateId, STARTER_RITUALS } from "@/lib/constants";
import { calculateStreak } from "@/lib/garden-utils";
import {
  Sunrise,
  Sun,
  Moon,
  Sparkles,
  Flame,
  Plus,
  Trash2,
  CheckCircle2,
  Circle,
} from "lucide-react";

const TIME_CONFIG: Record<TimeOfDay, { icon: typeof Sunrise; label: string; color: string }> = {
  morning: { icon: Sunrise, label: "Morning", color: "text-amber-500" },
  afternoon: { icon: Sun, label: "Afternoon", color: "text-orange-500" },
  evening: { icon: Moon, label: "Evening", color: "text-indigo-400" },
};

function BloomFlower({ progress }: { progress: number }) {
  const petals = 5;
  const filledPetals = Math.round(progress * petals);

  return (
    <div className="relative w-16 h-16 flex items-center justify-center">
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {Array.from({ length: petals }).map((_, i) => {
          const angle = (i * 360) / petals - 90;
          const rad = (angle * Math.PI) / 180;
          const cx = 50 + Math.cos(rad) * 22;
          const cy = 50 + Math.sin(rad) * 22;
          const filled = i < filledPetals;
          return (
            <ellipse
              key={i}
              cx={cx}
              cy={cy}
              rx={14}
              ry={10}
              transform={`rotate(${angle + 90}, ${cx}, ${cy})`}
              className={filled ? "fill-primary" : "fill-muted"}
              opacity={filled ? 1 : 0.4}
              style={{ animationDelay: `${i * 0.1}s` }}
            />
          );
        })}
        <circle
          cx={50}
          cy={50}
          r={8}
          className={progress === 1 ? "fill-emerald-200" : "fill-card"}
          stroke="currentColor"
          strokeWidth={1}
        />
      </svg>
    </div>
  );
}

function RitualItem({
  ritual,
  isCompleted,
  onToggle,
  onRemove,
}: {
  ritual: Ritual;
  isCompleted: boolean;
  onToggle: () => void;
  onRemove: () => void;
}) {
  const streak = calculateStreak(ritual.completedDates);
  
  return (
    <Card padded={false} className="px-4 py-3">
      <div className="flex items-center gap-3 group">
        <button
          onClick={onToggle}
          className={`
            w-9 h-9 rounded-full flex items-center justify-center
            transition-all duration-300
            ${isCompleted ? "bg-primary/30 scale-110" : "bg-muted hover:bg-muted/80"}
          `}
        >
          {isCompleted ? (
            <CheckCircle2 className="w-5 h-5 text-primary" />
          ) : (
            <span className="text-lg">{ritual.icon}</span>
          )}
        </button>
        <div className="flex-1 min-w-0">
          <span
            className={`text-sm font-body block ${
              isCompleted
                ? "text-muted-foreground line-through"
                : "text-foreground"
            }`}
          >
            {ritual.name}
          </span>
          {streak > 0 && (
            <span className="text-xs text-amber-500 flex items-center gap-1">
              <Flame className="w-3 h-3" />
              {streak} day streak
            </span>
          )}
        </div>
        <button
          onClick={onRemove}
          className="opacity-0 group-hover:opacity-100 p-1 rounded-lg hover:bg-muted transition-all"
        >
          <Trash2 className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>
    </Card>
  );
}

export default function RitualsPage() {
  const [rituals, setRituals] = useLocalStorage<Ritual[]>(
    "daydream:rituals",
    []
  );
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState("");
  const [newTime, setNewTime] = useState<TimeOfDay>("morning");
  const today = getTodayString();

  const completedToday = rituals.filter((r) =>
    r.completedDates.includes(today)
  ).length;
  const progress = rituals.length > 0 ? completedToday / rituals.length : 0;

  const toggleRitual = (id: string) => {
    setRituals((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        const done = r.completedDates.includes(today);
        return {
          ...r,
          completedDates: done
            ? r.completedDates.filter((d) => d !== today)
            : [...r.completedDates, today],
        };
      })
    );
  };

  const addRitual = (name: string, icon: string, timeOfDay: TimeOfDay) => {
    setRituals((prev) => [
      ...prev,
      {
        id: generateId(),
        name,
        icon,
        timeOfDay,
        completedDates: [],
      },
    ]);
  };

  const addCustomRitual = () => {
    if (!newName.trim()) return;
    addRitual(newName.trim(), "✨", newTime);
    setNewName("");
    setShowAdd(false);
  };

  const removeRitual = (id: string) => {
    setRituals((prev) => prev.filter((r) => r.id !== id));
  };

  const groupedRituals = (time: TimeOfDay) =>
    rituals.filter((r) => r.timeOfDay === time);

  // Calculate bloom score (weekly)
  const getWeekScore = () => {
    let total = 0;
    let completed = 0;
    rituals.forEach((r) => {
      for (let i = 0; i < 7; i++) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const ds = d.toISOString().split("T")[0];
        total++;
        if (r.completedDates.includes(ds)) completed++;
      }
    });
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  };

  return (
    <PageShell>
      <div className="mb-6 animate-fade-in">
        <h1 className="font-heading text-2xl font-semibold text-foreground">
          Rituals
        </h1>
        <p className="text-xs text-muted-foreground font-body mt-1">
          Gentle routines, beautiful habits
        </p>
      </div>

      {/* Bloom summary */}
      <Card className="mb-5 flex items-center gap-4 animate-fade-in">
        <BloomFlower progress={progress} />
        <div>
          <p className="text-sm font-body text-foreground font-medium">
            {completedToday}/{rituals.length} today
          </p>
          <p className="text-xs text-muted-foreground font-body">
            Bloom Score: {getWeekScore()}%
          </p>
          {progress === 1 && rituals.length > 0 && (
            <p className="text-xs text-emerald-500 font-body mt-1 flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              In full bloom today!
            </p>
          )}
        </div>
      </Card>

      {/* Rituals by time of day */}
      {(["morning", "afternoon", "evening"] as TimeOfDay[]).map((time) => {
        const group = groupedRituals(time);
        if (group.length === 0 && rituals.length > 0) return null;
        const config = TIME_CONFIG[time];
        const Icon = config.icon;
        return (
          <div key={time} className="mb-5 animate-fade-in">
            <p className="text-xs text-muted-foreground font-body mb-2 flex items-center gap-1.5">
              <Icon className={`w-4 h-4 ${config.color}`} />
              {config.label}
            </p>
            <div className="space-y-2">
              {group.map((ritual) => {
                const done = ritual.completedDates.includes(today);
                return (
                  <RitualItem
                    key={ritual.id}
                    ritual={ritual}
                    isCompleted={done}
                    onToggle={() => toggleRitual(ritual.id)}
                    onRemove={() => removeRitual(ritual.id)}
                  />
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Empty state with starter rituals */}
      {rituals.length === 0 && (
        <Card className="mb-5 animate-fade-in">
          <p className="text-sm text-muted-foreground font-body mb-4">
            Start with some gentle rituals:
          </p>
          <div className="space-y-2">
            {STARTER_RITUALS.map((starter) => (
              <button
                key={starter.name}
                onClick={() =>
                  addRitual(starter.name, starter.icon, starter.timeOfDay)
                }
                className="flex items-center gap-3 w-full text-left px-3 py-2 rounded-lg hover:bg-muted transition-all"
              >
                <span>{starter.icon}</span>
                <span className="text-sm font-body text-foreground">
                  {starter.name}
                </span>
                <span className="ml-auto text-xs text-primary">+ add</span>
              </button>
            ))}
          </div>
        </Card>
      )}

      {/* Add custom ritual */}
      {showAdd ? (
        <Card className="mb-4 animate-fade-in">
          <Input
            placeholder="Ritual name..."
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            autoFocus
          />
          <div className="flex gap-2 mt-3">
            {(["morning", "afternoon", "evening"] as TimeOfDay[]).map((t) => {
              const config = TIME_CONFIG[t];
              const Icon = config.icon;
              return (
                <button
                  key={t}
                  onClick={() => setNewTime(t)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-body transition-all ${
                    newTime === t
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {config.label}
                </button>
              );
            })}
          </div>
          <div className="flex gap-2 mt-3">
            <Button variant="ghost" onClick={() => setShowAdd(false)} className="flex-1">
              Cancel
            </Button>
            <Button onClick={addCustomRitual} className="flex-1">
              Add Ritual
            </Button>
          </div>
        </Card>
      ) : (
        <Button
          variant="secondary"
          fullWidth
          onClick={() => setShowAdd(true)}
          className="animate-fade-in"
        >
          <Plus className="w-4 h-4 mr-1" />
          Add a Ritual
        </Button>
      )}
    </PageShell>
  );
}
