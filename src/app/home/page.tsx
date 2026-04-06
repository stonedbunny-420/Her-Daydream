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
import { User, Ritual, Task, JournalEntry, ResetMode, RESET_MODES, QuickNote, GardenState } from "@/types";
import { getTodayString, RESET_ROUTINES } from "@/lib/constants";
import {
  Flower2,
  Sparkles,
  Calendar,
  BookHeart,
  StickyNote,
  Timer,
  BarChart3,
  ChevronRight,
  Flame,
} from "lucide-react";

function ResetModeSelector({
  current,
  onChange,
}: {
  current: ResetMode;
  onChange: (mode: ResetMode) => void;
}) {
  return (
    <Card className="mb-4 animate-fade-in" style={{ animationDelay: "0.05s" }}>
      <p className="text-xs text-muted-foreground font-body mb-2">
        How&apos;s your energy today?
      </p>
      <div className="flex gap-1.5">
        {RESET_MODES.map((rm) => (
          <button
            key={rm.mode}
            onClick={() => onChange(rm.mode)}
            className={`flex-1 flex flex-col items-center gap-0.5 py-2 rounded-lg transition-all text-center ${
              current === rm.mode
                ? "bg-primary/20 ring-1 ring-primary/30"
                : "bg-muted hover:bg-muted/80"
            }`}
          >
            <span className="text-base">{rm.icon}</span>
            <span className="text-[9px] text-muted-foreground font-body leading-tight">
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
    <Card className="mb-4 bg-gradient-to-b from-muted to-card animate-fade-in">
      <div className="text-center mb-4">
        <span className="text-3xl">{routine.icon}</span>
        <h2 className="font-heading text-lg font-semibold text-foreground mt-2">
          {routine.title}
        </h2>
        <p className="text-sm text-muted-foreground font-body italic mt-1">
          {routine.message}
        </p>
      </div>
      <div className="space-y-2">
        {routine.tasks.map((task, i) => (
          <div
            key={i}
            className="flex items-center gap-2 bg-background/60 rounded-lg px-3 py-2"
          >
            <Sparkles className="w-3 h-3 text-primary" />
            <span className="text-sm font-body text-foreground">{task}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

function QuickLinks() {
  const links = [
    { href: "/rituals", icon: Sparkles, label: "Rituals", color: "bg-primary/20 text-primary" },
    { href: "/garden", icon: Flower2, label: "Garden", color: "bg-emerald-100 text-emerald-600" },
    { href: "/planner", icon: Calendar, label: "Planner", color: "bg-purple-100 text-purple-600" },
    { href: "/journal", icon: BookHeart, label: "Journal", color: "bg-pink-100 text-pink-600" },
    { href: "/notes", icon: StickyNote, label: "Notes", color: "bg-amber-100 text-amber-600" },
    { href: "/pomodoro", icon: Timer, label: "Focus", color: "bg-blue-100 text-blue-600" },
  ];
  
  return (
    <div className="grid grid-cols-6 gap-2 mb-4 animate-fade-in" style={{ animationDelay: "0.1s" }}>
      {links.map((link) => {
        const Icon = link.icon;
        return (
          <Link
            key={link.href}
            href={link.href}
            className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-muted transition-colors"
          >
            <div className={`w-10 h-10 rounded-xl ${link.color} flex items-center justify-center`}>
              <Icon className="w-5 h-5" />
            </div>
            <span className="text-[9px] text-muted-foreground font-body">{link.label}</span>
          </Link>
        );
      })}
    </div>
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
      <p className="text-xs text-muted-foreground font-body mb-2">Brain Dump</p>
      <textarea
        placeholder="Get it all out of your head..."
        value={dump}
        onChange={(e) => setDump(e.target.value)}
        className="w-full bg-muted border-none rounded-lg px-3 py-2 font-body text-sm text-foreground placeholder:text-muted-foreground/50 placeholder:italic focus:ring-2 focus:ring-primary/30 resize-none min-h-[60px]"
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
  const [gardenState] = useLocalStorage<GardenState>("daydream:garden", {
    flowers: [],
    lastUpdated: getTodayString(),
    totalBlooms: 0,
    currentStreak: 0,
  });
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
        className="mb-4 hover:shadow-lg transition-shadow animate-fade-in group"
        style={{ animationDelay: "0.45s" }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-100 to-pink-100 flex items-center justify-center">
              <Flower2 className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Bloom Garden</p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>{totalPoints} points</span>
                <span className="text-primary">+{todayPoints} today</span>
              </div>
              {gardenState.currentStreak > 0 && (
                <div className="flex items-center gap-1 text-xs text-amber-500 mt-0.5">
                  <Flame className="w-3 h-3" />
                  <span>{gardenState.currentStreak} day streak</span>
                </div>
              )}
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
        </div>
      </Card>
    </Link>
  );
}

function NotesPreview() {
  const [notes] = useLocalStorage<QuickNote[]>("daydream:notes", []);
  const recentNotes = notes.slice(0, 3);
  
  if (recentNotes.length === 0) return null;
  
  return (
    <Link href="/notes">
      <Card
        className="mb-4 hover:shadow-lg transition-shadow animate-fade-in group"
        style={{ animationDelay: "0.5s" }}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <StickyNote className="w-4 h-4 text-primary" />
            <p className="text-xs text-muted-foreground font-body">Recent Notes</p>
          </div>
          <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
        </div>
        <div className="space-y-2">
          {recentNotes.map((note) => (
            <div key={note.id} className="text-sm text-foreground truncate">
              <span className="font-medium">{note.title || "Untitled"}</span>
              {note.content && (
                <span className="text-muted-foreground"> - {note.content.slice(0, 50)}</span>
              )}
            </div>
          ))}
        </div>
      </Card>
    </Link>
  );
}

function InsightsPreview() {
  const [rituals] = useLocalStorage<Ritual[]>("daydream:rituals", []);
  const today = getTodayString();
  
  const todayCompleted = rituals.filter((r) => r.completedDates.includes(today)).length;
  const totalRituals = rituals.length;
  const percentage = totalRituals > 0 ? Math.round((todayCompleted / totalRituals) * 100) : 0;
  
  if (totalRituals === 0) return null;
  
  return (
    <Link href="/insights">
      <Card
        className="mb-4 hover:shadow-lg transition-shadow animate-fade-in group"
        style={{ animationDelay: "0.55s" }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <circle
                  cx="18"
                  cy="18"
                  r="15"
                  fill="none"
                  strokeWidth="3"
                  className="stroke-muted"
                />
                <circle
                  cx="18"
                  cy="18"
                  r="15"
                  fill="none"
                  strokeWidth="3"
                  strokeLinecap="round"
                  className="stroke-primary transition-all duration-500"
                  style={{
                    strokeDasharray: `${percentage * 0.94} 100`,
                  }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xs font-bold text-foreground">{percentage}%</span>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Today&apos;s Progress</p>
              <p className="text-xs text-muted-foreground">
                {todayCompleted} of {totalRituals} rituals complete
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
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
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center animate-pulse">
          <Flower2 className="w-6 h-6 text-primary" />
        </div>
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
            <p className="text-xs text-muted-foreground font-body italic">
              It&apos;s okay to go slow. You&apos;re doing enough.
            </p>
          </div>
        </>
      ) : (
        /* Full normal view */
        <>
          <QuickLinks />
          <IntentionCard />
          <MoodCheckIn />
          <InsightsPreview />
          <TaskList />
          <HabitRings />
          <BrainDumpCard />
          <JournalPrompt />
          <GardenPreview />
          <NotesPreview />
        </>
      )}
    </PageShell>
  );
}
