"use client";

import { useState } from "react";

interface AbilityCardProps {
  ability: {
    name: string;
    description: string;
    type: "breathing" | "demon" | "blood" | "technique";
    icon?: string;
  };
  theme: {
    primary: string;
    secondary: string;
    accent: string;
    glow: string;
    gradient: string;
    gradientSecondary: string;
    ringColor: string;
    ringColorStrong: string;
  };
  index: number;
}

const typeStyles = {
  breathing: {
    label: "BREATHING",
    color: "from-crimson to-ember",
    glow: "rgba(220,38,38,0.4)",
  },
  demon: {
    label: "DEMON ART",
    color: "from-rose-600 to-red-700",
    glow: "rgba(225,29,72,0.4)",
  },
  blood: {
    label: "BLOOD ART",
    color: "from-red-700 to-red-900",
    glow: "rgba(127,29,29,0.5)",
  },
  technique: {
    label: "TECHNIQUE",
    color: "from-amber-500 to-orange-500",
    glow: "rgba(245,158,11,0.4)",
  },
};

const typeIcons = {
  breathing: "🌬️",
  demon: "👁️",
  blood: "🩸",
  technique: "⚔️",
};

export function AbilityCard({ ability, theme, index }: AbilityCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const typeStyle = typeStyles[ability.type];
  const typeIcon = ability.icon || typeIcons[ability.type];

  return (
    <div
      className="relative group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="relative rounded-2xl overflow-hidden transition-all duration-500"
        style={{
          background: `linear-gradient(145deg, rgba(17,24,39,0.9), rgba(10,15,26,0.95))`,
          border: `1px solid ${theme.ringColor}`,
          boxShadow: isHovered
            ? `0 0 30px ${typeStyle.glow}, 0 10px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)`
            : `0 0 16px ${theme.ringColor}, 0 4px 20px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.03)`,
          transform: isHovered ? "translateY(-4px) scale(1.01)" : "translateY(0)",
        }}
      >
        {/* Top accent bar */}
        <div
          className="absolute top-0 left-0 right-0 h-1"
          style={{
            background: `linear-gradient(90deg, ${typeStyle.color})`,
            opacity: isHovered ? 1 : 0.6,
          }}
        />
        
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23dc2626' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />
        
        <div className="relative p-5">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                style={{
                  background: `linear-gradient(135deg, ${typeStyle.color})`,
                  boxShadow: `0 0 20px ${typeStyle.glow}`,
                }}
              >
                {typeIcon}
              </div>
              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                  {ability.name}
                </h3>
                <span
                  className="text-[10px] font-semibold tracking-widest uppercase px-2 py-0.5 rounded"
                  style={{
                    background: `linear-gradient(90deg, ${typeStyle.color})`,
                    color: "#000",
                  }}
                >
                  {typeStyle.label}
                </span>
              </div>
            </div>
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0"
              style={{
                background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
                color: "#000",
              }}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
          
          {/* Description */}
          <p className="text-zinc-300 text-sm leading-relaxed mb-4 line-clamp-3 group-hover:line-clamp-none transition-all duration-300">
            {ability.description}
          </p>
          
          {/* Bottom accent */}
          <div className="flex items-center justify-between pt-4 border-t border-zinc-800/50">
            <span className="text-[11px] text-zinc-500 font-mono">TECHNIQUE #{String(index + 1).padStart(2, "0")}</span>
            <div className="flex items-center gap-1">
              <div
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  background: `linear-gradient(90deg, ${typeStyle.color})`,
                  boxShadow: `0 0 6px ${typeStyle.glow}`,
                }}
              />
              <div
                className="w-1.5 h-1.5 rounded-full opacity-60"
                style={{
                  background: `linear-gradient(90deg, ${typeStyle.color})`,
                }}
              />
              <div
                className="w-1.5 h-1.5 rounded-full opacity-30"
                style={{
                  background: `linear-gradient(90deg, ${typeStyle.color})`,
                }}
              />
            </div>
          </div>
        </div>
        
        {/* Hover glow sweep */}
        <div
          className="absolute inset-0 shimmer rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `linear-gradient(90deg, transparent, ${typeStyle.glow}40, transparent)`,
          }}
        />
      </div>
    </div>
  );
}