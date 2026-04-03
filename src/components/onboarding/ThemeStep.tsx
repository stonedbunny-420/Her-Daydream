"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import { Theme } from "@/types";

interface Props {
  onComplete: (theme: Theme) => void;
  onBack: () => void;
}

const themes: { id: Theme; name: string; colors: string[]; icon: string }[] = [
  {
    id: "petal",
    name: "Blush",
    colors: ["bg-petal", "bg-rose", "bg-cloud"],
    icon: "🌸",
  },
  {
    id: "sage",
    name: "Sage",
    colors: ["bg-sage", "bg-sage/60", "bg-cloud"],
    icon: "🌿",
  },
  {
    id: "lavender",
    name: "Lavender",
    colors: ["bg-lavender", "bg-lavender/60", "bg-cloud"],
    icon: "💜",
  },
  {
    id: "latte",
    name: "Latte",
    colors: ["bg-amber", "bg-amber/60", "bg-cream"],
    icon: "☕",
  },
  {
    id: "sky",
    name: "Cloud",
    colors: ["bg-blue-200", "bg-blue-100", "bg-cloud"],
    icon: "☁️",
  },
];

export default function ThemeStep({ onComplete, onBack }: Props) {
  const [selected, setSelected] = useState<Theme>("petal");

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-8 bg-cream text-center">
      <div className="animate-fade-in w-full max-w-xs">
        <div className="text-4xl mb-4">🎨</div>
        <h2 className="font-heading text-2xl font-semibold text-espresso mb-2">
          Choose your aesthetic
        </h2>
        <p className="text-sm text-espresso/60 mb-8 font-body">
          This sets the mood for your Daydream.
        </p>

        <div className="space-y-3 mb-8">
          {themes.map((theme) => {
            const isSelected = selected === theme.id;
            return (
              <button
                key={theme.id}
                onClick={() => setSelected(theme.id)}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-card
                  transition-all duration-200 text-left font-body text-sm
                  ${
                    isSelected
                      ? "bg-petal/50 shadow-soft ring-2 ring-rose/30"
                      : "bg-cloud shadow-soft hover:bg-petal/20"
                  }
                `}
              >
                <span className="text-xl">{theme.icon}</span>
                <span className="text-espresso flex-1">{theme.name}</span>
                <div className="flex gap-1">
                  {theme.colors.map((c, i) => (
                    <div
                      key={i}
                      className={`w-5 h-5 rounded-full ${c} border border-espresso/10`}
                    />
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex gap-3">
          <Button variant="ghost" onClick={onBack} className="flex-1">
            Back
          </Button>
          <Button onClick={() => onComplete(selected)} className="flex-1">
            Start Dreaming
          </Button>
        </div>
      </div>
    </div>
  );
}
