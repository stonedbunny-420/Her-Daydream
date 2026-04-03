"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import WelcomeStep from "@/components/onboarding/WelcomeStep";
import NameStep from "@/components/onboarding/NameStep";
import SpaceStep from "@/components/onboarding/SpaceStep";
import ThemeStep from "@/components/onboarding/ThemeStep";
import EmailStep from "@/components/onboarding/EmailStep";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { User, PlanningSpace, Theme } from "@/types";

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [spaces, setSpaces] = useState<PlanningSpace[]>([]);
  const [, setUser] = useLocalStorage<User | null>("daydream:user", null);
  const [, setEmails] = useLocalStorage<string[]>("daydream:collected-emails", []);
  const router = useRouter();

  const handleComplete = (theme: Theme) => {
    setUser({
      name,
      email,
      onboarded: true,
      theme,
      spaces,
      morningTime: "08:00",
      eveningTime: "21:00",
      resetMode: "normal",
      isPremium: false,
    });
    // Store email for collection
    if (email) {
      setEmails((prev) => {
        if (prev.includes(email)) return prev;
        return [...prev, email];
      });
    }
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
        <EmailStep
          onNext={(e) => {
            setEmail(e);
            setStep(3);
          }}
          onBack={() => setStep(1)}
        />
      );
    case 3:
      return (
        <SpaceStep
          onNext={(s) => {
            setSpaces(s);
            setStep(4);
          }}
          onBack={() => setStep(2)}
        />
      );
    case 4:
      return <ThemeStep onComplete={handleComplete} onBack={() => setStep(3)} />;
    default:
      return null;
  }
}
