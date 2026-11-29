"use client";

import { useEffect, useState } from "react";

interface StatBarProps {
  label: string;
  value: number;
  max?: number;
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
}

export function StatBar({ label, value, max = 100, theme }: StatBarProps) {
  const [animatedValue, setAnimatedValue] = useState(0);
  const percentage = Math.min((value / max) * 100, 100);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedValue(percentage);
    }, 100 + Math.random() * 300);
    return () => clearTimeout(timer);
  }, [percentage]);

  const getGlowColor = () => {
    if (percentage >= 80) return theme.ringColorStrong;
    if (percentage >= 50) return theme.ringColor;
    return "rgba(113, 113, 122, 0.3)";
  };

  return (
    <div className="group relative">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold tracking-widest uppercase text-zinc-400">
          {label}
        </span>
        <span className="text-xs font-mono tabular-nums text-amber-400">
          {Math.round(animatedValue)}%
        </span>
      </div>
      <div className="relative h-2 bg-zinc-900/50 rounded-full overflow-hidden border border-zinc-800">
        <div
          className="absolute top-0 left-0 h-full rounded-full transition-all duration-1500 ease-out"
          style={{
            width: `${animatedValue}%`,
            background: `linear-gradient(90deg, ${theme.primary}, ${theme.secondary}, ${theme.accent})`,
            boxShadow: `0 0 8px ${getGlowColor()}, 0 0 16px ${getGlowColor()}`,
          }}
        />
        {/* Shimmer overlay */}
        <div
          className="absolute inset-0 shimmer rounded-full opacity-50"
          style={{
            background: `linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)`,
          }}
        />
      </div>
      {/* Tier indicator */}
      <div className="flex items-center justify-between mt-2">
        <span className="text-[10px] text-zinc-600">E</span>
        <span className="text-[10px] text-zinc-600">D</span>
        <span className="text-[10px] text-zinc-600">C</span>
        <span className="text-[10px] text-zinc-600">B</span>
        <span className="text-[10px] text-zinc-600">A</span>
        <span className="text-[10px] text-zinc-600">S</span>
      </div>
      {/* Tier marker */}
      <div className="absolute -bottom-6 left-0 right-0 flex justify-between pointer-events-none">
        {[
          { tier: "E", min: 0 },
          { tier: "D", min: 17 },
          { tier: "C", min: 34 },
          { tier: "B", min: 51 },
          { tier: "A", min: 68 },
          { tier: "S", min: 85 },
        ].map((t) => (
          <div
            key={t.tier}
            className={`w-1 h-1 rounded-full transition-all ${
              animatedValue >= t.min
                ? `bg-gradient-to-r ${theme.gradient} ${theme.glow}`
                : "bg-zinc-800"
            }`}
          />
        ))}
      </div>
    </div>
  );
}