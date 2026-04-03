"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useHydrated } from "@/hooks/useLocalStorage";

export default function RootPage() {
  const hydrated = useHydrated();
  const router = useRouter();

  useEffect(() => {
    if (!hydrated) return;
    try {
      const stored = localStorage.getItem("daydream:user");
      if (stored) {
        const user = JSON.parse(stored);
        if (user?.onboarded) {
          router.replace("/home");
          return;
        }
      }
    } catch {
      // ignore
    }
    router.replace("/onboarding");
  }, [hydrated, router]);

  return (
    <div className="min-h-screen bg-gradient-morning flex flex-col items-center justify-center">
      <div className="animate-pulse text-4xl mb-4">🌸</div>
      <p className="font-heading text-xl text-espresso/60">Daydream</p>
    </div>
  );
}
