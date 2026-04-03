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
