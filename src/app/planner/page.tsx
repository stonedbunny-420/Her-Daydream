"use client";

import { useState, useMemo } from "react";
import PageShell from "@/components/layout/PageShell";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { User, Task, PlanningSpace, BrainDump } from "@/types";
import { getTodayString, generateId } from "@/lib/constants";
import {
  Plus,
  ChevronLeft,
  ChevronRight,
  Calendar,
  CheckCircle2,
  Circle,
  Trash2,
  Edit3,
} from "lucide-react";

type View = "daily" | "weekly" | "monthly";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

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

function getMonthDates(year: number, month: number): { date: string; isCurrentMonth: boolean; isToday: boolean }[] {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const today = getTodayString();
  
  // Get the Monday before or on the first day
  const startDate = new Date(firstDay);
  const dayOfWeek = startDate.getDay();
  startDate.setDate(startDate.getDate() - ((dayOfWeek + 6) % 7));
  
  const dates: { date: string; isCurrentMonth: boolean; isToday: boolean }[] = [];
  
  // Generate 6 weeks (42 days) to ensure we cover the full month
  for (let i = 0; i < 42; i++) {
    const d = new Date(startDate);
    d.setDate(startDate.getDate() + i);
    const dateStr = d.toISOString().split("T")[0];
    dates.push({
      date: dateStr,
      isCurrentMonth: d.getMonth() === month,
      isToday: dateStr === today,
    });
  }
  
  return dates;
}

function TaskItem({
  task,
  onToggle,
  onDelete,
  compact = false,
}: {
  task: Task;
  onToggle: () => void;
  onDelete: () => void;
  compact?: boolean;
}) {
  return (
    <div className={`flex items-center gap-2 group ${compact ? "" : "py-1"}`}>
      <button
        onClick={onToggle}
        className="flex-shrink-0"
      >
        {task.completed ? (
          <CheckCircle2 className="w-4 h-4 text-primary" />
        ) : (
          <Circle className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" />
        )}
      </button>
      <span
        className={`flex-1 ${compact ? "text-[10px]" : "text-sm"} font-body truncate ${
          task.completed ? "line-through text-muted-foreground" : "text-foreground"
        }`}
      >
        {task.title}
      </span>
      {!compact && (
        <button
          onClick={onDelete}
          className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-muted transition-all"
        >
          <Trash2 className="w-3 h-3 text-muted-foreground" />
        </button>
      )}
    </div>
  );
}

