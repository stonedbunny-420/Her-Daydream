"use client";

import { useState } from "react";
import PageShell from "@/components/layout/PageShell";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { CleaningTask, CleaningFrequency } from "@/types";
import {
  generateId,
  getTodayString,
  DEFAULT_CLEANING_TASKS,
  RESET_ROUTINES,
} from "@/lib/constants";

const FREQ_LABELS: Record<CleaningFrequency, { label: string; icon: string }> =
  {
    daily: { label: "Daily", icon: "☀️" },
    weekly: { label: "Weekly", icon: "📅" },
    monthly: { label: "Monthly", icon: "🗓️" },
  };

export default function CleaningPage() {
  const [tasks, setTasks] = useLocalStorage<CleaningTask[]>(
    "daydream:cleaning",
    []
  );
  const [activeTab, setActiveTab] = useState<CleaningFrequency | "reset">(
    "daily"
  );
  const today = getTodayString();

  const initDefaults = () => {
    setTasks(
      DEFAULT_CLEANING_TASKS.map((t) => ({
        id: generateId(),
        title: t.title,
        frequency: t.frequency,
        completed: false,
      }))
    );
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, completed: !t.completed, lastCompleted: today }
          : t
      )
    );
  };

  const resetDaily = () => {
    setTasks((prev) =>
      prev.map((t) =>
        t.frequency === "daily" ? { ...t, completed: false } : t
      )
    );
  };

  const filtered =
    activeTab === "reset"
      ? []
      : tasks.filter((t) => t.frequency === activeTab);

  const dailyDone = tasks.filter(
    (t) => t.frequency === "daily" && t.completed
  ).length;
  const dailyTotal = tasks.filter((t) => t.frequency === "daily").length;

  return (
    <PageShell>
      <div className="mb-6 animate-fade-in">
        <h1 className="font-heading text-2xl font-semibold text-espresso">
          Cleaning & Reset
        </h1>
        <p className="text-xs text-espresso/50 font-body mt-1">
          A tidy space, a calmer mind
        </p>
      </div>

      {/* Progress bar */}
      {dailyTotal > 0 && (
        <Card className="mb-5 animate-fade-in">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs text-espresso/50 font-body">Daily Progress</p>
            <p className="text-xs text-espresso/60 font-body">
              {dailyDone}/{dailyTotal}
            </p>
          </div>
          <div className="w-full h-2 bg-petal/30 rounded-full overflow-hidden">
            <div
              className="h-full bg-sage rounded-full transition-all duration-500"
              style={{
                width: `${dailyTotal > 0 ? (dailyDone / dailyTotal) * 100 : 0}%`,
              }}
            />
          </div>
          {dailyDone === dailyTotal && dailyTotal > 0 && (
            <p className="text-xs text-sage font-body mt-2 text-center">
              🌸 Your space is refreshed!
            </p>
          )}
        </Card>
      )}

      {/* Tabs */}
      <div className="flex gap-2 mb-5">
        {(["daily", "weekly", "monthly", "reset"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-1.5 rounded-card text-xs font-body transition-all ${
              activeTab === tab
                ? "bg-rose text-cloud"
                : "bg-cloud text-espresso/50 hover:bg-petal/30"
            }`}
          >
            {tab === "reset" ? "🌿 Reset" : FREQ_LABELS[tab].icon + " " + FREQ_LABELS[tab].label}
          </button>
        ))}
      </div>

      {tasks.length === 0 ? (
        <Card className="text-center py-8">
          <div className="text-3xl mb-3">🧹</div>
          <p className="text-sm text-espresso/50 font-body mb-4">
            Start with our gentle cleaning plan?
          </p>
          <Button onClick={initDefaults}>Load Default Tasks</Button>
        </Card>
      ) : activeTab === "reset" ? (
        /* Reset routines */
        <div className="space-y-4">
          {(
            Object.entries(RESET_ROUTINES) as [
              string,
              (typeof RESET_ROUTINES)[keyof typeof RESET_ROUTINES],
            ][]
          ).map(([key, routine]) => (
            <Card key={key}>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">{routine.icon}</span>
                <h3 className="font-heading text-base font-semibold text-espresso">
                  {routine.title}
                </h3>
              </div>
              <p className="text-xs text-espresso/50 font-body italic mb-3">
                {routine.message}
              </p>
              <div className="space-y-1.5">
                {routine.tasks.map((task, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="text-rose/40 text-xs">✧</span>
                    <span className="text-sm font-body text-espresso/70">
                      {task}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      ) : (
        /* Task list */
        <div className="space-y-2 mb-4">
          {filtered.map((task) => (
            <Card key={task.id} padded={false} className="px-4 py-3">
              <button
                onClick={() => toggleTask(task.id)}
                className="flex items-center gap-3 w-full text-left"
              >
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                    task.completed
                      ? "bg-sage border-sage"
                      : "border-rose/40"
                  }`}
                >
                  {task.completed && (
                    <svg
                      className="w-3 h-3 text-cloud"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </div>
                <span
                  className={`text-sm font-body ${
                    task.completed
                      ? "line-through text-espresso/40"
                      : "text-espresso"
                  }`}
                >
                  {task.title}
                </span>
              </button>
            </Card>
          ))}
        </div>
      )}

      {activeTab === "daily" && tasks.length > 0 && (
        <button
          onClick={resetDaily}
          className="text-xs text-rose/40 hover:text-rose font-body transition-colors mt-2"
        >
          Reset daily tasks
        </button>
      )}
    </PageShell>
  );
}
