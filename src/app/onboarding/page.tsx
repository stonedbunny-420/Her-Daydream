"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import WelcomeStep from "@/components/onboarding/WelcomeStep";
import NameStep from "@/components/onboarding/NameStep";
import SpaceStep from "@/components/onboarding/SpaceStep";
import ThemeStep from "@/components/onboarding/ThemeStep";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { User, PlanningSpace, Theme } from "@/types";

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [spaces, setSpaces] = useState<PlanningSpace[]>([]);
  const [, setUser] = useLocalStorage<User | null>("daydream:user", null);
  const router = useRouter();

  const handleComplete = (theme: Theme) => {
    setUser({
      name,
      onboarded: true,
      theme,
      spaces,
      morningTime: "08:00",
      eveningTime: "21:00",
    });
    router.push("/home");
  };

  switch (step) {
    case 0:
      return <WelcomeStep onNext={() => setStep(1)} />;
    case 1:
      return (
        <NameStep
          onNext={(n) => {
            setName(n);
            setStep(2);
          }}
          onBack={() => setStep(0)}
        />
      );
    case 2:
      return (
        <SpaceStep
          onNext={(s) => {
            setSpaces(s);
            setStep(3);
          }}
          onBack={() => setStep(1)}
        />
      );
    case 3:
      return <ThemeStep onComplete={handleComplete} onBack={() => setStep(2)} />;
    default:
      return null;
  }
}
