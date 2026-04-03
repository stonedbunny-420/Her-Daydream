"use client";

import { useState } from "react";
import PageShell from "@/components/layout/PageShell";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { ClassInfo, Assignment, AssignmentStatus } from "@/types";
import { generateId, getTodayString } from "@/lib/constants";

const CLASS_ICONS = ["📐", "🧪", "📝", "🎨", "💻", "🌍", "📊", "🎵", "📚", "🧮"];

const STATUS_COLORS: Record<AssignmentStatus, string> = {
  "not-started": "bg-petal/40 text-espresso/60",
  "in-progress": "bg-amber/30 text-espresso",
  completed: "bg-sage/30 text-espresso/50",
};

export default function ClassesPage() {
  const [classes, setClasses] = useLocalStorage<ClassInfo[]>(
    "daydream:classes",
    []
  );
  const [selectedClass, setSelectedClass] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [newClass, setNewClass] = useState({ name: "", icon: "📐" });
  const [newAssignment, setNewAssignment] = useState("");

  const today = getTodayString();

  const addClass = () => {
    if (!newClass.name.trim()) return;
    setClasses((prev) => [
      ...prev,
      {
        id: generateId(),
        name: newClass.name.trim(),
        icon: newClass.icon,
        color: "lavender",
        assignments: [],
        notes: "",
      },
    ]);
    setNewClass({ name: "", icon: "📐" });
    setShowAdd(false);
  };

  const updateClass = (id: string, updates: Partial<ClassInfo>) => {
    setClasses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
    );
  };

  const addAssignment = (classId: string) => {
    if (!newAssignment.trim()) return;
    setClasses((prev) =>
      prev.map((c) => {
        if (c.id !== classId) return c;
        return {
          ...c,
          assignments: [
            ...c.assignments,
            {
              id: generateId(),
              title: newAssignment.trim(),
              dueDate: "",
              status: "not-started" as AssignmentStatus,
            },
          ],
        };
      })
    );
    setNewAssignment("");
  };

  const updateAssignment = (
    classId: string,
    assignmentId: string,
    updates: Partial<Assignment>
  ) => {
    setClasses((prev) =>
      prev.map((c) => {
        if (c.id !== classId) return c;
        return {
          ...c,
          assignments: c.assignments.map((a) =>
            a.id === assignmentId ? { ...a, ...updates } : a
          ),
        };
      })
    );
  };

  const deleteClass = (id: string) => {
    setClasses((prev) => prev.filter((c) => c.id !== id));
    setSelectedClass(null);
  };

  const current = classes.find((c) => c.id === selectedClass);

  // Upcoming deadlines across all classes
  const allUpcoming = classes
    .flatMap((c) =>
      c.assignments
        .filter((a) => a.dueDate && a.status !== "completed" && a.dueDate >= today)
        .map((a) => ({ ...a, className: c.name, classIcon: c.icon }))
    )
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 5);

  return (
    <PageShell>
      <div className="mb-6 animate-fade-in">
        <h1 className="font-heading text-2xl font-semibold text-espresso">
          Classes
        </h1>
        <p className="text-xs text-espresso/50 font-body mt-1">
          Your study dashboard
        </p>
      </div>

      {current ? (
        /* Class detail */
        <div className="animate-fade-in">
          <button
            onClick={() => setSelectedClass(null)}
            className="text-xs text-rose/60 hover:text-rose font-body mb-4"
          >
            ← All classes
          </button>

          <Card className="mb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{current.icon}</span>
                <h2 className="font-heading text-xl font-semibold text-espresso">
                  {current.name}
                </h2>
              </div>
              {current.grade && (
                <span className="text-sm font-body text-espresso/60 bg-sage/20 px-2 py-0.5 rounded-card">
                  {current.grade}
                </span>
              )}
            </div>
            <div className="mt-3 flex gap-2">
              <Input
                placeholder="Grade (optional)..."
                value={current.grade || ""}
                onChange={(e) => updateClass(current.id, { grade: e.target.value })}
                className="text-xs !py-1.5"
              />
            </div>
          </Card>

          {/* Assignments */}
          <Card className="mb-4">
            <p className="text-xs text-espresso/50 font-body mb-3">
              Assignments
            </p>
            <div className="space-y-2 mb-3">
              {current.assignments.map((a) => (
                <div
                  key={a.id}
                  className="flex items-center gap-2 p-2 rounded-card bg-cream/50"
                >
                  <select
                    value={a.status}
                    onChange={(e) =>
                      updateAssignment(current.id, a.id, {
                        status: e.target.value as AssignmentStatus,
                      })
                    }
                    className={`text-[10px] font-body rounded-card px-1.5 py-0.5 border-none ${STATUS_COLORS[a.status]}`}
                  >
                    <option value="not-started">Not Started</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                  <span
                    className={`text-sm font-body flex-1 ${
                      a.status === "completed"
                        ? "line-through text-espresso/40"
                        : "text-espresso"
                    }`}
                  >
                    {a.title}
                  </span>
                  <input
                    type="date"
                    value={a.dueDate}
                    onChange={(e) =>
                      updateAssignment(current.id, a.id, {
                        dueDate: e.target.value,
                      })
                    }
                    className="text-[10px] font-body bg-transparent text-espresso/50 border-none"
                  />
                </div>
              ))}
            </div>
            <input
              type="text"
              placeholder="+ Add assignment..."
              value={newAssignment}
              onChange={(e) => setNewAssignment(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addAssignment(current.id)}
              className="w-full bg-transparent border-none text-sm font-body text-espresso placeholder:text-rose/30 focus:outline-none"
            />
          </Card>

          {/* Notes */}
          <Card className="mb-4">
            <p className="text-xs text-espresso/50 font-body mb-2">Notes</p>
            <textarea
              placeholder="Class notes, links, reminders..."
              value={current.notes}
              onChange={(e) => updateClass(current.id, { notes: e.target.value })}
              className="w-full bg-cream border-none rounded-card px-4 py-3 font-body text-sm text-espresso placeholder:text-rose/30 focus:ring-2 focus:ring-rose/30 resize-none min-h-[120px]"
            />
          </Card>

          <button
            onClick={() => deleteClass(current.id)}
            className="text-xs text-rose/40 hover:text-rose font-body transition-colors"
          >
            Remove class
          </button>
        </div>
      ) : (
        <>
          {/* Upcoming deadlines */}
          {allUpcoming.length > 0 && (
            <Card className="mb-5 animate-fade-in">
              <p className="text-xs text-espresso/50 font-body mb-3">
                Upcoming Deadlines
              </p>
              <div className="space-y-2">
                {allUpcoming.map((a) => {
                  const daysUntil = Math.ceil(
                    (new Date(a.dueDate + "T12:00:00").getTime() - Date.now()) /
                      (1000 * 60 * 60 * 24)
                  );
                  return (
                    <div key={a.id} className="flex items-center gap-2">
                      <span className="text-sm">{a.classIcon}</span>
                      <span className="text-sm font-body text-espresso flex-1 truncate">
                        {a.title}
                      </span>
                      <span
                        className={`text-[10px] font-body px-1.5 py-0.5 rounded-card ${
                          daysUntil <= 2
                            ? "bg-rose/20 text-espresso"
                            : "bg-petal/30 text-espresso/60"
                        }`}
                      >
                        {daysUntil === 0
                          ? "Today"
                          : daysUntil === 1
                          ? "Tomorrow"
                          : `${daysUntil} days`}
                      </span>
                    </div>
                  );
                })}
              </div>
            </Card>
          )}

          {/* Class list */}
          {classes.length === 0 && !showAdd ? (
            <Card className="text-center py-8">
              <div className="text-3xl mb-3">📚</div>
              <p className="text-sm text-espresso/50 font-body">
                Add your classes to get organized.
              </p>
            </Card>
          ) : (
            <div className="space-y-3 mb-4">
              {classes.map((cls) => {
                const pending = cls.assignments.filter(
                  (a) => a.status !== "completed"
                ).length;
                return (
                  <button
                    key={cls.id}
                    onClick={() => setSelectedClass(cls.id)}
                    className="w-full text-left"
                  >
                    <Card className="hover:shadow-lifted transition-shadow">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{cls.icon}</span>
                        <div className="flex-1">
                          <p className="text-sm font-body font-medium text-espresso">
                            {cls.name}
                          </p>
                          <p className="text-xs text-espresso/40 font-body">
                            {pending} pending assignment
                            {pending !== 1 ? "s" : ""}
                            {cls.grade ? ` · Grade: ${cls.grade}` : ""}
                          </p>
                        </div>
                      </div>
                    </Card>
                  </button>
                );
              })}
            </div>
          )}

          {showAdd ? (
            <Card className="mb-4 animate-fade-in">
              <p className="text-xs text-espresso/50 font-body mb-3">
                Add a class
              </p>
              <div className="space-y-3">
                <Input
                  placeholder="Class name..."
                  value={newClass.name}
                  onChange={(e) =>
                    setNewClass((p) => ({ ...p, name: e.target.value }))
                  }
                  autoFocus
                />
                <div className="flex gap-1.5 flex-wrap">
                  {CLASS_ICONS.map((icon) => (
                    <button
                      key={icon}
                      onClick={() => setNewClass((p) => ({ ...p, icon }))}
                      className={`w-9 h-9 rounded-card flex items-center justify-center transition-all ${
                        newClass.icon === icon
                          ? "bg-petal/50 ring-2 ring-rose/30"
                          : "bg-cloud hover:bg-petal/20"
                      }`}
                    >
                      {icon}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    onClick={() => setShowAdd(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button onClick={addClass} className="flex-1">
                    Add Class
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
              + Add a Class
            </Button>
          )}
        </>
      )}
    </PageShell>
  );
}
