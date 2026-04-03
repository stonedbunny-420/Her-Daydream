"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import PageShell from "@/components/layout/PageShell";
import Greeting from "@/components/home/Greeting";
import IntentionCard from "@/components/home/IntentionCard";
import MoodCheckIn from "@/components/home/MoodCheckIn";
import TaskList from "@/components/home/TaskList";
import HabitRings from "@/components/home/HabitRings";
import JournalPrompt from "@/components/home/JournalPrompt";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useHydrated } from "@/hooks/useLocalStorage";
import { User } from "@/types";

export default function HomePage() {
  const [user] = useLocalStorage<User | null>("daydream:user", null);
  const hydrated = useHydrated();
  const router = useRouter();

  useEffect(() => {
    if (hydrated && !user?.onboarded) {
      router.replace("/onboarding");
    }
  }, [hydrated, user, router]);

  if (!hydrated || !user?.onboarded) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="text-2xl animate-pulse">🌸</div>
      </div>
    );
  }

  return (
    <PageShell>
      <Greeting name={user.name} />
      <IntentionCard />
      <MoodCheckIn />
      <TaskList />
      <HabitRings />
      <JournalPrompt />
    </PageShell>
  );
}
