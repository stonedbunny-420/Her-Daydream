export const JOURNAL_PROMPTS = [
  "What made you smile today?",
  "What are you grateful for right now?",
  "What does your ideal tomorrow look like?",
  "What's one thing you'd like to release today?",
  "How are you really feeling, beneath the surface?",
  "What small act of kindness did you give or receive?",
  "What's something beautiful you noticed today?",
  "What would you tell your younger self right now?",
  "What are you most proud of this week?",
  "What does rest look like for you today?",
  "What's one boundary you honored today?",
  "What creative thought has been on your mind?",
  "What's a dream you've been holding close?",
  "How did you show up for yourself today?",
  "What's one thing you want to remember about today?",
  "What would make tomorrow feel softer?",
  "What emotion do you want to carry into tonight?",
  "What's a lesson you learned recently?",
  "What part of your routine brings you the most peace?",
  "What are you looking forward to?",
  "What's something you forgave yourself for recently?",
  "What made today unique?",
  "If today were a color, what would it be?",
  "What's one thing you'd do differently, gently?",
  "How did nature show up in your day?",
  "What taste, smell, or sound brought you comfort?",
  "What's the kindest thought you had about yourself?",
  "Where did you find stillness today?",
  "What relationship nourished you today?",
  "What's a simple pleasure you enjoyed?",
];

export const GUIDED_PROMPT_COLLECTIONS: {
  name: string;
  icon: string;
  prompts: string[];
}[] = [
  {
    name: "Self-Love & Identity",
    icon: "🌸",
    prompts: [
      "What do you love most about who you are right now?",
      "Write a love letter to your body.",
      "What makes you uniquely you?",
      "Name three things you've overcome that made you stronger.",
      "What would your life look like if you fully accepted yourself?",
    ],
  },
  {
    name: "Clarity & Decisions",
    icon: "🌿",
    prompts: [
      "What decision have you been avoiding? Why?",
      "What would you do if you trusted yourself completely?",
      "What's the next right step — not the whole path?",
      "What are you holding onto that no longer serves you?",
      "If you could only focus on one thing this month, what would it be?",
    ],
  },
  {
    name: "Creativity & Dreams",
    icon: "✨",
    prompts: [
      "If money and time didn't exist, what would you create?",
      "What creative project is calling to you?",
      "Describe your dream life in vivid detail.",
      "What inspires you most right now?",
      "What would you attempt if you knew you couldn't fail?",
    ],
  },
  {
    name: "Hard Days & Healing",
    icon: "🌧",
    prompts: [
      "What are you feeling right now? Name it without judgment.",
      "What do you need to hear today?",
      "Write about a time you were brave, even when it was hard.",
      "What would comfort look like for you right now?",
      "It's okay to not be okay. What's weighing on you?",
    ],
  },
  {
    name: "Gentle Ambition",
    icon: "📚",
    prompts: [
      "What does success look like for you — not society's version?",
      "What's one small step toward your biggest goal?",
      "How can you pursue your dreams without burning out?",
      "What would gentle ambition look like this week?",
      "Where do you want to be a year from now, and how does that feel?",
    ],
  },
];

export const STARTER_RITUALS = [
  { name: "Drink a glass of water", icon: "💧", timeOfDay: "morning" as const },
  { name: "Morning skincare", icon: "✨", timeOfDay: "morning" as const },
  { name: "Journal for 5 minutes", icon: "📓", timeOfDay: "morning" as const },
  { name: "Set one intention", icon: "🌸", timeOfDay: "morning" as const },
  { name: "Stretch or move", icon: "🌿", timeOfDay: "morning" as const },
  { name: "Read for 20 minutes", icon: "📚", timeOfDay: "afternoon" as const },
  { name: "Take a mindful walk", icon: "🚶‍♀️", timeOfDay: "afternoon" as const },
  { name: "Evening skincare", icon: "🌙", timeOfDay: "evening" as const },
  { name: "Gratitude note", icon: "💌", timeOfDay: "evening" as const },
  { name: "Plan tomorrow's 3 tasks", icon: "📋", timeOfDay: "evening" as const },
  { name: "No screens 30min before bed", icon: "🕯️", timeOfDay: "evening" as const },
];

