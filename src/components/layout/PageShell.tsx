"use client";

import BottomNav from "./BottomNav";

interface PageShellProps {
  children: React.ReactNode;
  className?: string;
  showNav?: boolean;
}

export default function PageShell({
  children,
  className = "",
  showNav = true,
}: PageShellProps) {
  return (
    <div className="min-h-screen bg-cream">
      <main
        className={`
          max-w-[430px] mx-auto px-5 pt-6
          ${showNav ? "pb-24" : "pb-6"}
          ${className}
        `}
      >
        {children}
      </main>
      {showNav && <BottomNav />}
    </div>
  );
}
