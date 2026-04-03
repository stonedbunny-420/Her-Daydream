"use client";

import { useState } from "react";
import PageShell from "@/components/layout/PageShell";
import Card from "@/components/ui/Card";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { User, Task, PlanningSpace } from "@/types";
import { getTodayString, generateId } from "@/lib/constants";

type View = "daily" | "weekly";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function getWeekDates(): { day: string; date: string; isToday: boolean }[] {
  const today = new Date();
  const dayOfWeek = today.getDay();
  const monday = new Date(today);
  monday.setDate(today.getDate() - ((dayOfWeek + 6) % 7));

  return DAYS.map((day, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    const dateStr = d.toISOString().split("T")[0];
    return { day, date: dateStr, isToday: dateStr === getTodayString() };
  });
}

export default function PlannerPage() {
  const [user] = useLocalStorage<User | null>("daydream:user", null);
  const [tasks, setTasks] = useLocalStorage<Task[]>("daydream:tasks", []);
  const [view, setView] = useState<View>("daily");
  const [activeSpace, setActiveSpace] = useState<string>("all");
  const [newTask, setNewTask] = useState("");
  const today = getTodayString();
  const weekDates = getWeekDates();

  const spaces = user?.spaces || [];

  const filteredTasks =
    activeSpace === "all"
      ? tasks
      : tasks.filter((t) => t.spaceId === activeSpace);

  const todayTasks = filteredTasks.filter((t) => t.date === today);

  const addTask = () => {
    if (!newTask.trim()) return;
    const task: Task = {
      id: generateId(),
      title: newTask.trim(),
      spaceId: activeSpace === "all" ? (spaces[0]?.id || "personal") : activeSpace,
      date: today,
      completed: false,
      energy: "medium",
      priority: "would-love-to",
      recurring: false,
    };
    setTasks((prev) => [...prev, task]);
    setNewTask("");
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <PageShell>
      <div className="mb-6 animate-fade-in">
        <h1 className="font-heading text-2xl font-semibold text-espresso">
          Planner
        </h1>
        <p className="text-xs text-espresso/50 font-body mt-1">
          Organize with intention
        </p>
      </div>

      {/* View toggle */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setView("daily")}
          className={`px-4 py-1.5 rounded-card text-sm font-body transition-all ${
            view === "daily"
              ? "bg-rose text-cloud"
              : "bg-cloud text-espresso/60 hover:bg-petal/30"
          }`}
        >
          Daily
        </button>
        <button
          onClick={() => setView("weekly")}
          className={`px-4 py-1.5 rounded-card text-sm font-body transition-all ${
            view === "weekly"
              ? "bg-rose text-cloud"
              : "bg-cloud text-espresso/60 hover:bg-petal/30"
          }`}
        >
          Weekly
        </button>
      </div>

      {/* Space filter */}
      <div className="flex gap-2 mb-5 overflow-x-auto pb-1 scrollbar-hide">
        <button
          onClick={() => setActiveSpace("all")}
          className={`px-3 py-1 rounded-card text-xs font-body whitespace-nowrap transition-all ${
            activeSpace === "all"
              ? "bg-petal text-espresso"
              : "bg-cloud text-espresso/50"
          }`}
        >
          All Spaces
        </button>
        {spaces.map((space: PlanningSpace) => (
          <button
            key={space.id}
            onClick={() => setActiveSpace(space.id)}
            className={`px-3 py-1 rounded-card text-xs font-body whitespace-nowrap transition-all ${
              activeSpace === space.id
                ? "bg-petal text-espresso"
                : "bg-cloud text-espresso/50"
            }`}
          >
            {space.icon} {space.name}
          </button>
        ))}
      </div>

      {view === "daily" ? (
        /* Daily View */
        <div>
          <Card className="mb-4">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs text-espresso/50 font-body">
                Today&apos;s Plan
              </p>
              <span className="text-xs text-rose/60 font-body">
                {todayTasks.length}/5
              </span>
            </div>

            <div className="space-y-2 mb-3">
              {todayTasks.map((task) => (
                <div key={task.id} className="flex items-center gap-3 group">
                  <button
                    onClick={() => toggleTask(task.id)}
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                      task.completed
                        ? "bg-sage border-sage"
                        : "border-rose/40 hover:border-rose"
                    }`}
                  >
                    {task.completed && (
                      <svg className="w-3 h-3 text-cloud" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </button>
                  <span
                    className={`text-sm font-body flex-1 ${
                      task.completed ? "line-through text-espresso/40" : "text-espresso"
                    }`}
                  >
                    {task.title}
                  </span>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="opacity-0 group-hover:opacity-100 text-rose/40 hover:text-rose text-xs transition-opacity"
                  >
                    remove
                  </button>
                </div>
              ))}
            </div>

            {todayTasks.length < 5 ? (
              <input
                type="text"
                placeholder="+ Add a task..."
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addTask()}
                className="w-full bg-transparent border-none text-sm font-body text-espresso placeholder:text-rose/30 focus:outline-none"
              />
            ) : (
              <p className="text-xs text-rose/60 italic font-body">
                That feels like enough for today, love.
              </p>
            )}
          </Card>
        </div>
      ) : (
        /* Weekly View */
        <div className="grid grid-cols-7 gap-1.5">
          {weekDates.map(({ day, date, isToday }) => {
            const dayTasks = filteredTasks.filter((t) => t.date === date);
            return (
              <div
                key={date}
                className={`rounded-card p-2 text-center ${
                  isToday ? "bg-petal/50 ring-1 ring-rose/30" : "bg-cloud"
                }`}
              >
                <p className="text-[10px] font-body text-espresso/50 mb-1">
                  {day}
                </p>
                <p
                  className={`text-xs font-body mb-2 ${
                    isToday ? "font-bold text-espresso" : "text-espresso/60"
                  }`}
                >
                  {new Date(date + "T12:00:00").getDate()}
                </p>
                <div className="space-y-0.5">
                  {dayTasks.slice(0, 3).map((t) => (
                    <div
                      key={t.id}
                      className={`text-[8px] font-body truncate px-1 py-0.5 rounded ${
                        t.completed
                          ? "text-espresso/30 line-through"
                          : "text-espresso/70"
                      }`}
                    >
                      {t.title}
                    </div>
                  ))}
                  {dayTasks.length > 3 && (
                    <p className="text-[8px] text-rose/50">
                      +{dayTasks.length - 3}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Brain dump */}
      <Card className="mt-4">
        <p className="text-xs text-espresso/50 font-body mb-2">Brain Dump</p>
        <textarea
          placeholder="Free space for your thoughts... no structure needed."
          className="w-full bg-transparent border-none text-sm font-body text-espresso placeholder:text-rose/30 focus:outline-none resize-none min-h-[80px]"
        />
      </Card>
    </PageShell>
  );
}
