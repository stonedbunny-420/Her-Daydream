"use client";

import { useMemo } from "react";
import PageShell from "@/components/layout/PageShell";
import Card from "@/components/ui/Card";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Ritual, Task, JournalEntry, TimeOfDay, InsightStats } from "@/types";
import { getTodayString } from "@/lib/constants";
import { calculateStreak } from "@/lib/garden-utils";
import {
  TrendingUp,
  Flame,
  Calendar,
  Trophy,
  Target,
  Sunrise,
  Sunset,
  Moon,
  Star,
  Lightbulb,
  BarChart3,
  CheckCircle2,
  Clock,
  Heart,
} from "lucide-react";

interface InsightMessage {
  id: string;
  icon: typeof TrendingUp;
  message: string;
  type: "positive" | "neutral" | "encouragement";
  color: string;
}

function generateInsights(
  rituals: Ritual[],
  tasks: Task[],
  journal: Record<string, JournalEntry>,
  stats: InsightStats
): InsightMessage[] {
  const insights: InsightMessage[] = [];
  
  // Streak insights
  if (stats.currentStreak >= 30) {
    insights.push({
      id: "streak-30",
      icon: Trophy,
      message: `Incredible! You have a ${stats.currentStreak}-day streak. You are unstoppable!`,
      type: "positive",
      color: "text-amber-500",
    });
  } else if (stats.currentStreak >= 7) {
    insights.push({
      id: "streak-7",
      icon: Flame,
      message: `One week strong! Your ${stats.currentStreak}-day streak is blooming beautifully.`,
      type: "positive",
      color: "text-orange-500",
    });
  } else if (stats.currentStreak >= 3) {
    insights.push({
      id: "streak-3",
      icon: Star,
      message: `You are building momentum with a ${stats.currentStreak}-day streak. Keep it going!`,
      type: "positive",
      color: "text-primary",
    });
  }
  
  // Consistency insights
  if (stats.consistency >= 90) {
    insights.push({
      id: "consistency-90",
      icon: Target,
      message: `Your consistency is ${Math.round(stats.consistency)}%! You are a habit master.`,
      type: "positive",
      color: "text-emerald-500",
    });
  } else if (stats.consistency >= 70) {
    insights.push({
      id: "consistency-70",
      icon: TrendingUp,
      message: `${Math.round(stats.consistency)}% consistency this week. You are doing great!`,
      type: "positive",
      color: "text-primary",
    });
  } else if (stats.consistency < 50 && rituals.length > 0) {
    insights.push({
      id: "consistency-low",
      icon: Heart,
      message: "Every small step counts. Be gentle with yourself and try again tomorrow.",
      type: "encouragement",
      color: "text-pink-500",
    });
  }
  
  // Time of day insights
  if (stats.bestTimeOfDay === "morning") {
    insights.push({
      id: "time-morning",
      icon: Sunrise,
      message: "You are a morning person! Most of your rituals are completed before noon.",
      type: "neutral",
      color: "text-amber-400",
    });
  } else if (stats.bestTimeOfDay === "evening") {
    insights.push({
      id: "time-evening",
      icon: Moon,
      message: "Evening rituals suit you best. Keep winding down mindfully!",
      type: "neutral",
      color: "text-indigo-400",
    });
  } else if (stats.bestTimeOfDay === "afternoon") {
    insights.push({
      id: "time-afternoon",
      icon: Sunset,
      message: "Afternoon is your power time! You get the most done between noon and evening.",
      type: "neutral",
      color: "text-orange-400",
    });
  }
  
  // Best day insight
  if (stats.bestDay) {
    const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    insights.push({
      id: "best-day",
      icon: Calendar,
      message: `${dayNames[parseInt(stats.bestDay)]} is your most productive day of the week.`,
      type: "neutral",
      color: "text-primary",
    });
  }
  
  // Milestone insights
  if (stats.totalCompletions >= 100) {
    insights.push({
      id: "milestone-100",
      icon: Trophy,
      message: `You have completed ${stats.totalCompletions} ritual check-ins. What an achievement!`,
      type: "positive",
      color: "text-amber-500",
    });
  } else if (stats.totalCompletions >= 50) {
    insights.push({
      id: "milestone-50",
      icon: Star,
      message: `${stats.totalCompletions} completions and counting. You are building something beautiful.`,
      type: "positive",
      color: "text-primary",
    });
  }
  
  // Journal insights
  const journalCount = Object.keys(journal).length;
  if (journalCount >= 30) {
    insights.push({
      id: "journal-30",
      icon: Lightbulb,
      message: `You have ${journalCount} journal entries. Your self-reflection is inspiring!`,
      type: "positive",
      color: "text-purple-500",
    });
  }
  
  // Default encouragement if no insights
  if (insights.length === 0) {
    insights.push({
      id: "default",
      icon: Heart,
      message: "Every journey starts with a single step. Your garden is waiting to bloom.",
      type: "encouragement",
      color: "text-primary",
    });
  }
  
  return insights;
}

