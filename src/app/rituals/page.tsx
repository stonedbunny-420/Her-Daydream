"use client";

import { useState } from "react";
import PageShell from "@/components/layout/PageShell";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Ritual, TimeOfDay } from "@/types";
import { getTodayString, generateId, STARTER_RITUALS } from "@/lib/constants";

const TIME_LABELS: Record<TimeOfDay, { icon: string; label: string }> = {
  morning: { icon: "🌅", label: "Morning" },
  afternoon: { icon: "☀️", label: "Afternoon" },
  evening: { icon: "🌙", label: "Evening" },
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
              fill={filled ? "#D4A5A5" : "#F5D5D5"}
              opacity={filled ? 1 : 0.4}
              className={filled ? "animate-petal-fill" : ""}
              style={{ animationDelay: `${i * 0.1}s` }}
            />
          );
        })}
        <circle
          cx={50}
          cy={50}
          r={8}
          fill={progress === 1 ? "#C8D5C0" : "#FDF6F0"}
          stroke="#D4A5A5"
          strokeWidth={1}
        />
      </svg>
    </div>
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
        <h1 className="font-heading text-2xl font-semibold text-espresso">
          Rituals
        </h1>
        <p className="text-xs text-espresso/50 font-body mt-1">
          Gentle routines, beautiful habits
        </p>
      </div>

      {/* Bloom summary */}
      <Card className="mb-5 flex items-center gap-4 animate-fade-in">
        <BloomFlower progress={progress} />
        <div>
          <p className="text-sm font-body text-espresso font-medium">
            {completedToday}/{rituals.length} today
          </p>
          <p className="text-xs text-espresso/50 font-body">
            Bloom Score: {getWeekScore()}%
          </p>
          {progress === 1 && rituals.length > 0 && (
            <p className="text-xs text-sage font-body mt-1">
              In full bloom today!
            </p>
          )}
        </div>
      </Card>

      {/* Rituals by time of day */}
      {(["morning", "afternoon", "evening"] as TimeOfDay[]).map((time) => {
        const group = groupedRituals(time);
        if (group.length === 0 && rituals.length > 0) return null;
        return (
          <div key={time} className="mb-5">
            <p className="text-xs text-espresso/50 font-body mb-2 flex items-center gap-1">
              {TIME_LABELS[time].icon} {TIME_LABELS[time].label}
            </p>
            <div className="space-y-2">
              {group.map((ritual) => {
                const done = ritual.completedDates.includes(today);
                return (
                  <Card key={ritual.id} padded={false} className="px-4 py-3">
                    <div className="flex items-center gap-3 group">
                      <button
                        onClick={() => toggleRitual(ritual.id)}
                        className={`
                          w-8 h-8 rounded-full flex items-center justify-center
                          transition-all duration-300
                          ${done ? "bg-sage/30 scale-110" : "bg-petal/30 hover:bg-petal/50"}
                        `}
                      >
                        <span className={`text-base ${done ? "animate-bloom" : ""}`}>
                          {done ? "🌸" : ritual.icon}
                        </span>
                      </button>
                      <span
                        className={`text-sm font-body flex-1 ${
                          done
                            ? "text-espresso/40 line-through"
                            : "text-espresso"
                        }`}
                      >
                        {ritual.name}
                      </span>
                      <button
                        onClick={() => removeRitual(ritual.id)}
                        className="opacity-0 group-hover:opacity-100 text-xs text-rose/40 hover:text-rose transition-opacity"
                      >
                        remove
                      </button>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Empty state with starter rituals */}
      {rituals.length === 0 && (
        <Card className="mb-5">
          <p className="text-sm text-espresso/60 font-body mb-4">
            Start with some gentle rituals:
          </p>
          <div className="space-y-2">
            {STARTER_RITUALS.map((starter) => (
              <button
                key={starter.name}
                onClick={() =>
                  addRitual(starter.name, starter.icon, starter.timeOfDay)
                }
                className="flex items-center gap-3 w-full text-left px-3 py-2 rounded-card hover:bg-petal/20 transition-all"
              >
                <span>{starter.icon}</span>
                <span className="text-sm font-body text-espresso">
                  {starter.name}
                </span>
                <span className="ml-auto text-xs text-rose/40">+ add</span>
              </button>
            ))}
          </div>
        </Card>
      )}

      {/* Add custom ritual */}
      {showAdd ? (
        <Card className="mb-4">
          <Input
            placeholder="Ritual name..."
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            autoFocus
          />
          <div className="flex gap-2 mt-3">
            {(["morning", "afternoon", "evening"] as TimeOfDay[]).map((t) => (
              <button
                key={t}
                onClick={() => setNewTime(t)}
                className={`px-3 py-1 rounded-card text-xs font-body transition-all ${
                  newTime === t
                    ? "bg-rose text-cloud"
                    : "bg-cloud text-espresso/50"
                }`}
              >
                {TIME_LABELS[t].icon} {TIME_LABELS[t].label}
              </button>
            ))}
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
        >
          + Add a Ritual
        </Button>
      )}
    </PageShell>
  );
}
