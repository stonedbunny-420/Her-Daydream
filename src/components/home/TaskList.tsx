"use client";

import { useState } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Task } from "@/types";
import { getTodayString, generateId } from "@/lib/constants";
import Card from "@/components/ui/Card";

export default function TaskList() {
  const today = getTodayString();
  const [tasks, setTasks] = useLocalStorage<Task[]>("daydream:tasks", []);
  const [newTask, setNewTask] = useState("");

  const todayTasks = tasks.filter((t) => t.date === today);

  const addTask = () => {
    if (!newTask.trim()) return;
    if (todayTasks.length >= 5) return;
    const task: Task = {
      id: generateId(),
      title: newTask.trim(),
      spaceId: "personal",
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

  return (
    <Card className="mb-4 animate-fade-in" style={{ animationDelay: "0.3s" }}>
      <p className="text-xs text-espresso/50 font-body mb-3">
        Today&apos;s Tasks
      </p>

      {todayTasks.length === 0 && !newTask && (
        <p className="text-sm text-espresso/40 italic font-body">
          Nothing here yet. What would feel good to accomplish?
        </p>
      )}

      <div className="space-y-2 mb-3">
        {todayTasks.map((task) => (
          <button
            key={task.id}
            onClick={() => toggleTask(task.id)}
            className="flex items-center gap-3 w-full text-left group"
          >
            <div
              className={`
                w-5 h-5 rounded-full border-2 flex items-center justify-center
                transition-all duration-300
                ${
                  task.completed
                    ? "bg-sage border-sage"
                    : "border-rose/40 group-hover:border-rose"
                }
              `}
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
        ))}
      </div>

      {todayTasks.length < 5 && (
        <input
          type="text"
          placeholder="+ Add a gentle task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
          className="w-full bg-transparent border-none text-sm font-body text-espresso placeholder:text-rose/30 focus:outline-none"
        />
      )}

      {todayTasks.length >= 5 && (
        <p className="text-xs text-rose/60 italic font-body mt-2">
          That feels like enough for today, love.
        </p>
      )}
    </Card>
  );
}
