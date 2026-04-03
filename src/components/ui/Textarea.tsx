"use client";

import { TextareaHTMLAttributes } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export default function Textarea({
  label,
  className = "",
  ...props
}: TextareaProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-xs font-medium text-espresso/60 mb-1.5 font-body">
          {label}
        </label>
      )}
      <textarea
        className={`
          w-full bg-cream border-none rounded-card px-4 py-3
          font-body text-espresso text-sm resize-none
          placeholder:text-rose/40 placeholder:italic
          focus:ring-2 focus:ring-rose/30 transition-all duration-200
          ${className}
        `}
        {...props}
      />
    </div>
  );
}
