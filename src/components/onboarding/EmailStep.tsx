"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

interface Props {
  onNext: (email: string) => void;
  onBack: () => void;
}

export default function EmailStep({ onNext, onBack }: Props) {
  const [email, setEmail] = useState("");

  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-8 bg-cream text-center">
      <div className="animate-fade-in w-full max-w-xs">
        <div className="text-4xl mb-4">💌</div>
        <h2 className="font-heading text-2xl font-semibold text-espresso mb-2">
          Stay in the loop
        </h2>
        <p className="text-sm text-espresso/60 mb-8 font-body">
          We&apos;ll send you new templates, seasonal drops, and gentle updates.
          No spam, ever.
        </p>

        <Input
          type="email"
          placeholder="Your email address..."
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="text-center"
          autoFocus
        />

        <div className="flex gap-3 mt-8">
          <Button variant="ghost" onClick={onBack} className="flex-1">
            Back
          </Button>
          <Button
            onClick={() => onNext(email)}
            disabled={!isValid}
            className="flex-1"
          >
            Continue
          </Button>
        </div>

        <button
          onClick={() => onNext("")}
          className="mt-4 text-xs text-espresso/30 font-body hover:text-espresso/50 transition-colors"
        >
          Skip for now
        </button>
      </div>
    </div>
  );
}
