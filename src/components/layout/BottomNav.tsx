"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

const mainTabs = [
  { href: "/home", icon: "🏠", label: "Home" },
  { href: "/planner", icon: "📋", label: "Planner" },
  { href: "/rituals", icon: "🌿", label: "Rituals" },
  { href: "/journal", icon: "📓", label: "Journal" },
];

const moreTabs = [
  { href: "/garden", icon: "🌸", label: "Garden" },
  { href: "/books", icon: "📖", label: "Books" },
  { href: "/movies", icon: "🎬", label: "Movies" },
  { href: "/classes", icon: "📚", label: "Classes" },
  { href: "/goals", icon: "🎯", label: "Goals" },
  { href: "/cleaning", icon: "🧹", label: "Cleaning" },
  { href: "/club", icon: "💌", label: "Club" },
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
          <div className="absolute bottom-16 left-0 right-0 z-50">
            <div className="max-w-[430px] mx-auto px-4 pb-2">
              <div className="bg-cloud/98 backdrop-blur-md rounded-card-lg shadow-lifted border border-petal/20 p-4">
                <p className="text-xs text-espresso/40 font-body mb-3 text-center">
                  More features
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {moreTabs.map((tab) => {
                    const isActive = pathname === tab.href;
                    return (
                      <Link
                        key={tab.href}
                        href={tab.href}
                        onClick={() => setShowMore(false)}
                        className={`
                          flex flex-col items-center gap-1 px-3 py-3 rounded-card
                          transition-all duration-200
                          ${isActive ? "bg-petal/40" : "hover:bg-petal/20"}
                        `}
                      >
                        <span className="text-xl">{tab.icon}</span>
                        <span
                          className={`text-[10px] font-body ${
                            isActive
                              ? "text-espresso font-medium"
                              : "text-espresso/50"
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
        <div className="max-w-[430px] mx-auto bg-cloud/95 backdrop-blur-md border-t border-petal/40 shadow-lifted">
          <div className="flex items-center justify-around py-2 px-2">
            {mainTabs.map((tab) => {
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
                      isActive
                        ? "text-espresso font-medium"
                        : "text-espresso/50"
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
                flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-card
                transition-all duration-200
                ${isMoreActive || showMore ? "bg-petal/40" : "hover:bg-petal/20"}
              `}
            >
              <span className="text-lg">✧</span>
              <span
                className={`text-[10px] font-body ${
                  isMoreActive || showMore
                    ? "text-espresso font-medium"
                    : "text-espresso/50"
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
