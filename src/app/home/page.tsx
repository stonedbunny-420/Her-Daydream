"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import PageShell from "@/components/layout/PageShell";
import Greeting from "@/components/home/Greeting";
import IntentionCard from "@/components/home/IntentionCard";
import MoodCheckIn from "@/components/home/MoodCheckIn";
import TaskList from "@/components/home/TaskList";
import HabitRings from "@/components/home/HabitRings";
import JournalPrompt from "@/components/home/JournalPrompt";
import Card from "@/components/ui/Card";
import { useLocalStorage, useHydrated } from "@/hooks/useLocalStorage";
import { User, Ritual, Task, JournalEntry, ResetMode, RESET_MODES } from "@/types";
import { getTodayString, RESET_ROUTINES } from "@/lib/constants";

function ResetModeSelector({
  current,
  onChange,
}: {
  current: ResetMode;
  onChange: (mode: ResetMode) => void;
}) {
  return (
    <Card className="mb-4 animate-fade-in" style={{ animationDelay: "0.05s" }}>
      <p className="text-xs text-espresso/50 font-body mb-2">
        How&apos;s your energy today?
      </p>
      <div className="flex gap-1.5">
        {RESET_MODES.map((rm) => (
          <button
            key={rm.mode}
            onClick={() => onChange(rm.mode)}
            className={`flex-1 flex flex-col items-center gap-0.5 py-2 rounded-card transition-all text-center ${
              current === rm.mode
                ? "bg-petal/50 ring-1 ring-rose/30"
                : "bg-cloud hover:bg-petal/20"
            }`}
          >
            <span className="text-base">{rm.icon}</span>
            <span className="text-[9px] text-espresso/50 font-body leading-tight">
              {rm.label}
            </span>
          </button>
        ))}
      </div>
    </Card>
  );
}

function ResetDayView({ mode }: { mode: "overwhelmed" | "low-energy" | "reset" }) {
  const routine = RESET_ROUTINES[mode];
  return (
    <Card className="mb-4 bg-gradient-to-b from-lavender/15 to-cloud animate-fade-in">
      <div className="text-center mb-4">
        <span className="text-3xl">{routine.icon}</span>
        <h2 className="font-heading text-lg font-semibold text-espresso mt-2">
          {routine.title}
        </h2>
        <p className="text-sm text-espresso/50 font-body italic mt-1">
          {routine.message}
        </p>
      </div>
      <div className="space-y-2">
        {routine.tasks.map((task, i) => (
          <div
            key={i}
            className="flex items-center gap-2 bg-cloud/60 rounded-card px-3 py-2"
          >
            <span className="text-rose/40 text-xs">✧</span>
            <span className="text-sm font-body text-espresso">{task}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

function BrainDumpCard() {
  const today = getTodayString();
  const [dump, setDump] = useLocalStorage<string>(
    `daydream:braindump:${today}`,
    ""
  );

  return (
    <Card className="mb-4 animate-fade-in" style={{ animationDelay: "0.35s" }}>
      <p className="text-xs text-espresso/50 font-body mb-2">Brain Dump</p>
      <textarea
        placeholder="Get it all out of your head..."
        value={dump}
        onChange={(e) => setDump(e.target.value)}
        className="w-full bg-cream border-none rounded-card px-3 py-2 font-body text-sm text-espresso placeholder:text-rose/30 placeholder:italic focus:ring-2 focus:ring-rose/30 resize-none min-h-[60px]"
      />
    </Card>
  );
}

function GardenPreview() {
  const [rituals] = useLocalStorage<Ritual[]>("daydream:rituals", []);
  const [tasks] = useLocalStorage<Task[]>("daydream:tasks", []);
  const [journal] = useLocalStorage<Record<string, JournalEntry>>(
    "daydream:journal",
    {}
  );
  const today = getTodayString();

  const todayPoints =
    rituals.filter((r) => r.completedDates.includes(today)).length +
    tasks.filter((t) => t.date === today && t.completed).length +
    (journal[today] ? 2 : 0);

  const totalPoints =
    rituals.reduce((s, r) => s + r.completedDates.length, 0) +
    tasks.filter((t) => t.completed).length +
    Object.keys(journal).length * 2;

  return (
    <Link href="/garden">
      <Card
        className="mb-4 hover:shadow-lifted transition-shadow animate-fade-in"
        style={{ animationDelay: "0.45s" }}
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-espresso/50 font-body">Bloom Garden</p>
            <p className="text-sm font-body text-espresso">
              <span className="font-medium">{totalPoints}</span> total points
            </p>
            <p className="text-xs text-sage font-body">
              +{todayPoints} today
            </p>
          </div>
          <div className="text-3xl">
            {totalPoints >= 500 ? "🌻" : totalPoints >= 100 ? "🌹" : totalPoints >= 25 ? "🌷" : "🌱"}
          </div>
        </div>
      </Card>
    </Link>
  );
}

export default function HomePage() {
  const [user, setUser] = useLocalStorage<User | null>("daydream:user", null);
  const hydrated = useHydrated();
  const router = useRouter();

  useEffect(() => {
    if (hydrated && !user?.onboarded) {
      router.replace("/onboarding");
    }
  }, [hydrated, user, router]);

  if (!hydrated || !user?.onboarded) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="text-2xl animate-pulse">🌸</div>
      </div>
    );
  }

  const resetMode = user.resetMode || "normal";
  const isResetDay = resetMode !== "normal";

  const handleModeChange = (mode: ResetMode) => {
    setUser({ ...user, resetMode: mode });
  };

  return (
    <PageShell>
      <Greeting name={user.name} />

      <ResetModeSelector current={resetMode} onChange={handleModeChange} />

      {isResetDay ? (
        /* Simplified view for reset days */
        <>
          <ResetDayView mode={resetMode as "overwhelmed" | "low-energy" | "reset"} />
          <MoodCheckIn />
          <IntentionCard />
          {resetMode === "reset" && <BrainDumpCard />}
          <div className="text-center py-4">
            <p className="text-xs text-espresso/30 font-body italic">
              It&apos;s okay to go slow. You&apos;re doing enough.
            </p>
          </div>
        </>
      ) : (
        /* Full normal view */
        <>
          <IntentionCard />
          <MoodCheckIn />
          <TaskList />
          <HabitRings />
          <BrainDumpCard />
          <JournalPrompt />
          <GardenPreview />
        </>
      )}
    </PageShell>
  );
}