function MonthlyCalendar({
  tasks,
  selectedDate,
  onSelectDate,
}: {
  tasks: Task[];
  selectedDate: Date;
  onSelectDate: (date: string) => void;
}) {
  const [viewMonth, setViewMonth] = useState(selectedDate.getMonth());
  const [viewYear, setViewYear] = useState(selectedDate.getFullYear());
  
  const monthDates = useMemo(
    () => getMonthDates(viewYear, viewMonth),
    [viewYear, viewMonth]
  );
  
  const tasksByDate = useMemo(() => {
    const map: Record<string, { total: number; completed: number }> = {};
    tasks.forEach((t) => {
      if (!map[t.date]) {
        map[t.date] = { total: 0, completed: 0 };
      }
      map[t.date].total++;
      if (t.completed) map[t.date].completed++;
    });
    return map;
  }, [tasks]);
  
  const goToPrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear(viewYear - 1);
    } else {
      setViewMonth(viewMonth - 1);
    }
  };
  
  const goToNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear(viewYear + 1);
    } else {
      setViewMonth(viewMonth + 1);
    }
  };
  
  return (
    <div className="animate-fade-in">
      {/* Month navigation */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={goToPrevMonth}
          className="p-2 rounded-lg hover:bg-muted transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-muted-foreground" />
        </button>
        <h2 className="font-heading text-lg font-semibold text-foreground">
          {MONTH_NAMES[viewMonth]} {viewYear}
        </h2>
        <button
          onClick={goToNextMonth}
          className="p-2 rounded-lg hover:bg-muted transition-colors"
        >
          <ChevronRight className="w-5 h-5 text-muted-foreground" />
        </button>
      </div>
      
      {/* Day headers */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {DAYS.map((day) => (
          <div key={day} className="text-center text-[10px] font-medium text-muted-foreground py-1">
            {day}
          </div>
        ))}
      </div>
      
      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {monthDates.map(({ date, isCurrentMonth, isToday }) => {
          const dayNum = new Date(date + "T12:00:00").getDate();
          const taskData = tasksByDate[date];
          const isSelected = date === selectedDate.toISOString().split("T")[0];
          
          return (
            <button
              key={date}
              onClick={() => onSelectDate(date)}
              className={`relative aspect-square rounded-lg p-1 text-center transition-all ${
                isSelected
                  ? "bg-primary text-primary-foreground ring-2 ring-primary ring-offset-2"
                  : isToday
                  ? "bg-primary/20 text-primary font-bold"
                  : isCurrentMonth
                  ? "bg-card hover:bg-muted text-foreground"
                  : "bg-transparent text-muted-foreground/40"
              }`}
            >
              <span className="text-xs">{dayNum}</span>
              
              {/* Task indicators */}
              {taskData && taskData.total > 0 && (
                <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex gap-0.5">
                  {taskData.total <= 3 ? (
                    Array.from({ length: taskData.total }).map((_, i) => (
                      <div
                        key={i}
                        className={`w-1 h-1 rounded-full ${
                          i < taskData.completed
                            ? isSelected
                              ? "bg-primary-foreground"
                              : "bg-primary"
                            : isSelected
                            ? "bg-primary-foreground/50"
                            : "bg-muted-foreground/30"
                        }`}
                      />
                    ))
                  ) : (
                    <span
                      className={`text-[8px] ${
                        isSelected ? "text-primary-foreground" : "text-primary"
                      }`}
                    >
                      {taskData.completed}/{taskData.total}
                    </span>
                  )}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function PlannerPage() {
  const [user] = useLocalStorage<User | null>("daydream:user", null);
  const [tasks, setTasks] = useLocalStorage<Task[]>("daydream:tasks", []);
  const [brainDump, setBrainDump] = useLocalStorage<BrainDump | null>("daydream:braindump", null);
  const [view, setView] = useState<View>("daily");
  const [activeSpace, setActiveSpace] = useState<string>("all");
  const [newTask, setNewTask] = useState("");
  const [selectedDate, setSelectedDate] = useState(new Date());
  
  const today = getTodayString();
  const selectedDateStr = selectedDate.toISOString().split("T")[0];
  const weekDates = getWeekDates();

  const spaces = user?.spaces || [];

  const filteredTasks = useMemo(() => {
    return activeSpace === "all"
      ? tasks
      : tasks.filter((t) => t.spaceId === activeSpace);
  }, [tasks, activeSpace]);

  const selectedDateTasks = useMemo(() => {
    return filteredTasks.filter((t) => t.date === selectedDateStr);
  }, [filteredTasks, selectedDateStr]);

  const todayTasks = filteredTasks.filter((t) => t.date === today);

  const addTask = (date: string = today) => {
    if (!newTask.trim()) return;
    const task: Task = {
      id: generateId(),
      title: newTask.trim(),
      spaceId: activeSpace === "all" ? (spaces[0]?.id || "personal") : activeSpace,
      date,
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

  const handleSelectDate = (date: string) => {
    setSelectedDate(new Date(date + "T12:00:00"));
  };

  return (
    <PageShell>
      <div className="mb-6 animate-fade-in">
        <h1 className="font-heading text-2xl font-semibold text-foreground">
          Planner
        </h1>
        <p className="text-xs text-muted-foreground font-body mt-1">
          Organize with intention
        </p>
      </div>

      {/* View toggle */}
      <div className="flex gap-2 mb-4 animate-fade-in">
        {(["daily", "weekly", "monthly"] as View[]).map((v) => (
          <button
            key={v}
            onClick={() => setView(v)}
            className={`px-4 py-1.5 rounded-lg text-sm font-body transition-all capitalize ${
              view === v
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            {v}
          </button>
        ))}
      </div>

      {/* Space filter */}
      <div className="flex gap-2 mb-5 overflow-x-auto pb-1 -mx-4 px-4 animate-fade-in">
        <button
          onClick={() => setActiveSpace("all")}
          className={`px-3 py-1 rounded-full text-xs font-body whitespace-nowrap transition-all ${
            activeSpace === "all"
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground"
          }`}
        >
          All Spaces
        </button>
        {spaces.map((space: PlanningSpace) => (
          <button
            key={space.id}
            onClick={() => setActiveSpace(space.id)}
            className={`px-3 py-1 rounded-full text-xs font-body whitespace-nowrap transition-all ${
              activeSpace === space.id
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground"
            }`}
          >
            {space.icon} {space.name}
          </button>
        ))}
      </div>

      {view === "daily" && (
        /* Daily View */
        <div className="animate-fade-in">
          <Card className="mb-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary" />
                <p className="text-xs text-muted-foreground font-body">
                  Today&apos;s Plan
                </p>
              </div>
              <span className="text-xs text-muted-foreground font-body">
                {todayTasks.filter(t => t.completed).length}/{todayTasks.length}
              </span>
            </div>

            <div className="space-y-2 mb-3">
              {todayTasks.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No tasks for today yet
                </p>
              ) : (
                todayTasks.map((task) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={() => toggleTask(task.id)}
                    onDelete={() => deleteTask(task.id)}
                  />
                ))
              )}
            </div>

            {todayTasks.length < 5 ? (
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Add a task..."
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addTask()}
                  className="flex-1 bg-transparent border-none text-sm font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none"
                />
                <button
                  onClick={() => addTask()}
                  className="p-1 rounded-lg hover:bg-muted transition-colors"
                >
                  <Plus className="w-4 h-4 text-primary" />
                </button>
              </div>
            ) : (
              <p className="text-xs text-muted-foreground italic font-body text-center">
                That feels like enough for today, love.
              </p>
            )}
          </Card>
        </div>
      )}

      {view === "weekly" && (
        /* Weekly View */
        <div className="grid grid-cols-7 gap-1.5 animate-fade-in">
          {weekDates.map(({ day, date, isToday }) => {
            const dayTasks = filteredTasks.filter((t) => t.date === date);
            return (
              <div
                key={date}
                className={`rounded-lg p-2 text-center ${
                  isToday ? "bg-primary/20 ring-1 ring-primary/30" : "bg-card"
                }`}
              >
                <p className="text-[10px] font-body text-muted-foreground mb-1">
                  {day}
                </p>
                <p
                  className={`text-xs font-body mb-2 ${
                    isToday ? "font-bold text-foreground" : "text-muted-foreground"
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
                          ? "text-muted-foreground/50 line-through"
                          : "text-foreground/70"
                      }`}
                    >
                      {t.title}
                    </div>
                  ))}
                  {dayTasks.length > 3 && (
                    <p className="text-[8px] text-muted-foreground">
                      +{dayTasks.length - 3}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {view === "monthly" && (
        /* Monthly View */
        <div className="space-y-4">
          <Card>
            <MonthlyCalendar
              tasks={filteredTasks}
              selectedDate={selectedDate}
              onSelectDate={handleSelectDate}
            />
          </Card>
          
          {/* Selected date tasks */}
          <Card>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary" />
                <p className="text-sm font-medium text-foreground">
                  {selectedDate.toLocaleDateString("en-US", {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                  })}
                </p>
              </div>
              <span className="text-xs text-muted-foreground">
                {selectedDateTasks.filter(t => t.completed).length}/{selectedDateTasks.length}
              </span>
            </div>
            
            <div className="space-y-2 mb-3">
              {selectedDateTasks.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No tasks for this day
                </p>
              ) : (
                selectedDateTasks.map((task) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={() => toggleTask(task.id)}
                    onDelete={() => deleteTask(task.id)}
                  />
                ))
              )}
            </div>
            
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Add a task..."
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addTask(selectedDateStr)}
                className="flex-1 bg-transparent border-none text-sm font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none"
              />
              <button
                onClick={() => addTask(selectedDateStr)}
                className="p-1 rounded-lg hover:bg-muted transition-colors"
              >
                <Plus className="w-4 h-4 text-primary" />
              </button>
            </div>
          </Card>
        </div>
      )}

      {/* Brain dump */}
      <Card className="mt-4 animate-fade-in">
        <p className="text-xs text-muted-foreground font-body mb-2">Brain Dump</p>
        <textarea
          placeholder="Free space for your thoughts... no structure needed."
          value={brainDump?.text || ""}
          onChange={(e) => setBrainDump({ date: today, text: e.target.value })}
          className="w-full bg-transparent border-none text-sm font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none resize-none min-h-[80px]"
        />
      </Card>
    </PageShell>
  );
}