function StatCard({
  icon: Icon,
  label,
  value,
  subtext,
}: {
  icon: typeof TrendingUp;
  label: string;
  value: string | number;
  subtext?: string;
}) {
  return (
    <Card className="p-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        <div>
          <p className="text-2xl font-heading font-bold text-foreground">{value}</p>
          <p className="text-xs text-muted-foreground">{label}</p>
          {subtext && <p className="text-[10px] text-muted-foreground/60">{subtext}</p>}
        </div>
      </div>
    </Card>
  );
}

function WeeklyChart({ rituals }: { rituals: Ritual[] }) {
  const today = new Date();
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  
  // Calculate completions for each day of the current week
  const weekData = useMemo(() => {
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay());
    
    return days.map((day, i) => {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      const dateStr = date.toISOString().split("T")[0];
      
      const completions = rituals.reduce(
        (sum, r) => sum + (r.completedDates.includes(dateStr) ? 1 : 0),
        0
      );
      
      const maxCompletions = rituals.length || 1;
      const percentage = (completions / maxCompletions) * 100;
      
      return {
        day,
        completions,
        percentage,
        isToday: dateStr === getTodayString(),
        isFuture: date > today,
      };
    });
  }, [rituals, today]);
  
  const maxHeight = 60;
  
  return (
    <Card>
      <div className="flex items-center gap-2 mb-4">
        <BarChart3 className="w-4 h-4 text-primary" />
        <p className="text-xs text-muted-foreground font-body">This Week</p>
      </div>
      
      <div className="flex items-end justify-between gap-2 h-20">
        {weekData.map((data) => (
          <div key={data.day} className="flex-1 flex flex-col items-center">
            <div
              className={`w-full rounded-t-lg transition-all ${
                data.isToday
                  ? "bg-primary"
                  : data.isFuture
                  ? "bg-muted/30"
                  : data.percentage > 0
                  ? "bg-primary/60"
                  : "bg-muted/50"
              }`}
              style={{
                height: `${Math.max((data.percentage / 100) * maxHeight, 4)}px`,
              }}
            />
            <span
              className={`text-[10px] mt-1 ${
                data.isToday ? "text-primary font-medium" : "text-muted-foreground"
              }`}
            >
              {data.day}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}

function RitualLeaderboard({ rituals }: { rituals: Ritual[] }) {
  const sortedRituals = useMemo(() => {
    return [...rituals]
      .map((r) => ({
        ...r,
        streak: calculateStreak(r.completedDates),
        total: r.completedDates.length,
      }))
      .sort((a, b) => b.streak - a.streak)
      .slice(0, 5);
  }, [rituals]);
  
  if (sortedRituals.length === 0) {
    return null;
  }
  
  return (
    <Card>
      <div className="flex items-center gap-2 mb-4">
        <Trophy className="w-4 h-4 text-primary" />
        <p className="text-xs text-muted-foreground font-body">Top Rituals</p>
      </div>
      
      <div className="space-y-3">
        {sortedRituals.map((ritual, i) => (
          <div key={ritual.id} className="flex items-center gap-3">
            <div
              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                i === 0
                  ? "bg-amber-100 text-amber-600"
                  : i === 1
                  ? "bg-gray-100 text-gray-600"
                  : i === 2
                  ? "bg-orange-100 text-orange-600"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {i + 1}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground truncate">
                {ritual.icon} {ritual.name}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-foreground">{ritual.streak} days</p>
              <p className="text-[10px] text-muted-foreground">streak</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

export default function InsightsPage() {
  const [rituals] = useLocalStorage<Ritual[]>("daydream:rituals", []);
  const [tasks] = useLocalStorage<Task[]>("daydream:tasks", []);
  const [journal] = useLocalStorage<Record<string, JournalEntry>>("daydream:journal", {});
  
  const today = getTodayString();
  
  // Calculate stats
  const stats = useMemo((): InsightStats => {
    // Total completions
    const totalCompletions = rituals.reduce((sum, r) => sum + r.completedDates.length, 0);
    
    // Current and longest streak
    const streaks = rituals.map((r) => calculateStreak(r.completedDates));
    const currentStreak = Math.max(...streaks, 0);
    
    // Calculate longest streak across all rituals
    let longestStreak = currentStreak;
    rituals.forEach((r) => {
      if (r.completedDates.length > 0) {
        const sorted = [...r.completedDates].sort();
        let tempStreak = 1;
        let maxStreak = 1;
        for (let i = 1; i < sorted.length; i++) {
          const prev = new Date(sorted[i - 1]);
          const curr = new Date(sorted[i]);
          const diff = Math.floor((curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));
          if (diff === 1) {
            tempStreak++;
            maxStreak = Math.max(maxStreak, tempStreak);
          } else {
            tempStreak = 1;
          }
        }
        longestStreak = Math.max(longestStreak, maxStreak);
      }
    });
    
    // Average per week (last 4 weeks)
    const fourWeeksAgo = new Date();
    fourWeeksAgo.setDate(fourWeeksAgo.getDate() - 28);
    const recentCompletions = rituals.reduce((sum, r) => {
      return sum + r.completedDates.filter((d) => new Date(d) >= fourWeeksAgo).length;
    }, 0);
    const averagePerWeek = Math.round(recentCompletions / 4);
    
    // Best day of week
    const dayCount: Record<string, number> = {};
    rituals.forEach((r) => {
      r.completedDates.forEach((d) => {
        const day = new Date(d).getDay().toString();
        dayCount[day] = (dayCount[day] || 0) + 1;
      });
    });
    const bestDay = Object.entries(dayCount).sort((a, b) => b[1] - a[1])[0]?.[0] || "0";
    
    // Best time of day
    const timeCount: Record<TimeOfDay, number> = { morning: 0, afternoon: 0, evening: 0 };
    rituals.forEach((r) => {
      timeCount[r.timeOfDay] += r.completedDates.length;
    });
    const bestTimeOfDay = (Object.entries(timeCount).sort((a, b) => b[1] - a[1])[0]?.[0] || "morning") as TimeOfDay;
    
    // Consistency (% of possible completions in last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const possibleCompletions = rituals.length * 7;
    const actualCompletions = rituals.reduce((sum, r) => {
      return sum + r.completedDates.filter((d) => new Date(d) >= sevenDaysAgo).length;
    }, 0);
    const consistency = possibleCompletions > 0 ? (actualCompletions / possibleCompletions) * 100 : 0;
    
    return {
      totalCompletions,
      currentStreak,
      longestStreak,
      averagePerWeek,
      bestDay,
      bestTimeOfDay,
      consistency,
    };
  }, [rituals]);
  
  // Generate insights
  const insights = useMemo(
    () => generateInsights(rituals, tasks, journal, stats),
    [rituals, tasks, journal, stats]
  );
  
  // Today's progress
  const todayCompleted = rituals.filter((r) => r.completedDates.includes(today)).length;
  const todayTotal = rituals.length;
  const todayPercentage = todayTotal > 0 ? Math.round((todayCompleted / todayTotal) * 100) : 0;
  
  return (
    <PageShell>
      <div className="mb-6 animate-fade-in">
        <h1 className="font-heading text-2xl font-semibold text-foreground">
          Insights
        </h1>
        <p className="text-xs text-muted-foreground font-body mt-1">
          Understand your patterns and celebrate your progress
        </p>
      </div>
      
      {/* Today's progress */}
      <Card className="mb-4 animate-fade-in">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-primary" />
            <p className="text-xs text-muted-foreground font-body">Today&apos;s Progress</p>
          </div>
          <span className="text-sm font-medium text-foreground">{todayPercentage}%</span>
        </div>
        <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: `${todayPercentage}%` }}
          />
        </div>
        <p className="text-xs text-muted-foreground mt-2 text-center">
          {todayCompleted} of {todayTotal} rituals completed
        </p>
      </Card>
      
      {/* Insights messages */}
      <div className="space-y-3 mb-6 animate-fade-in">
        {insights.map((insight) => {
          const Icon = insight.icon;
          return (
            <Card
              key={insight.id}
              className={`flex items-start gap-3 ${
                insight.type === "positive"
                  ? "bg-primary/10 border-primary/20"
                  : insight.type === "encouragement"
                  ? "bg-pink-50 border-pink-200"
                  : ""
              }`}
            >
              <div className={`w-8 h-8 rounded-full bg-background flex items-center justify-center flex-shrink-0`}>
                <Icon className={`w-4 h-4 ${insight.color}`} />
              </div>
              <p className="text-sm text-foreground leading-relaxed pt-1">
                {insight.message}
              </p>
            </Card>
          );
        })}
      </div>
      
      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-3 mb-4 animate-fade-in">
        <StatCard
          icon={Flame}
          label="Current Streak"
          value={stats.currentStreak}
          subtext="days"
        />
        <StatCard
          icon={Trophy}
          label="Best Streak"
          value={stats.longestStreak}
          subtext="days"
        />
        <StatCard
          icon={CheckCircle2}
          label="Total Completions"
          value={stats.totalCompletions}
        />
        <StatCard
          icon={Clock}
          label="Weekly Average"
          value={stats.averagePerWeek}
          subtext="completions"
        />
      </div>
      
      {/* Weekly chart */}
      <div className="mb-4 animate-fade-in">
        <WeeklyChart rituals={rituals} />
      </div>
      
      {/* Ritual leaderboard */}
      <div className="mb-4 animate-fade-in">
        <RitualLeaderboard rituals={rituals} />
      </div>
      
      {/* Motivation */}
      <div className="text-center py-4">
        <p className="text-xs text-muted-foreground font-body italic">
          Progress, not perfection. You are doing amazing.
        </p>
      </div>
    </PageShell>
  );
}
