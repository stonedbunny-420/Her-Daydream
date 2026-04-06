"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import PageShell from "@/components/layout/PageShell";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { PomodoroState, PomodoroSession, PomodoroPhase, Ritual } from "@/types";
import { generateId, getTodayString, DEFAULT_POMODORO_SETTINGS } from "@/lib/constants";
import {
  Play,
  Pause,
  RotateCcw,
  Settings,
  Coffee,
  Target,
  Flame,
  Clock,
  TreeDeciduous,
  X,
  Check,
  Volume2,
  VolumeX,
} from "lucide-react";

const PHASE_CONFIG: Record<PomodoroPhase, { label: string; color: string; icon: typeof Target }> = {
  focus: { label: "Focus Time", color: "text-primary", icon: Target },
  shortBreak: { label: "Short Break", color: "text-emerald-500", icon: Coffee },
  longBreak: { label: "Long Break", color: "text-purple-500", icon: TreeDeciduous },
};

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

function CircularProgress({
  progress,
  phase,
  timeDisplay,
  isRunning,
}: {
  progress: number;
  phase: PomodoroPhase;
  timeDisplay: string;
  isRunning: boolean;
}) {
  const circumference = 2 * Math.PI * 120;
  const strokeDashoffset = circumference * (1 - progress);
  
  const phaseColors: Record<PomodoroPhase, string> = {
    focus: "stroke-primary",
    shortBreak: "stroke-emerald-400",
    longBreak: "stroke-purple-400",
  };
  
  return (
    <div className="relative w-64 h-64 mx-auto">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 260 260">
        {/* Background circle */}
        <circle
          cx="130"
          cy="130"
          r="120"
          fill="none"
          strokeWidth="8"
          className="stroke-muted"
        />
        {/* Progress circle */}
        <circle
          cx="130"
          cy="130"
          r="120"
          fill="none"
          strokeWidth="8"
          strokeLinecap="round"
          className={`${phaseColors[phase]} transition-all duration-1000`}
          style={{
            strokeDasharray: circumference,
            strokeDashoffset,
          }}
        />
      </svg>
      
      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`font-heading text-5xl font-bold text-foreground ${isRunning ? "animate-pulse-soft" : ""}`}>
          {timeDisplay}
        </span>
        <span className={`text-sm font-body mt-2 ${PHASE_CONFIG[phase].color}`}>
          {PHASE_CONFIG[phase].label}
        </span>
      </div>
    </div>
  );
}

function SettingsModal({
  settings,
  onSave,
  onClose,
}: {
  settings: typeof DEFAULT_POMODORO_SETTINGS;
  onSave: (settings: typeof DEFAULT_POMODORO_SETTINGS) => void;
  onClose: () => void;
}) {
  const [localSettings, setLocalSettings] = useState(settings);
  
  return (
    <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4">
      <Card className="w-full max-w-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading text-lg font-semibold text-foreground">Timer Settings</h2>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-muted transition-colors">
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Focus Duration (minutes)</label>
            <input
              type="number"
              value={localSettings.focusDuration}
              onChange={(e) => setLocalSettings({ ...localSettings, focusDuration: parseInt(e.target.value) || 25 })}
              className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm"
              min="1"
              max="60"
            />
          </div>
          
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Short Break (minutes)</label>
            <input
              type="number"
              value={localSettings.shortBreakDuration}
              onChange={(e) => setLocalSettings({ ...localSettings, shortBreakDuration: parseInt(e.target.value) || 5 })}
              className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm"
              min="1"
              max="30"
            />
          </div>
          
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Long Break (minutes)</label>
            <input
              type="number"
              value={localSettings.longBreakDuration}
              onChange={(e) => setLocalSettings({ ...localSettings, longBreakDuration: parseInt(e.target.value) || 15 })}
              className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm"
              min="1"
              max="60"
            />
          </div>
          
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Sessions until long break</label>
            <input
              type="number"
              value={localSettings.sessionsUntilLongBreak}
              onChange={(e) => setLocalSettings({ ...localSettings, sessionsUntilLongBreak: parseInt(e.target.value) || 4 })}
              className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm"
              min="1"
              max="10"
            />
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-foreground">Auto-start breaks</span>
            <button
              onClick={() => setLocalSettings({ ...localSettings, autoStartBreaks: !localSettings.autoStartBreaks })}
              className={`w-10 h-6 rounded-full transition-colors ${
                localSettings.autoStartBreaks ? "bg-primary" : "bg-muted"
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full bg-white shadow transition-transform ${
                  localSettings.autoStartBreaks ? "translate-x-5" : "translate-x-1"
                }`}
              />
            </button>
          </div>
        </div>
        
        <div className="flex gap-2 mt-6">
          <Button variant="outline" className="flex-1" onClick={onClose}>
            Cancel
          </Button>
          <Button className="flex-1" onClick={() => { onSave(localSettings); onClose(); }}>
            <Check className="w-4 h-4 mr-1" />
            Save
          </Button>
        </div>
      </Card>
    </div>
  );
}

