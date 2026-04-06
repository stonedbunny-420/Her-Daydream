"use client";

import { FlowerStage, FlowerType, FlowerColor } from "@/types";

interface FlowerSVGProps {
  type: FlowerType;
  color: FlowerColor;
  stage: FlowerStage;
  isWilting?: boolean;
  scale?: number;
  className?: string;
}

const COLOR_MAP: Record<FlowerColor, { primary: string; secondary: string; stem: string }> = {
  pink: { primary: "#FFC2D9", secondary: "#FFE5EF", stem: "#8B9A7D" },
  coral: { primary: "#FFB5A7", secondary: "#FFDDD6", stem: "#8B9A7D" },
  peach: { primary: "#FFDAB9", secondary: "#FFE8D6", stem: "#8B9A7D" },
  lilac: { primary: "#E6D5F2", secondary: "#F0E8F7", stem: "#8B9A7D" },
  mint: { primary: "#C8E6D5", secondary: "#E0F0E8", stem: "#7A8B6F" },
  gold: { primary: "#FFE5A0", secondary: "#FFF2CC", stem: "#8B9A7D" },
};

// Seed stage - just a small mound with a seed
function SeedSVG({ color }: { color: FlowerColor }) {
  return (
    <svg width="40" height="50" viewBox="0 0 40 50" fill="none">
      {/* Soil mound */}
      <ellipse cx="20" cy="45" rx="15" ry="5" fill="#8B6F5C" opacity="0.5" />
      {/* Seed */}
      <ellipse cx="20" cy="42" rx="4" ry="6" fill={COLOR_MAP[color].primary} opacity="0.8" />
    </svg>
  );
}

// Sprout stage - small stem with two leaves
function SproutSVG({ color }: { color: FlowerColor }) {
  const colors = COLOR_MAP[color];
  return (
    <svg width="40" height="60" viewBox="0 0 40 60" fill="none">
      {/* Soil */}
      <ellipse cx="20" cy="55" rx="12" ry="4" fill="#8B6F5C" opacity="0.4" />
      {/* Stem */}
      <path d="M20 55 L20 35" stroke={colors.stem} strokeWidth="2" strokeLinecap="round" />
      {/* Left leaf */}
      <path d="M20 45 Q10 40, 12 48 Q15 52, 20 45" fill={colors.stem} />
      {/* Right leaf */}
      <path d="M20 40 Q30 35, 28 43 Q25 47, 20 40" fill={colors.stem} />
    </svg>
  );
}

// Bud stage - stem with closed bud
function BudSVG({ color }: { color: FlowerColor }) {
  const colors = COLOR_MAP[color];
  return (
    <svg width="50" height="80" viewBox="0 0 50 80" fill="none">
      {/* Soil */}
      <ellipse cx="25" cy="75" rx="12" ry="4" fill="#8B6F5C" opacity="0.4" />
      {/* Stem */}
      <path d="M25 75 L25 35" stroke={colors.stem} strokeWidth="2.5" strokeLinecap="round" />
      {/* Leaves */}
      <path d="M25 60 Q12 52, 15 62 Q18 68, 25 60" fill={colors.stem} />
      <path d="M25 50 Q38 42, 35 52 Q32 58, 25 50" fill={colors.stem} />
      {/* Bud */}
      <ellipse cx="25" cy="28" rx="8" ry="12" fill={colors.primary} />
      {/* Bud sepals */}
      <path d="M17 35 Q25 25, 33 35" stroke={colors.stem} strokeWidth="2" fill="none" />
    </svg>
  );
}

