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
