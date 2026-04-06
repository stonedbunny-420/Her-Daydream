import { GardenFlower, GardenState, Ritual, FlowerStage, FlowerType, FlowerColor } from "@/types";
import { generateId, getTodayString, FLOWER_STAGES } from "./constants";

// Calculate flower stage based on streak days
export function calculateFlowerStage(streakDays: number): FlowerStage {
  for (let i = FLOWER_STAGES.length - 1; i >= 0; i--) {
    if (streakDays >= FLOWER_STAGES[i].days) {
      return FLOWER_STAGES[i].stage;
    }
  }
  return "seed";
}

// Check if flower should be wilting (missed a day)
export function isFlowerWilting(lastWateredDate: string): boolean {
  const today = new Date(getTodayString());
  const lastWatered = new Date(lastWateredDate);
  const diffDays = Math.floor((today.getTime() - lastWatered.getTime()) / (1000 * 60 * 60 * 24));
  return diffDays > 1;
}

// Get a random position in the garden with natural variation
export function getRandomGardenPosition(existingFlowers: GardenFlower[], index: number): { x: number; y: number; rotation: number; scale: number } {
  // Create a grid-based placement with natural variation
  const cols = 5;
  const gridX = index % cols;
  const gridY = Math.floor(index / cols);
  
  // Base position from grid
  const baseX = 10 + (gridX * 18);
  const baseY = 50 + (gridY * 25);
  
  // Add natural variation
  const variation = 5;
  const x = baseX + (Math.random() * variation * 2 - variation);
  const y = baseY + (Math.random() * variation - variation / 2);
  
  // Random rotation for natural look
  const rotation = (Math.random() * 10 - 5);
  
  // Slight scale variation
  const scale = 0.85 + (Math.random() * 0.3);
  
  return { x, y, rotation, scale };
}

// Calculate streak for a ritual
export function calculateStreak(completedDates: string[]): number {
  if (completedDates.length === 0) return 0;
  
  const sortedDates = [...completedDates].sort().reverse();
  const today = getTodayString();
  
  // Check if completed today or yesterday
  const mostRecent = sortedDates[0];
  const daysSinceLastCompletion = Math.floor(
    (new Date(today).getTime() - new Date(mostRecent).getTime()) / (1000 * 60 * 60 * 24)
  );
  
  // If more than 1 day gap, streak is broken
  if (daysSinceLastCompletion > 1) return 0;
  
  // Count consecutive days
  let streak = 1;
  for (let i = 1; i < sortedDates.length; i++) {
    const prevDate = new Date(sortedDates[i - 1]);
    const currDate = new Date(sortedDates[i]);
    const diff = Math.floor((prevDate.getTime() - currDate.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diff === 1) {
      streak++;
    } else {
      break;
    }
  }
  
  return streak;
}

// Initialize garden state from rituals
export function initializeGardenFromRituals(
  rituals: Ritual[],
  existingGarden?: GardenState
): GardenState {
  const today = getTodayString();
  const existingFlowers = existingGarden?.flowers || [];
  
  const flowers: GardenFlower[] = rituals.map((ritual, index) => {
    // Check if flower already exists
    const existingFlower = existingFlowers.find(f => f.ritualId === ritual.id);
    
    if (existingFlower) {
      // Update existing flower
      const streak = calculateStreak(ritual.completedDates);
      const stage = calculateFlowerStage(streak);
      const completedToday = ritual.completedDates.includes(today);
      
      return {
        ...existingFlower,
        stage,
        lastWateredDate: completedToday ? today : existingFlower.lastWateredDate,
        isWilting: !completedToday && isFlowerWilting(existingFlower.lastWateredDate),
      };
    }
    
    // Create new flower
    const position = getRandomGardenPosition(existingFlowers, index);
    const streak = calculateStreak(ritual.completedDates);
    const completedToday = ritual.completedDates.includes(today);
    
    // Default flower type and color based on ritual
    const flowerTypes: FlowerType[] = ["rose", "tulip", "daisy", "sunflower", "lavender", "cherry"];
    const flowerColors: FlowerColor[] = ["pink", "coral", "peach", "lilac", "mint", "gold"];
    
    return {
      id: generateId(),
      ritualId: ritual.id,
      type: flowerTypes[index % flowerTypes.length],
      color: flowerColors[index % flowerColors.length],
      stage: calculateFlowerStage(streak),
      x: position.x,
      y: position.y,
      rotation: position.rotation,
      scale: position.scale,
      plantedDate: ritual.completedDates[0] || today,
      lastWateredDate: completedToday ? today : ritual.completedDates[ritual.completedDates.length - 1] || today,
      isWilting: !completedToday && streak === 0,
    };
  });
  
  const totalStreaks = rituals.reduce((sum, r) => sum + calculateStreak(r.completedDates), 0);
  
  return {
    flowers,
    lastUpdated: today,
    totalBlooms: flowers.filter(f => f.stage === "bloom" || f.stage === "full" || f.stage === "tree").length,
    currentStreak: Math.max(...rituals.map(r => calculateStreak(r.completedDates)), 0),
  };
}

// Get seasonal background class
export function getSeasonalBackground(): { gradient: string; icon: string; name: string } {
  const month = new Date().getMonth();
  
  if ([2, 3, 4].includes(month)) {
    return { gradient: "from-pink-50 via-rose-50 to-green-50", icon: "Cherry Blossom", name: "Spring" };
  } else if ([5, 6, 7].includes(month)) {
    return { gradient: "from-amber-50 via-yellow-50 to-green-50", icon: "Sun", name: "Summer" };
  } else if ([8, 9, 10].includes(month)) {
    return { gradient: "from-orange-50 via-amber-50 to-rose-50", icon: "Maple Leaf", name: "Autumn" };
  } else {
    return { gradient: "from-slate-50 via-blue-50 to-white", icon: "Snowflake", name: "Winter" };
  }
}