// Bloom stage - flower starting to open
function BloomSVG({ color, type }: { color: FlowerColor; type: FlowerType }) {
  const colors = COLOR_MAP[color];
  
  return (
    <svg width="60" height="100" viewBox="0 0 60 100" fill="none">
      {/* Soil */}
      <ellipse cx="30" cy="95" rx="12" ry="4" fill="#8B6F5C" opacity="0.4" />
      {/* Stem */}
      <path d="M30 95 L30 45" stroke={colors.stem} strokeWidth="3" strokeLinecap="round" />
      {/* Leaves */}
      <path d="M30 80 Q15 70, 18 82 Q22 90, 30 80" fill={colors.stem} />
      <path d="M30 65 Q45 55, 42 67 Q38 75, 30 65" fill={colors.stem} />
      {/* Flower petals based on type */}
      {type === "rose" && (
        <g>
          <circle cx="30" cy="32" r="15" fill={colors.primary} />
          <circle cx="30" cy="32" r="10" fill={colors.secondary} />
          <circle cx="30" cy="32" r="5" fill={colors.primary} opacity="0.8" />
        </g>
      )}
      {type === "tulip" && (
        <g>
          <path d="M30 15 Q22 25, 20 40 Q25 45, 30 40 Q35 45, 40 40 Q38 25, 30 15" fill={colors.primary} />
          <path d="M30 20 Q26 28, 25 38" stroke={colors.secondary} strokeWidth="2" fill="none" opacity="0.5" />
        </g>
      )}
      {type === "daisy" && (
        <g>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <ellipse
              key={angle}
              cx="30"
              cy="20"
              rx="4"
              ry="10"
              fill="white"
              transform={`rotate(${angle} 30 32)`}
            />
          ))}
          <circle cx="30" cy="32" r="6" fill={colors.primary} />
        </g>
      )}
      {type === "sunflower" && (
        <g>
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
            <ellipse
              key={angle}
              cx="30"
              cy="18"
              rx="4"
              ry="12"
              fill={colors.primary}
              transform={`rotate(${angle} 30 32)`}
            />
          ))}
          <circle cx="30" cy="32" r="8" fill="#5D4E37" />
        </g>
      )}
      {type === "lavender" && (
        <g>
          {[0, 5, 10, 15, 20].map((i) => (
            <ellipse key={i} cx="30" cy={20 + i * 3} rx="5" ry="4" fill={colors.primary} opacity={1 - i * 0.1} />
          ))}
        </g>
      )}
      {type === "cherry" && (
        <g>
          {[0, 72, 144, 216, 288].map((angle) => (
            <ellipse
              key={angle}
              cx="30"
              cy="22"
              rx="5"
              ry="8"
              fill={colors.primary}
              transform={`rotate(${angle} 30 32)`}
            />
          ))}
          <circle cx="30" cy="32" r="4" fill={colors.secondary} />
        </g>
      )}
    </svg>
  );
}

// Full bloom stage - fully open flower
function FullBloomSVG({ color, type }: { color: FlowerColor; type: FlowerType }) {
  const colors = COLOR_MAP[color];
  
  return (
    <svg width="70" height="120" viewBox="0 0 70 120" fill="none">
      {/* Soil */}
      <ellipse cx="35" cy="115" rx="14" ry="4" fill="#8B6F5C" opacity="0.4" />
      {/* Stem */}
      <path d="M35 115 L35 50" stroke={colors.stem} strokeWidth="3.5" strokeLinecap="round" />
      {/* Multiple leaves */}
      <path d="M35 100 Q18 88, 22 102 Q26 112, 35 100" fill={colors.stem} />
      <path d="M35 85 Q52 73, 48 87 Q44 97, 35 85" fill={colors.stem} />
      <path d="M35 70 Q20 60, 24 72 Q28 80, 35 70" fill={colors.stem} />
      {/* Large flower */}
      {type === "rose" && (
        <g className="animate-sway" style={{ transformOrigin: "35px 35px" }}>
          {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((angle) => (
            <ellipse
              key={angle}
              cx="35"
              cy="22"
              rx="8"
              ry="14"
              fill={colors.primary}
              transform={`rotate(${angle} 35 35)`}
            />
          ))}
          <circle cx="35" cy="35" r="12" fill={colors.secondary} />
          <circle cx="35" cy="35" r="6" fill={colors.primary} opacity="0.9" />
        </g>
      )}
      {type === "tulip" && (
        <g className="animate-sway" style={{ transformOrigin: "35px 40px" }}>
          <path d="M35 10 Q20 25, 18 50 Q25 55, 35 50 Q45 55, 52 50 Q50 25, 35 10" fill={colors.primary} />
          <path d="M35 15 Q28 30, 27 45" stroke={colors.secondary} strokeWidth="3" fill="none" opacity="0.5" />
          <path d="M35 15 Q42 30, 43 45" stroke={colors.secondary} strokeWidth="3" fill="none" opacity="0.5" />
        </g>
      )}
      {type === "daisy" && (
        <g className="animate-sway" style={{ transformOrigin: "35px 35px" }}>
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
            <ellipse
              key={angle}
              cx="35"
              cy="18"
              rx="5"
              ry="14"
              fill="white"
              transform={`rotate(${angle} 35 35)`}
            />
          ))}
          <circle cx="35" cy="35" r="10" fill={colors.primary} />
        </g>
      )}
      {type === "sunflower" && (
        <g className="animate-sway" style={{ transformOrigin: "35px 35px" }}>
          {[0, 20, 40, 60, 80, 100, 120, 140, 160, 180, 200, 220, 240, 260, 280, 300, 320, 340].map((angle) => (
            <ellipse
              key={angle}
              cx="35"
              cy="12"
              rx="5"
              ry="16"
              fill={colors.primary}
              transform={`rotate(${angle} 35 35)`}
            />
          ))}
          <circle cx="35" cy="35" r="12" fill="#5D4E37" />
          <circle cx="35" cy="35" r="8" fill="#4A3F2F" />
        </g>
      )}
      {type === "lavender" && (
        <g className="animate-sway" style={{ transformOrigin: "35px 40px" }}>
          {[0, 4, 8, 12, 16, 20, 24, 28].map((i) => (
            <g key={i}>
              <ellipse cx={32 + (i % 2) * 6} cy={12 + i * 3.5} rx="6" ry="5" fill={colors.primary} opacity={1 - i * 0.05} />
            </g>
          ))}
        </g>
      )}
      {type === "cherry" && (
        <g className="animate-sway" style={{ transformOrigin: "35px 35px" }}>
          {[0, 72, 144, 216, 288].map((angle) => (
            <ellipse
              key={angle}
              cx="35"
              cy="18"
              rx="8"
              ry="14"
              fill={colors.primary}
              transform={`rotate(${angle} 35 35)`}
            />
          ))}
          <circle cx="35" cy="35" r="6" fill={colors.secondary} />
          {/* Stamen */}
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <line
              key={`stamen-${angle}`}
              x1="35"
              y1="35"
              x2={35 + Math.cos((angle * Math.PI) / 180) * 8}
              y2={35 + Math.sin((angle * Math.PI) / 180) * 8}
              stroke="#FFD700"
              strokeWidth="1"
            />
          ))}
        </g>
      )}
    </svg>
  );
}

