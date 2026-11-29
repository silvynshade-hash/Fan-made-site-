"use client";

import { useEffect, useState } from "react";

interface AbilityIconProps {
  name: string;
  index: number;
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
  delayed?: boolean;
}

const abilityIcons: Record<string, string> = {
  "Water Breathing": "💧",
  "Hinokami Kagura": "🔥",
  "Total Concentration": "🧘",
  "Enhanced Smell": "👃",
  "Sun Breathing": "☀️",
  "Demon Slayer Mark": "👁️",
  "Flame Breathing": "🔥",
  "Thunder Breathing": "⚡",
  "Wind Breathing": "💨",
  "Stone Breathing": "🗿",
  "Mist Breathing": "🌫️",
  "Love Breathing": "❤️",
  "Serpent Breathing": "🐍",
  "Insect Breathing": "🦋",
  "Sound Breathing": "🎵",
  "Beast Breathing": "🦁",
  "Blood Demon Art": "🩸",
  "Regeneration": "💚",
  "Immense Strength": "💪",
  "Immense Speed": "⚡",
};

export function AbilityIcon({ name, index, theme, delayed = false }: AbilityIconProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delayed ? 300 + index * 100 : index * 100);
    return () => clearTimeout(timer);
  }, [index, delayed]);

  const icon = abilityIcons[name] || "⚔️";

  return (
    <div
      className="relative group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`relative w-14 h-14 rounded-xl flex items-center justify-center text-2xl transition-all duration-500 ${
          isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
        } ${isHovered ? "scale-110" : ""}`}
        style={{
          background: `linear-gradient(135deg, rgba(220,38,38,0.2), rgba(234,88,12,0.1))`,
          border: `1px solid ${theme.ringColor}`,
          boxShadow: isHovered
            ? `0 0 20px ${theme.ringColorStrong}, 0 0 40px ${theme.ringColor}, inset 0 0 20px ${theme.ringColor}`
            : `0 0 8px ${theme.ringColor}, inset 0 0 8px ${theme.ringColor}`,
        }}
      >
        <span aria-hidden="true">{icon}</span>
        {/* Glow ring */}
        <div
          className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            boxShadow: `0 0 16px ${theme.ringColorStrong}, 0 0 32px ${theme.ringColor}`,
          }}
        />
      </div>
      
      {/* Tooltip */}
      <div
        className={`absolute left-full ml-4 top-1/2 -translate-y-1/2 whitespace-nowrap px-3 py-2 rounded-lg text-xs font-medium pointer-events-none transition-all duration-300 ${
          isHovered ? "opacity-100 translate-x-2" : "opacity-0 translate-x-0"
        }`}
        style={{
          background: `linear-gradient(135deg, rgba(17,24,39,0.95), rgba(10,15,26,0.95))`,
          border: `1px solid ${theme.ringColor}`,
          boxShadow: `0 0 20px ${theme.ringColor}`,
          color: "#fecaca",
        }}
      >
        {name}
      </div>
      
      {/* Index number */}
      <div className="absolute -right-2 -top-2 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono font-bold opacity-30 group-hover:opacity-100 transition-opacity"
        style={{
          background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
          color: "#000",
        }}
      >
        {index + 1}
      </div>
    </div>
  );
}