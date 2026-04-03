"use client";

import { useState } from "react";
import PageShell from "@/components/layout/PageShell";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import ProgressRing from "@/components/ui/ProgressRing";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Goal } from "@/types";
import { generateId, getTodayString, AFFIRMATIONS } from "@/lib/constants";

export default function GoalsPage() {
  const [goals, setGoals] = useLocalStorage<Goal[]>("daydream:goals", []);
  const [showAdd, setShowAdd] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);
  const [newGoal, setNewGoal] = useState({ title: "", description: "" });

  const dailyAffirmation =
    AFFIRMATIONS[new Date().getDay() % AFFIRMATIONS.length];

  const addGoal = () => {
    if (!newGoal.title.trim()) return;
    setGoals((prev) => [
      ...prev,
      {
        id: generateId(),
        title: newGoal.title.trim(),
        description: newGoal.description.trim(),
        progress: 0,
        reflection: "",
        createdAt: getTodayString(),
      },
    ]);
    setNewGoal({ title: "", description: "" });
    setShowAdd(false);
  };

  const updateGoal = (id: string, updates: Partial<Goal>) => {
    setGoals((prev) =>
      prev.map((g) => (g.id === id ? { ...g, ...updates } : g))
    );
  };

  const deleteGoal = (id: string) => {
    setGoals((prev) => prev.filter((g) => g.id !== id));
    setSelectedGoal(null);
  };

  const detail = goals.find((g) => g.id === selectedGoal);

  return (
    <PageShell>
      <div className="mb-6 animate-fade-in">
        <h1 className="font-heading text-2xl font-semibold text-espresso">
          Goals & Growth
        </h1>
        <p className="text-xs text-espresso/50 font-body mt-1">
          Gentle ambition, real progress
        </p>
      </div>

      {/* Encouragement */}
      <Card className="mb-5 bg-gradient-to-r from-petal/20 to-lavender/20 animate-fade-in">
        <p className="text-xs text-espresso/40 font-body mb-1">
          Gentle reminder
        </p>
        <p className="font-heading text-sm text-espresso italic">
          &ldquo;{dailyAffirmation}&rdquo;
        </p>
      </Card>

      {detail ? (
        <div className="animate-fade-in">
          <button
            onClick={() => setSelectedGoal(null)}
            className="text-xs text-rose/60 hover:text-rose font-body mb-4"
          >
            ← All goals
          </button>

          <Card className="mb-4">
            <h2 className="font-heading text-xl font-semibold text-espresso mb-1">
              {detail.title}
            </h2>
            {detail.description && (
              <p className="text-sm text-espresso/60 font-body mb-4">
                {detail.description}
              </p>
            )}

            <div className="flex items-center gap-4 mb-4">
              <ProgressRing
                progress={detail.progress / 100}
                size={72}
                strokeWidth={6}
                color="text-sage"
              >
                <span className="text-sm font-body text-espresso/70 font-medium">
                  {detail.progress}%
                </span>
              </ProgressRing>
              <div className="flex-1">
                <p className="text-xs text-espresso/40 font-body mb-1">
                  Progress
                </p>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={detail.progress}
                  onChange={(e) =>
                    updateGoal(detail.id, {
                      progress: parseInt(e.target.value),
                    })
                  }
                  className="w-full accent-sage h-1.5"
                />
                <div className="flex justify-between text-[10px] text-espresso/30 font-body mt-0.5">
                  <span>Just starting</span>
                  <span>Getting there</span>
                  <span>Done!</span>
                </div>
              </div>
            </div>

            {detail.progress >= 100 && (
              <div className="bg-sage/10 rounded-card p-3 text-center mb-3">
                <p className="text-sm font-body text-sage">
                  🌸 You did it! This goal is complete.
                </p>
              </div>
            )}
          </Card>

          <Card className="mb-4">
            <p className="text-xs text-espresso/40 font-body mb-2">
              Progress Reflection
            </p>
            <textarea
              placeholder="How are you feeling about this goal? What's working? What needs adjusting?"
              value={detail.reflection}
              onChange={(e) =>
                updateGoal(detail.id, { reflection: e.target.value })
              }
              className="w-full bg-cream border-none rounded-card px-4 py-3 font-body text-sm text-espresso placeholder:text-rose/30 placeholder:italic focus:ring-2 focus:ring-rose/30 resize-none min-h-[100px]"
            />
          </Card>

          <button
            onClick={() => deleteGoal(detail.id)}
            className="text-xs text-rose/40 hover:text-rose font-body transition-colors"
          >
            Remove goal
          </button>
        </div>
      ) : (
        <>
          {goals.length === 0 && !showAdd ? (
            <Card className="text-center py-8">
              <div className="text-3xl mb-3">🎯</div>
              <p className="text-sm text-espresso/50 font-body">
                Set a gentle goal. No pressure, just direction.
              </p>
            </Card>
          ) : (
            <div className="space-y-3 mb-4">
              {goals.map((goal) => (
                <button
                  key={goal.id}
                  onClick={() => setSelectedGoal(goal.id)}
                  className="w-full text-left"
                >
                  <Card className="hover:shadow-lifted transition-shadow">
                    <div className="flex items-center gap-3">
                      <ProgressRing
                        progress={goal.progress / 100}
                        size={44}
                        strokeWidth={4}
                        color={goal.progress >= 100 ? "text-sage" : "text-rose"}
                      >
                        <span className="text-[10px] font-body text-espresso/60">
                          {goal.progress}%
                        </span>
                      </ProgressRing>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-body font-medium text-espresso truncate">
                          {goal.title}
                        </p>
                        {goal.description && (
                          <p className="text-xs text-espresso/40 font-body truncate">
                            {goal.description}
                          </p>
                        )}
                      </div>
                      {goal.progress >= 100 && <span>🌸</span>}
                    </div>
                  </Card>
                </button>
              ))}
            </div>
          )}

          {showAdd ? (
            <Card className="mb-4 animate-fade-in">
              <p className="text-xs text-espresso/50 font-body mb-3">
                Set a new goal
              </p>
              <div className="space-y-3">
                <Input
                  placeholder="What would you like to achieve?"
                  value={newGoal.title}
                  onChange={(e) =>
                    setNewGoal((p) => ({ ...p, title: e.target.value }))
                  }
                  autoFocus
                />
                <Input
                  placeholder="Why does this matter to you? (optional)"
                  value={newGoal.description}
                  onChange={(e) =>
                    setNewGoal((p) => ({ ...p, description: e.target.value }))
                  }
                />
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    onClick={() => setShowAdd(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button onClick={addGoal} className="flex-1">
                    Set Goal
                  </Button>
                </div>
              </div>
            </Card>
          ) : (
            <Button
              variant="secondary"
              fullWidth
              onClick={() => setShowAdd(true)}
            >
              + Set a Goal
            </Button>
          )}
        </>
      )}
    </PageShell>
  );
}