// Tree stage - small flowering tree
function TreeSVG({ color, type }: { color: FlowerColor; type: FlowerType }) {
  const colors = COLOR_MAP[color];
  
  return (
    <svg width="90" height="150" viewBox="0 0 90 150" fill="none">
      {/* Ground shadow */}
      <ellipse cx="45" cy="145" rx="25" ry="5" fill="#8B6F5C" opacity="0.3" />
      {/* Trunk */}
      <path d="M40 145 L40 80 Q40 70, 45 65 Q50 70, 50 80 L50 145" fill="#8B6F5C" />
      {/* Tree crown */}
      <ellipse cx="45" cy="55" rx="35" ry="40" fill={colors.stem} opacity="0.9" />
      {/* Flowers on tree */}
      {type === "cherry" ? (
        <>
          {[
            { x: 25, y: 35 }, { x: 45, y: 25 }, { x: 65, y: 35 },
            { x: 30, y: 55 }, { x: 50, y: 45 }, { x: 60, y: 55 },
            { x: 35, y: 70 }, { x: 55, y: 70 },
          ].map((pos, i) => (
            <g key={i} className="animate-sway" style={{ animationDelay: `${i * 0.2}s` }}>
              {[0, 72, 144, 216, 288].map((angle) => (
                <ellipse
                  key={angle}
                  cx={pos.x}
                  cy={pos.y - 5}
                  rx="3"
                  ry="5"
                  fill={colors.primary}
                  transform={`rotate(${angle} ${pos.x} ${pos.y})`}
                  opacity="0.9"
                />
              ))}
              <circle cx={pos.x} cy={pos.y} r="2" fill={colors.secondary} />
            </g>
          ))}
        </>
      ) : (
        <>
          {[
            { x: 25, y: 40 }, { x: 45, y: 30 }, { x: 65, y: 40 },
            { x: 30, y: 60 }, { x: 55, y: 55 }, { x: 40, y: 75 },
          ].map((pos, i) => (
            <circle
              key={i}
              cx={pos.x}
              cy={pos.y}
              r="8"
              fill={colors.primary}
              opacity="0.85"
              className="animate-sway"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </>
      )}
    </svg>
  );
}

export default function FlowerSVG({ type, color, stage, isWilting, scale = 1, className = "" }: FlowerSVGProps) {
  const wiltStyle = isWilting ? "opacity-50 grayscale" : "";
  const scaleStyle = { transform: `scale(${scale})`, transformOrigin: "bottom center" };
  
  return (
    <div className={`inline-block ${wiltStyle} ${className} ${isWilting ? "animate-wilt" : "animate-grow"}`} style={scaleStyle}>
      {stage === "seed" && <SeedSVG color={color} />}
      {stage === "sprout" && <SproutSVG color={color} />}
      {stage === "bud" && <BudSVG color={color} />}
      {stage === "bloom" && <BloomSVG color={color} type={type} />}
      {stage === "full" && <FullBloomSVG color={color} type={type} />}
      {stage === "tree" && <TreeSVG color={color} type={type} />}
    </div>
  );
}
