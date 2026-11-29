"use client";

import { useMemo } from "react";

interface EmberParticlesProps {
  color?: "crimson" | "ember" | "amber" | "rose";
  count?: number;
}

function seededRandom(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0xffffffff;
  };
}

function generateEmbers(count: number, color: string) {
  const colorMap = {
    crimson: ["#fecaca", "#fca5a5", "#ef4444", "#dc2626"],
    ember: ["#fed7aa", "#fdba74", "#fb923c", "#f97316", "#ea580c"],
    amber: ["#fef3c7", "#fde68a", "#fcd34d", "#fbbf24", "#f59e0b"],
    rose: ["#fce7f3", "#fbcfe8", "#f9a8d4", "#f472b6", "#ec4899"],
  };

  const colors = colorMap[color as keyof typeof colorMap] || colorMap.ember;

  return Array.from({ length: count }, (_, i) => {
    const rand = seededRandom(i * 1009 + color.length * 37 + count);
    return {
      id: i,
      left: 10 + rand() * 80,
      size: 3 + rand() * 5,
      delay: rand() * 6,
      duration: 6 + rand() * 6,
      opacity: 0.2 + rand() * 0.4,
      color: colors[Math.floor(rand() * colors.length)],
      drift: -50 + rand() * 100,
    };
  });
}

export function EmberParticles({ color = "ember", count = 20 }: EmberParticlesProps) {
  const embers = useMemo(() => generateEmbers(count, color), [count, color]);

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden"
      aria-hidden="true"
      style={{ zIndex: 1 }}
    >
      {embers.map((e) => (
        <div
          key={e.id}
          className="ember-particle absolute rounded-full"
          style={{
            left: `${e.left}%`,
            bottom: "-10%",
            width: `${e.size}px`,
            height: `${e.size}px`,
            background: `radial-gradient(circle at 30% 30%, ${e.color}, ${e.color}dd 60%, transparent)`,
            opacity: e.opacity,
            animationDelay: `${e.delay}s`,
            animationDuration: `${e.duration}s`,
            filter: "blur(0.3px)",
            transform: `translateX(${e.drift}px)`,
            boxShadow: `0 0 ${e.size * 3}px ${e.color}, 0 0 ${e.size * 6}px ${e.color}80`,
          }}
        />
      ))}
    </div>
  );
}