export const DEFAULT_CLEANING_TASKS = [
  { title: "Make bed", frequency: "daily" as const },
  { title: "Wipe kitchen counters", frequency: "daily" as const },
  { title: "Quick tidy-up (10 min)", frequency: "daily" as const },
  { title: "Load/unload dishwasher", frequency: "daily" as const },
  { title: "Vacuum main areas", frequency: "weekly" as const },
  { title: "Clean bathroom", frequency: "weekly" as const },
  { title: "Laundry & fold", frequency: "weekly" as const },
  { title: "Change bed sheets", frequency: "weekly" as const },
  { title: "Mop floors", frequency: "weekly" as const },
  { title: "Deep clean kitchen", frequency: "monthly" as const },
  { title: "Organize closet", frequency: "monthly" as const },
  { title: "Clean windows", frequency: "monthly" as const },
  { title: "Declutter one area", frequency: "monthly" as const },
];

export const RESET_ROUTINES = {
  overwhelmed: {
    title: "Overwhelmed Day Reset",
    icon: "🌧",
    message: "It's okay. Let's make today smaller and softer.",
    tasks: [
      "Drink water",
      "Take 3 deep breaths",
      "Pick ONE thing to do today",
      "Be kind to yourself",
    ],
  },
  "low-energy": {
    title: "Low-Energy Day Reset",
    icon: "🌙",
    message: "Rest is productive too. Let's keep it gentle.",
    tasks: [
      "Hydrate",
      "Move your body for 5 minutes",
      "Do one small thing that feels manageable",
      "Rest without guilt",
    ],
  },
  reset: {
    title: "Full Reset Day",
    icon: "🌿",
    message: "Fresh start. Clean slate. You've got this.",
    tasks: [
      "Quick 10-minute tidy",
      "Brain dump everything on your mind",
      "Pick your top 3 priorities",
      "Set one intention for the week",
      "Do something that brings you joy",
    ],
  },
};

export const AFFIRMATIONS = [
  "You did enough. You are enough. Rest now.",
  "Every gentle step you take matters.",
  "You are allowed to take things slowly.",
  "Your softness is your strength.",
  "Today was yours, and you lived it beautifully.",
  "Progress doesn't have to be loud to be real.",
  "You're doing better than you think.",
  "Be gentle with yourself — you're growing.",
];

export const BOOK_GENRES = [
  "Fiction", "Non-Fiction", "Romance", "Fantasy", "Self-Help",
  "Mystery", "Poetry", "Memoir", "Thriller", "Sci-Fi", "Other",
];

export const MOVIE_GENRES = [
  "Romance", "Comedy", "Drama", "Thriller", "Horror", "Sci-Fi",
  "Documentary", "Animation", "Action", "Fantasy", "Other",
];

export function getTodayString(): string {
  return new Date().toISOString().split("T")[0];
}

export function getDailyPrompt(): string {
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) /
      (1000 * 60 * 60 * 24)
  );
  return JOURNAL_PROMPTS[dayOfYear % JOURNAL_PROMPTS.length];
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

// Garden & Flower Constants
export const FLOWER_TYPES = [
  { type: "rose" as const, label: "Rose", icon: "🌹" },
  { type: "tulip" as const, label: "Tulip", icon: "🌷" },
  { type: "daisy" as const, label: "Daisy", icon: "🌼" },
  { type: "sunflower" as const, label: "Sunflower", icon: "🌻" },
  { type: "lavender" as const, label: "Lavender", icon: "💜" },
  { type: "cherry" as const, label: "Cherry Blossom", icon: "🌸" },
];

