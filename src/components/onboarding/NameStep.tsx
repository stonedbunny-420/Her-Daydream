"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

interface Props {
  onNext: (name: string) => void;
  onBack: () => void;
}

export default function NameStep({ onNext, onBack }: Props) {
  const [name, setName] = useState("");

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-8 bg-cream text-center">
      <div className="animate-fade-in w-full max-w-xs">
        <div className="text-4xl mb-4">🌷</div>
        <h2 className="font-heading text-2xl font-semibold text-espresso mb-2">
          What should we call you?
        </h2>
        <p className="text-sm text-espresso/60 mb-8 font-body">
          We&apos;ll personalize your experience from the start.
        </p>

        <Input
          placeholder="Your name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="text-center"
          autoFocus
        />

        <div className="flex gap-3 mt-8">
          <Button variant="ghost" onClick={onBack} className="flex-1">
            Back
          </Button>
          <Button
            onClick={() => onNext(name)}
            disabled={!name.trim()}
            className="flex-1"
          >
            Continue
          </Button>
        </div>
      </div>
    </div>
  );
}
