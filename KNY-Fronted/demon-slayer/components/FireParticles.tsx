"use client";

import { useMemo } from "react";

interface FireParticlesProps {
  color?: "crimson" | "deep-red" | "ember" | "amber";
  count?: number;
}

function seededRandom(seed: number) {
  // Deterministic pseudo-random generator (LCG) so server and client match.
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0xffffffff;
  };
}

function generateParticles(count: number, color: string) {
  const colorMap = {
    crimson: ["#fecaca", "#fca5a5", "#ef4444", "#dc2626", "#b91c1c"],
    "deep-red": ["#fca5a5", "#ef4444", "#dc2626", "#b91c1c", "#7f1d1d"],
    ember: ["#fed7aa", "#fdba74", "#fb923c", "#f97316", "#ea580c"],
    amber: ["#fef3c7", "#fde68a", "#fcd34d", "#fbbf24", "#f59e0b"],
  };

  const colors = colorMap[color as keyof typeof colorMap] || colorMap.crimson;

  return Array.from({ length: count }, (_, i) => {
    const rand = seededRandom(i * 997 + color.length * 31 + count);
    return {
      id: i,
      left: rand() * 100,
      bottom: -10 - rand() * 20,
      size: 2 + rand() * 6,
      delay: rand() * 8,
      duration: 4 + rand() * 4,
      opacity: 0.3 + rand() * 0.5,
      color: colors[Math.floor(rand() * colors.length)],
    };
  });
}

export function FireParticles({ color = "crimson", count = 30 }: FireParticlesProps) {
  const particles = useMemo(() => generateParticles(count, color), [count, color]);

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden"
      aria-hidden="true"
      style={{ zIndex: 1 }}
    >
      {particles.map((p) => (
        <div
          key={p.id}
          className="fire-particle absolute rounded-full"
          style={{
            left: `${p.left}%`,
            bottom: `${p.bottom}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: p.color,
            opacity: p.opacity,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            filter: "blur(0.5px)",
            boxShadow: `0 0 ${p.size * 2}px ${p.color}, 0 0 ${p.size * 4}px ${p.color}`,
          }}
        />
      ))}
    </div>
  );
}