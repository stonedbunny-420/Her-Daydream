"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import { DEFAULT_SPACES, PlanningSpace } from "@/types";

interface Props {
  onNext: (spaces: PlanningSpace[]) => void;
  onBack: () => void;
}

export default function SpaceStep({ onNext, onBack }: Props) {
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const selectedSpaces = DEFAULT_SPACES.filter((s) => selected.includes(s.id));

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-8 bg-cream text-center">
      <div className="animate-fade-in w-full max-w-xs">
        <div className="text-4xl mb-4">✨</div>
        <h2 className="font-heading text-2xl font-semibold text-espresso mb-2">
          Choose your spaces
        </h2>
        <p className="text-sm text-espresso/60 mb-8 font-body">
          Pick 1-3 life areas to organize. You can always add more later.
        </p>

        <div className="space-y-3 mb-8">
          {DEFAULT_SPACES.map((space) => {
            const isSelected = selected.includes(space.id);
            return (
              <button
                key={space.id}
                onClick={() => toggle(space.id)}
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
                <span className="text-xl">{space.icon}</span>
                <span className="text-espresso">{space.name}</span>
                {isSelected && (
                  <span className="ml-auto text-rose text-xs">selected</span>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex gap-3">
          <Button variant="ghost" onClick={onBack} className="flex-1">
            Back
          </Button>
          <Button
            onClick={() => onNext(selectedSpaces)}
            disabled={selected.length === 0}
            className="flex-1"
          >
            Continue
          </Button>
        </div>
      </div>
    </div>
  );
}