export const FLOWER_COLORS = [
  { color: "pink" as const, label: "Rose Pink", hex: "#FFC2D9" },
  { color: "coral" as const, label: "Coral", hex: "#FFB5A7" },
  { color: "peach" as const, label: "Peach", hex: "#FFDAB9" },
  { color: "lilac" as const, label: "Lilac", hex: "#E6D5F2" },
  { color: "mint" as const, label: "Mint", hex: "#C8E6D5" },
  { color: "gold" as const, label: "Gold", hex: "#FFE5A0" },
];

export const FLOWER_STAGES = [
  { stage: "seed" as const, label: "Seed", days: 0 },
  { stage: "sprout" as const, label: "Sprout", days: 3 },
  { stage: "bud" as const, label: "Bud", days: 7 },
  { stage: "bloom" as const, label: "Bloom", days: 14 },
  { stage: "full" as const, label: "Full Bloom", days: 21 },
  { stage: "tree" as const, label: "Tree", days: 30 },
];

// Note Colors
export const NOTE_COLORS = [
  { color: "default" as const, label: "Default", bg: "bg-card", border: "border-border" },
  { color: "pink" as const, label: "Pink", bg: "bg-pink-50", border: "border-pink-200" },
  { color: "peach" as const, label: "Peach", bg: "bg-orange-50", border: "border-orange-200" },
  { color: "mint" as const, label: "Mint", bg: "bg-emerald-50", border: "border-emerald-200" },
  { color: "lavender" as const, label: "Lavender", bg: "bg-purple-50", border: "border-purple-200" },
  { color: "cream" as const, label: "Cream", bg: "bg-amber-50", border: "border-amber-200" },
];

// Vault Categories
export const DEFAULT_VAULT_CATEGORIES = [
  "Social Media",
  "Email",
  "Banking",
  "Shopping",
  "Entertainment",
  "Work",
  "Education",
  "Other",
];

// Pomodoro Default Settings
export const DEFAULT_POMODORO_SETTINGS = {
  focusDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
  sessionsUntilLongBreak: 4,
  autoStartBreaks: false,
  autoStartFocus: false,
};

// Quick Links
export const DEFAULT_QUICK_LINKS = [
  { id: "rituals", label: "Rituals", href: "/rituals", icon: "Sparkles", color: "petal" },
  { id: "garden", label: "Garden", href: "/garden", icon: "Flower2", color: "sage" },
  { id: "planner", label: "Planner", href: "/planner", icon: "Calendar", color: "lavender" },
  { id: "journal", label: "Journal", href: "/journal", icon: "BookHeart", color: "rose" },
  { id: "notes", label: "Notes", href: "/notes", icon: "StickyNote", color: "amber" },
  { id: "pomodoro", label: "Focus", href: "/pomodoro", icon: "Timer", color: "petal" },
];

// Insight Rules
export const INSIGHT_RULES = [
  {
    id: "streak-3",
    type: "streak" as const,
    condition: "streak >= 3",
    message: "Amazing! You've kept your {ritual} streak for 3 days!",
    icon: "Flame",
  },
  {
    id: "streak-7",
    type: "streak" as const,
    condition: "streak >= 7",
    message: "One week strong! Your {ritual} habit is blooming!",
    icon: "Trophy",
  },
  {
    id: "streak-30",
    type: "milestone" as const,
    condition: "streak >= 30",
    message: "Incredible! 30 days of {ritual}. You're unstoppable!",
    icon: "Crown",
  },
  {
    id: "consistency-high",
    type: "consistency" as const,
    condition: "consistency >= 80",
    message: "Your consistency this week is {percent}%! Keep it up!",
    icon: "TrendingUp",
  },
  {
    id: "pattern-morning",
    type: "pattern" as const,
    condition: "bestTime === morning",
    message: "You're a morning person! Most rituals completed before noon.",
    icon: "Sunrise",
  },
  {
    id: "pattern-evening",
    type: "pattern" as const,
    condition: "bestTime === evening",
    message: "Evening rituals suit you best. Keep winding down mindfully!",
    icon: "Moon",
  },
];
