export type Theme = "petal" | "sage" | "lavender" | "latte" | "sky";

export type Mood = "stormy" | "cloudy" | "gentle" | "bright" | "blooming";

export type EnergyLevel = "low" | "medium" | "high";

export type Priority = "gentle" | "would-love-to" | "truly-important";

export type TimeOfDay = "morning" | "afternoon" | "evening";

export type ResetMode = "normal" | "overwhelmed" | "low-energy" | "reset";

export type BookStatus = "to-read" | "reading" | "finished";

export type WatchStatus = "watchlist" | "watching" | "watched";

export type CleaningFrequency = "daily" | "weekly" | "monthly";

export type AssignmentStatus = "not-started" | "in-progress" | "completed";

export interface User {
  name: string;
  email: string;
  onboarded: boolean;
  theme: Theme;
  spaces: PlanningSpace[];
  morningTime: string;
  eveningTime: string;
  resetMode: ResetMode;
  isPremium: boolean;
}

export interface PlanningSpace {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface Task {
  id: string;
  title: string;
  note?: string;
  spaceId: string;
  date: string;
  time?: string;
  completed: boolean;
  energy: EnergyLevel;
  priority: Priority;
  recurring: boolean;
}

export interface Ritual {
  id: string;
  name: string;
  icon: string;
  timeOfDay: TimeOfDay;
  completedDates: string[];
  note?: string;
}

export interface JournalEntry {
  date: string;
  mood?: Mood;
  prompt?: string;
  reflection: string;
  gratitude: string[];
  freeWrite?: string;
  photo?: string;
}

export interface MoodEntry {
  date: string;
  mood: Mood;
  time: string;
}

export interface DailyIntention {
  date: string;
  text: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  genre: string;
  rating: number;
  status: BookStatus;
  quotes: string[];
  reflection: string;
  dateAdded: string;
}

export interface MovieShow {
  id: string;
  title: string;
  genre: string;
  rating: number;
  status: WatchStatus;
  isComfortFavorite: boolean;
  review: string;
  type: "movie" | "show";
  dateAdded: string;
}

export interface ClassInfo {
  id: string;
  name: string;
  icon: string;
  color: string;
  assignments: Assignment[];
  notes: string;
  grade?: string;
}

export interface Assignment {
  id: string;
  title: string;
  dueDate: string;
  status: AssignmentStatus;
  notes?: string;
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  progress: number;
  reflection: string;
  createdAt: string;
}

export interface CleaningTask {
  id: string;
  title: string;
  frequency: CleaningFrequency;
  lastCompleted?: string;
  completed: boolean;
}

export interface BrainDump {
  date: string;
  text: string;
}

// Garden & Flower Types
export type FlowerStage = "seed" | "sprout" | "bud" | "bloom" | "full" | "tree";
export type FlowerType = "rose" | "tulip" | "daisy" | "sunflower" | "lavender" | "cherry";
export type FlowerColor = "pink" | "coral" | "peach" | "lilac" | "mint" | "gold";

export interface GardenFlower {
  id: string;
  ritualId: string;
  type: FlowerType;
  color: FlowerColor;
  stage: FlowerStage;
  x: number;
  y: number;
  rotation: number;
  scale: number;
  plantedDate: string;
  lastWateredDate: string;
  isWilting: boolean;
}

export interface GardenState {
  flowers: GardenFlower[];
  lastUpdated: string;
  totalBlooms: number;
  currentStreak: number;
}

// Notes Types
export type NoteColor = "default" | "pink" | "peach" | "mint" | "lavender" | "cream";

export interface QuickNote {
  id: string;
  title: string;
  content: string;
  color: NoteColor;
  isPinned: boolean;
  createdAt: string;
  updatedAt: string;
  folderId?: string;
}

export interface NoteFolder {
  id: string;
  name: string;
  icon: string;
  color: NoteColor;
  createdAt: string;
}

// Vault Types
export interface VaultEntry {
  id: string;
  title: string;
  username: string;
  password: string;
  url?: string;
  notes?: string;
  category: string;
  createdAt: string;
  updatedAt: string;
}

export interface VaultState {
  entries: VaultEntry[];
  masterPasswordHash: string;
  isLocked: boolean;
  lastUnlocked?: string;
  categories: string[];
}

// Pomodoro Types
export type PomodoroPhase = "focus" | "shortBreak" | "longBreak";

export interface PomodoroSettings {
  focusDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  sessionsUntilLongBreak: number;
  autoStartBreaks: boolean;
  autoStartFocus: boolean;
}

export interface PomodoroSession {
  id: string;
  date: string;
  focusMinutes: number;
  completedSessions: number;
  linkedRitualId?: string;
}

export interface PomodoroState {
  settings: PomodoroSettings;
  currentPhase: PomodoroPhase;
  timeRemaining: number;
  isRunning: boolean;
  sessionsCompleted: number;
  todaySessions: PomodoroSession[];
}

// Insights Types
export interface InsightRule {
  id: string;
  type: "streak" | "consistency" | "pattern" | "milestone";
  condition: string;
  message: string;
  icon: string;
}

export interface Insight {
  id: string;
  ruleId: string;
  message: string;
  icon: string;
  date: string;
  ritualId?: string;
  isRead: boolean;
}

export interface InsightStats {
  totalCompletions: number;
  currentStreak: number;
  longestStreak: number;
  averagePerWeek: number;
  bestDay: string;
  bestTimeOfDay: TimeOfDay;
  consistency: number;
}

// Quick Links Types
export interface QuickLink {
  id: string;
  label: string;
  href: string;
  icon: string;
  color: string;
}

// Extended Ritual Type with flower customization
export interface RitualWithFlower extends Ritual {
  flowerType?: FlowerType;
  flowerColor?: FlowerColor;
  reminderTime?: string;
  streakPausedUntil?: string;
}

export const DEFAULT_SPACES: PlanningSpace[] = [
  { id: "personal", name: "Personal Life", icon: "🌷", color: "petal" },
  { id: "school", name: "School / Studies", icon: "📚", color: "lavender" },
  { id: "work", name: "Work / Career", icon: "💼", color: "sage" },
  { id: "wellness", name: "Wellness", icon: "🌿", color: "sage" },
  { id: "creative", name: "Creative Projects", icon: "✨", color: "amber" },
];

export const MOOD_OPTIONS: { mood: Mood; icon: string; label: string }[] = [
  { mood: "stormy", icon: "🌧", label: "Stormy" },
  { mood: "cloudy", icon: "☁️", label: "Cloudy" },
  { mood: "gentle", icon: "🌤", label: "Gentle" },
  { mood: "bright", icon: "☀️", label: "Bright" },
  { mood: "blooming", icon: "🌸", label: "Blooming" },
];

export const RESET_MODES: { mode: ResetMode; icon: string; label: string; description: string }[] = [
  { mode: "normal", icon: "☀️", label: "Normal Day", description: "Full dashboard, all features visible" },
  { mode: "overwhelmed", icon: "🌧", label: "Overwhelmed Day", description: "Simplified view, only essentials" },
  { mode: "low-energy", icon: "🌙", label: "Low-Energy Day", description: "Minimal tasks, extra gentle" },
  { mode: "reset", icon: "🌿", label: "Reset Day", description: "Fresh start mode, clean slate feel" },
];
