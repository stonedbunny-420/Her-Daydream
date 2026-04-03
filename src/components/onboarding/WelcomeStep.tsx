"use client";

import Button from "@/components/ui/Button";

interface Props {
  onNext: () => void;
}

export default function WelcomeStep({ onNext }: Props) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-8 bg-gradient-morning text-center">
      <div className="animate-fade-in">
        <div className="text-6xl mb-6">🌸</div>
        <h1 className="font-heading text-4xl font-semibold text-espresso mb-3">
          Daydream
        </h1>
        <p className="font-heading text-lg text-espresso/70 italic mb-2">
          Your softest, most organized life
        </p>
        <p className="font-heading text-base text-espresso/50 mb-12">
          one gentle day at a time
        </p>
      </div>

      <div className="animate-slide-up w-full max-w-xs" style={{ animationDelay: "0.3s" }}>
        <p className="text-sm text-espresso/60 mb-8 font-body">
          Welcome to your Daydream, love.
        </p>
        <Button fullWidth onClick={onNext}>
          Begin
        </Button>
      </div>
    </div>
  );
}