export default function PomodoroPage() {
  const [pomodoroState, setPomodoroState] = useLocalStorage<PomodoroState>("daydream:pomodoro", {
    settings: DEFAULT_POMODORO_SETTINGS,
    currentPhase: "focus",
    timeRemaining: DEFAULT_POMODORO_SETTINGS.focusDuration * 60,
    isRunning: false,
    sessionsCompleted: 0,
    todaySessions: [],
  });
  
  const [rituals] = useLocalStorage<Ritual[]>("daydream:rituals", []);
  const [showSettings, setShowSettings] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const { settings, currentPhase, timeRemaining, isRunning, sessionsCompleted, todaySessions } = pomodoroState;
  
  // Calculate progress
  const totalTime = currentPhase === "focus"
    ? settings.focusDuration * 60
    : currentPhase === "shortBreak"
    ? settings.shortBreakDuration * 60
    : settings.longBreakDuration * 60;
  const progress = 1 - timeRemaining / totalTime;
  
  // Today's stats
  const today = getTodayString();
  const todayFocusMinutes = todaySessions
    .filter((s) => s.date === today)
    .reduce((sum, s) => sum + s.focusMinutes, 0);
  const todayCompletedSessions = todaySessions
    .filter((s) => s.date === today)
    .reduce((sum, s) => sum + s.completedSessions, 0);
  
  // Play notification sound
  const playSound = useCallback(() => {
    if (soundEnabled && audioRef.current) {
      audioRef.current.play().catch(() => {});
    }
  }, [soundEnabled]);
  
  // Timer logic
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    if (isRunning && timeRemaining > 0) {
      interval = setInterval(() => {
        setPomodoroState((prev) => ({
          ...prev,
          timeRemaining: prev.timeRemaining - 1,
        }));
      }, 1000);
    } else if (isRunning && timeRemaining === 0) {
      // Phase completed
      playSound();
      
      if (currentPhase === "focus") {
        // Record session
        const newSession: PomodoroSession = {
          id: generateId(),
          date: today,
          focusMinutes: settings.focusDuration,
          completedSessions: 1,
        };
        
        const newSessionsCompleted = sessionsCompleted + 1;
        const isLongBreak = newSessionsCompleted % settings.sessionsUntilLongBreak === 0;
        const nextPhase: PomodoroPhase = isLongBreak ? "longBreak" : "shortBreak";
        const nextDuration = isLongBreak ? settings.longBreakDuration : settings.shortBreakDuration;
        
        setPomodoroState((prev) => ({
          ...prev,
          currentPhase: nextPhase,
          timeRemaining: nextDuration * 60,
          isRunning: settings.autoStartBreaks,
          sessionsCompleted: newSessionsCompleted,
          todaySessions: [...prev.todaySessions, newSession],
        }));
      } else {
        // Break completed, back to focus
        setPomodoroState((prev) => ({
          ...prev,
          currentPhase: "focus",
          timeRemaining: settings.focusDuration * 60,
          isRunning: settings.autoStartFocus,
        }));
      }
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, timeRemaining, currentPhase, settings, sessionsCompleted, today, playSound, setPomodoroState]);
  
  const handleStartPause = () => {
    setPomodoroState((prev) => ({ ...prev, isRunning: !prev.isRunning }));
  };
  
  const handleReset = () => {
    const duration = currentPhase === "focus"
      ? settings.focusDuration
      : currentPhase === "shortBreak"
      ? settings.shortBreakDuration
      : settings.longBreakDuration;
    
    setPomodoroState((prev) => ({
      ...prev,
      timeRemaining: duration * 60,
      isRunning: false,
    }));
  };
  
  const handlePhaseChange = (phase: PomodoroPhase) => {
    const duration = phase === "focus"
      ? settings.focusDuration
      : phase === "shortBreak"
      ? settings.shortBreakDuration
      : settings.longBreakDuration;
    
    setPomodoroState((prev) => ({
      ...prev,
      currentPhase: phase,
      timeRemaining: duration * 60,
      isRunning: false,
    }));
  };
  
  const handleSaveSettings = (newSettings: typeof DEFAULT_POMODORO_SETTINGS) => {
    const duration = currentPhase === "focus"
      ? newSettings.focusDuration
      : currentPhase === "shortBreak"
      ? newSettings.shortBreakDuration
      : newSettings.longBreakDuration;
    
    setPomodoroState((prev) => ({
      ...prev,
      settings: newSettings,
      timeRemaining: duration * 60,
    }));
  };
  
  return (
    <PageShell>
      {/* Hidden audio element for notification */}
      <audio ref={audioRef} src="data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2teleSwU" />
      
      <div className="mb-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-heading text-2xl font-semibold text-foreground">
              Focus Timer
            </h1>
            <p className="text-xs text-muted-foreground font-body mt-1">
              Stay focused, take breaks, bloom
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="p-2 rounded-lg hover:bg-muted transition-colors"
            >
              {soundEnabled ? (
                <Volume2 className="w-5 h-5 text-muted-foreground" />
              ) : (
                <VolumeX className="w-5 h-5 text-muted-foreground" />
              )}
            </button>
            <button
              onClick={() => setShowSettings(true)}
              className="p-2 rounded-lg hover:bg-muted transition-colors"
            >
              <Settings className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Phase selector */}
      <div className="flex gap-2 mb-6 animate-fade-in">
        {(["focus", "shortBreak", "longBreak"] as PomodoroPhase[]).map((phase) => {
          const config = PHASE_CONFIG[phase];
          const Icon = config.icon;
          return (
            <button
              key={phase}
              onClick={() => handlePhaseChange(phase)}
              className={`flex-1 py-2 px-3 rounded-xl text-xs font-medium transition-all flex items-center justify-center gap-1.5 ${
                currentPhase === phase
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {config.label.split(" ")[0]}
            </button>
          );
        })}
      </div>
      
      {/* Timer display */}
      <div className="mb-8 animate-fade-in">
        <CircularProgress
          progress={progress}
          phase={currentPhase}
          timeDisplay={formatTime(timeRemaining)}
          isRunning={isRunning}
        />
      </div>
      
      {/* Controls */}
      <div className="flex justify-center gap-4 mb-8 animate-fade-in">
        <Button
          variant="outline"
          size="lg"
          onClick={handleReset}
          className="rounded-full w-14 h-14"
        >
          <RotateCcw className="w-5 h-5" />
        </Button>
        <Button
          size="lg"
          onClick={handleStartPause}
          className="rounded-full w-20 h-20"
        >
          {isRunning ? (
            <Pause className="w-8 h-8" />
          ) : (
            <Play className="w-8 h-8 ml-1" />
          )}
        </Button>
        <div className="w-14" /> {/* Spacer for symmetry */}
      </div>
      
      {/* Session progress */}
      <Card className="mb-4 animate-fade-in">
        <div className="flex items-center gap-2 mb-3">
          <Flame className="w-4 h-4 text-primary" />
          <p className="text-xs text-muted-foreground font-body">Session Progress</p>
        </div>
        <div className="flex gap-2 justify-center">
          {Array.from({ length: settings.sessionsUntilLongBreak }).map((_, i) => (
            <div
              key={i}
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                i < sessionsCompleted % settings.sessionsUntilLongBreak
                  ? "bg-primary text-primary-foreground"
                  : i === sessionsCompleted % settings.sessionsUntilLongBreak && currentPhase === "focus"
                  ? "bg-primary/30 text-primary border-2 border-primary"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {i + 1}
            </div>
          ))}
        </div>
        <p className="text-xs text-muted-foreground text-center mt-2">
          {settings.sessionsUntilLongBreak - (sessionsCompleted % settings.sessionsUntilLongBreak)} sessions until long break
        </p>
      </Card>
      
      {/* Today's stats */}
      <Card className="animate-fade-in">
        <div className="flex items-center gap-2 mb-3">
          <Clock className="w-4 h-4 text-primary" />
          <p className="text-xs text-muted-foreground font-body">Today&apos;s Focus</p>
        </div>
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <p className="text-2xl font-heading font-bold text-foreground">
              {todayFocusMinutes}
            </p>
            <p className="text-xs text-muted-foreground">minutes focused</p>
          </div>
          <div>
            <p className="text-2xl font-heading font-bold text-foreground">
              {todayCompletedSessions}
            </p>
            <p className="text-xs text-muted-foreground">sessions completed</p>
          </div>
        </div>
      </Card>
      
      {/* Motivational message */}
      <div className="text-center py-6">
        <p className="text-xs text-muted-foreground font-body italic">
          {currentPhase === "focus"
            ? "Stay present. One task at a time."
            : "Rest is productive. Recharge your mind."}
        </p>
      </div>
      
      {showSettings && (
        <SettingsModal
          settings={settings}
          onSave={handleSaveSettings}
          onClose={() => setShowSettings(false)}
        />
      )}
    </PageShell>
  );
}
