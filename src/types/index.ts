export type Theme = "petal" | "sage" | "lavender" | "latte" | "sky";

export type Mood = "stormy" | "cloudy" | "gentle" | "bright" | "blooming";

export type EnergyLevel = "low" | "medium" | "high";

export type Priority = "gentle" | "would-love-to" | "truly-important";

export type TimeOfDay = "morning" | "afternoon" | "evening";

export interface User {
  name: string;
  onboarded: boolean;
  theme: Theme;
  spaces: PlanningSpace[];
  morningTime: string;
  eveningTime: string;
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
