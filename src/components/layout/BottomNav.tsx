"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

const tabs = [
  { href: "/home", icon: "🏠", label: "Home" },
  { href: "/planner", icon: "📋", label: "Planner" },
  { href: "/rituals", icon: "🌿", label: "Rituals" },
  { href: "/journal", icon: "📓", label: "Journal" },
  { href: "/club", icon: "💌", label: "Club" },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50">
      <div className="max-w-[430px] mx-auto bg-cloud/95 backdrop-blur-md border-t border-petal/40 shadow-lifted">
        <div className="flex items-center justify-around py-2 px-2">
          {tabs.map((tab) => {
            const isActive = pathname === tab.href;
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`
                  flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-card
                  transition-all duration-200
                  ${isActive ? "bg-petal/40" : "hover:bg-petal/20"}
                `}
              >
                <span className="text-lg">{tab.icon}</span>
                <span
                  className={`text-[10px] font-body ${
                    isActive ? "text-espresso font-medium" : "text-espresso/50"
                  }`}
                >
                  {tab.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
