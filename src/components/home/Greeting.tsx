"use client";

import { useGreeting, useFormattedDate } from "@/hooks/useGreeting";

interface Props {
  name: string;
}

export default function Greeting({ name }: Props) {
  const greeting = useGreeting(name);
  const date = useFormattedDate();

  return (
    <div className="mb-6 animate-fade-in">
      <h1 className="font-heading text-2xl font-semibold text-espresso">
        {greeting} 🌸
      </h1>
      <p className="text-xs text-espresso/50 font-body mt-1">{date}</p>
      <p className="text-sm text-espresso/60 font-body mt-1 italic">
        your day is already beautiful.
      </p>
    </div>
  );
}
