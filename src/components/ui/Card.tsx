import { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padded?: boolean;
}

export default function Card({
  padded = true,
  className = "",
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={`
        bg-cloud rounded-card shadow-soft
        ${padded ? "p-5" : ""}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}
