"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  Home,
  Calendar,
  Sparkles,
  BookHeart,
  MoreHorizontal,
  Flower2,
  BookOpen,
  Film,
  GraduationCap,
  Target,
  SprayCan,
  StickyNote,
  Timer,
  Shield,
  BarChart3,
  X,
} from "lucide-react";

const mainTabs = [
  { href: "/home", icon: Home, label: "Home" },
  { href: "/planner", icon: Calendar, label: "Planner" },
  { href: "/rituals", icon: Sparkles, label: "Rituals" },
  { href: "/journal", icon: BookHeart, label: "Journal" },
];

const moreTabs = [
  { href: "/garden", icon: Flower2, label: "Garden" },
  { href: "/notes", icon: StickyNote, label: "Notes" },
  { href: "/pomodoro", icon: Timer, label: "Focus" },
  { href: "/insights", icon: BarChart3, label: "Insights" },
  { href: "/vault", icon: Shield, label: "Vault" },
  { href: "/books", icon: BookOpen, label: "Books" },
  { href: "/movies", icon: Film, label: "Movies" },
  { href: "/classes", icon: GraduationCap, label: "Classes" },
  { href: "/goals", icon: Target, label: "Goals" },
  { href: "/cleaning", icon: SprayCan, label: "Cleaning" },
];

export default function BottomNav() {
  const pathname = usePathname();
  const [showMore, setShowMore] = useState(false);
  const isMoreActive = moreTabs.some((t) => pathname === t.href);

  return (
    <>
      {/* More menu overlay */}
      {showMore && (
        <div className="fixed inset-0 z-40" onClick={() => setShowMore(false)}>
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
          <div className="absolute bottom-16 left-0 right-0 z-50">
            <div className="max-w-[430px] mx-auto px-4 pb-2">
              <div className="bg-card/98 backdrop-blur-md rounded-xl shadow-lg border border-border p-4">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-xs text-muted-foreground font-body">
                    More features
                  </p>
                  <button
                    onClick={() => setShowMore(false)}
                    className="p-1 rounded-lg hover:bg-muted transition-colors"
                  >
                    <X className="w-4 h-4 text-muted-foreground" />
                  </button>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {moreTabs.map((tab) => {
                    const isActive = pathname === tab.href;
                    const Icon = tab.icon;
                    return (
                      <Link
                        key={tab.href}
                        href={tab.href}
                        onClick={() => setShowMore(false)}
                        className={`
                          flex flex-col items-center gap-1.5 px-2 py-3 rounded-xl
                          transition-all duration-200
                          ${isActive ? "bg-primary/20" : "hover:bg-muted"}
                        `}
                      >
                        <Icon className={`w-5 h-5 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
                        <span
                          className={`text-[9px] font-body ${
                            isActive
                              ? "text-foreground font-medium"
                              : "text-muted-foreground"
                          }`}
                        >
                          {tab.label}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <nav className="fixed bottom-0 left-0 right-0 z-50">
        <div className="max-w-[430px] mx-auto bg-card/95 backdrop-blur-md border-t border-border shadow-lg">
          <div className="flex items-center justify-around py-2 px-2">
            {mainTabs.map((tab) => {
              const isActive = pathname === tab.href;
              const Icon = tab.icon;
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  className={`
                    flex flex-col items-center gap-0.5 px-4 py-2 rounded-xl
                    transition-all duration-200
                    ${isActive ? "bg-primary/20" : "hover:bg-muted"}
                  `}
                >
                  <Icon className={`w-5 h-5 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
                  <span
                    className={`text-[10px] font-body ${
                      isActive
                        ? "text-foreground font-medium"
                        : "text-muted-foreground"
                    }`}
                  >
                    {tab.label}
                  </span>
                </Link>
              );
            })}
            {/* More button */}
            <button
              onClick={() => setShowMore(!showMore)}
              className={`
                flex flex-col items-center gap-0.5 px-4 py-2 rounded-xl
                transition-all duration-200
                ${isMoreActive || showMore ? "bg-primary/20" : "hover:bg-muted"}
              `}
            >
              <MoreHorizontal className={`w-5 h-5 ${isMoreActive || showMore ? "text-primary" : "text-muted-foreground"}`} />
              <span
                className={`text-[10px] font-body ${
                  isMoreActive || showMore
                    ? "text-foreground font-medium"
                    : "text-muted-foreground"
                }`}
              >
                More
              </span>
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
