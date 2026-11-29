import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { readCharacters } from "@/lib/data";
import { FireParticles } from "@/components/FireParticles";
import { EmberParticles } from "@/components/EmberParticles";
import { StatBar } from "@/components/StatBar";
import { AbilityIcon } from "@/components/AbilityIcon";
import { AbilityCard } from "@/components/AbilityCard";

interface CharacterData {
  id: string;
  name: string;
  slug: string;
  intro: string;
  status: "draft" | "published";
  image: string;
  breathingStyle?: string;
  rank?: string;
  affiliation?: string;
  birthday?: string;
  age?: string;
  height?: string;
  weapon?: string;
  abilities?: string[];
  stats?: {
    strength: number;
    speed: number;
    endurance: number;
    technique: number;
    intelligence: number;
    breathing: number;
  };
  specialAbilities?: Array<{
    name: string;
    description: string;
    type: "breathing" | "demon" | "blood" | "technique";
    icon?: string;
  }>;
  weapons?: Array<{
    name: string;
    description: string;
    type: string;
    image?: string;
  }>;
  image1?: string;
  image2?: string;
  image3?: string;
}

function getCharacterTheme(character: CharacterData) {
  const name = character.name.toLowerCase();
  const intro = character.intro.toLowerCase();
  
  // Fire-themed characters (Tanjiro - Hinokami Kagura, Rengoku, etc.)
  if (
    name.includes("tanjiro") ||
    name.includes("rengoku") ||
    intro.includes("hinokami") ||
    intro.includes("flame breathing") ||
    intro.includes("fire breathing") ||
    intro.includes("sun breathing")
  ) {
    return "fire";
  }
  
  // Water-themed characters
  if (
    name.includes("giyu") ||
    name.includes("tomioka") ||
    intro.includes("water breathing")
  ) {
    return "water";
  }
  
  // Thunder-themed characters
  if (
    name.includes("zenitsu") ||
    intro.includes("thunder breathing")
  ) {
    return "thunder";
  }
  
  // Wind-themed characters
  if (
    name.includes("sanemi") ||
    intro.includes("wind breathing")
  ) {
    return "wind";
  }
  
  // Stone/earth-themed characters
  if (
    name.includes("gyomei") ||
    intro.includes("stone breathing")
  ) {
    return "stone";
  }
  
  // Mist-themed characters
  if (
    name.includes("muichiro") ||
    intro.includes("mist breathing")
  ) {
    return "mist";
  }
  
  // Love-themed characters
  if (
    name.includes("mitsuri") ||
    intro.includes("love breathing")
  ) {
    return "love";
  }
  
  // Serpent-themed characters
  if (
    name.includes("obanai") ||
    intro.includes("serpent breathing")
  ) {
    return "serpent";
  }
  
  // Insect-themed characters
  if (
    name.includes("shinobu") ||
    name.includes("kocho") ||
    intro.includes("insect breathing")
  ) {
    return "insect";
  }
  
  // Sound-themed characters
  if (
    name.includes("tengen") ||
    name.includes("uzui") ||
    intro.includes("sound breathing")
  ) {
    return "sound";
  }
  
  // Demon characters
  if (
    name.includes("nezuko") ||
    name.includes("muzan") ||
    name.includes("doma") ||
    name.includes("akaza") ||
    name.includes("kokushibo") ||
    intro.includes("demon") && !intro.includes("demon slayer")
  ) {
    return "demon";
  }
  
  return "default";
}

function getThemeStyles(theme: string) {
  const themes = {
    fire: {
      primary: "crimson",
      secondary: "ember",
      accent: "amber",
      glow: "glow-crimson",
      glowText: "glow-crimson-text",
      gradient: "gradient-crimson",
      gradientSecondary: "gradient-ember",
      particles: "fire",
      ringColor: "rgba(220, 38, 38, 0.4)",
      ringColorStrong: "rgba(220, 38, 38, 0.6)",
      bgGradient: "radial-gradient(ellipse at center top, rgba(220,38,38,0.15), transparent 60%), radial-gradient(ellipse at right center, rgba(234,88,12,0.1), transparent 50%)",
    },
    water: {
      primary: "blue-500",
      secondary: "cyan-400",
      accent: "blue-300",
      glow: "glow-blue",
      glowText: "glow-blue-text",
      gradient: "gradient-blue",
      gradientSecondary: "gradient-cyan",
      particles: "water",
      ringColor: "rgba(59, 130, 246, 0.4)",
      ringColorStrong: "rgba(59, 130, 246, 0.6)",
      bgGradient: "radial-gradient(ellipse at center top, rgba(59,130,246,0.15), transparent 60%), radial-gradient(ellipse at right center, rgba(34,211,238,0.1), transparent 50%)",
    },
    thunder: {
      primary: "yellow-500",
      secondary: "amber-400",
      accent: "yellow-300",
      glow: "glow-yellow",
      glowText: "glow-yellow-text",
      gradient: "gradient-yellow",
      gradientSecondary: "gradient-amber",
      particles: "thunder",
      ringColor: "rgba(234, 179, 8, 0.4)",
      ringColorStrong: "rgba(234, 179, 8, 0.6)",
      bgGradient: "radial-gradient(ellipse at center top, rgba(234,179,8,0.15), transparent 60%), radial-gradient(ellipse at right center, rgba(251,191,36,0.1), transparent 50%)",
    },
    wind: {
      primary: "green-400",
      secondary: "emerald-300",
      accent: "lime-300",
      glow: "glow-green",
      glowText: "glow-green-text",
      gradient: "gradient-green",
      gradientSecondary: "gradient-emerald",
      particles: "wind",
      ringColor: "rgba(74, 222, 128, 0.4)",
      ringColorStrong: "rgba(74, 222, 128, 0.6)",
      bgGradient: "radial-gradient(ellipse at center top, rgba(74,222,128,0.15), transparent 60%), radial-gradient(ellipse at right center, rgba(110,231,183,0.1), transparent 50%)",
    },
    stone: {
      primary: "stone-500",
      secondary: "stone-400",
      accent: "stone-300",
      glow: "glow-stone",
      glowText: "glow-stone-text",
      gradient: "gradient-stone",
      gradientSecondary: "gradient-stone-light",
      particles: "stone",
      ringColor: "rgba(120, 113, 108, 0.4)",
      ringColorStrong: "rgba(120, 113, 108, 0.6)",
      bgGradient: "radial-gradient(ellipse at center top, rgba(120,113,108,0.15), transparent 60%), radial-gradient(ellipse at right center, rgba(168,162,158,0.1), transparent 50%)",
    },
    mist: {
      primary: "purple-500",
      secondary: "violet-400",
      accent: "purple-300",
      glow: "glow-purple",
      glowText: "glow-purple-text",
      gradient: "gradient-purple",
      gradientSecondary: "gradient-violet",
      particles: "mist",
      ringColor: "rgba(168, 85, 247, 0.4)",
      ringColorStrong: "rgba(168, 85, 247, 0.6)",
      bgGradient: "radial-gradient(ellipse at center top, rgba(168,85,247,0.15), transparent 60%), radial-gradient(ellipse at right center, rgba(196,181,253,0.1), transparent 50%)",
    },
    love: {
      primary: "pink-500",
      secondary: "rose-400",
      accent: "pink-300",
      glow: "glow-pink",
      glowText: "glow-pink-text",
      gradient: "gradient-pink",
      gradientSecondary: "gradient-rose",
      particles: "love",
      ringColor: "rgba(236, 72, 153, 0.4)",
      ringColorStrong: "rgba(236, 72, 153, 0.6)",
      bgGradient: "radial-gradient(ellipse at center top, rgba(236,72,153,0.15), transparent 60%), radial-gradient(ellipse at right center, rgba(251,113,133,0.1), transparent 50%)",
    },
    serpent: {
      primary: "orange-500",
      secondary: "amber-500",
      accent: "orange-300",
      glow: "glow-orange",
      glowText: "glow-orange-text",
      gradient: "gradient-orange",
      gradientSecondary: "gradient-amber",
      particles: "serpent",
      ringColor: "rgba(249, 115, 22, 0.4)",
      ringColorStrong: "rgba(249, 115, 22, 0.6)",
      bgGradient: "radial-gradient(ellipse at center top, rgba(249,115,22,0.15), transparent 60%), radial-gradient(ellipse at right center, rgba(251,146,60,0.1), transparent 50%)",
    },
    insect: {
      primary: "teal-500",
      secondary: "cyan-400",
      accent: "teal-300",
      glow: "glow-teal",
      glowText: "glow-teal-text",
      gradient: "gradient-teal",
      gradientSecondary: "gradient-cyan",
      particles: "insect",
      ringColor: "rgba(20, 184, 166, 0.4)",
      ringColorStrong: "rgba(20, 184, 166, 0.6)",
      bgGradient: "radial-gradient(ellipse at center top, rgba(20,184,166,0.15), transparent 60%), radial-gradient(ellipse at right center, rgba(34,211,238,0.1), transparent 50%)",
    },
    sound: {
      primary: "fuchsia-500",
      secondary: "pink-400",
      accent: "fuchsia-300",
      glow: "glow-fuchsia",
      glowText: "glow-fuchsia-text",
      gradient: "gradient-fuchsia",
      gradientSecondary: "gradient-pink",
      particles: "sound",
      ringColor: "rgba(217, 70, 239, 0.4)",
      ringColorStrong: "rgba(217, 70, 239, 0.6)",
      bgGradient: "radial-gradient(ellipse at center top, rgba(217,70,239,0.15), transparent 60%), radial-gradient(ellipse at right center, rgba(244,114,182,0.1), transparent 50%)",
    },
    demon: {
      primary: "red-600",
      secondary: "rose-600",
      accent: "red-400",
      glow: "glow-crimson",
      glowText: "glow-crimson-text",
      gradient: "gradient-crimson",
      gradientSecondary: "gradient-rose",
      particles: "demon",
      ringColor: "rgba(220, 38, 38, 0.5)",
      ringColorStrong: "rgba(220, 38, 38, 0.7)",
      bgGradient: "radial-gradient(ellipse at center top, rgba(127,29,29,0.2), transparent 60%), radial-gradient(ellipse at right center, rgba(220,38,38,0.15), transparent 50%)",
    },
    default: {
      primary: "crimson",
      secondary: "ember",
      accent: "amber",
      glow: "glow-crimson",
      glowText: "glow-crimson-text",
      gradient: "gradient-crimson",
      gradientSecondary: "gradient-ember",
      particles: "default",
      ringColor: "rgba(220, 38, 38, 0.3)",
      ringColorStrong: "rgba(220, 38, 38, 0.5)",
      bgGradient: "radial-gradient(ellipse at center top, rgba(220,38,38,0.1), transparent 60%), radial-gradient(ellipse at right center, rgba(234,88,12,0.08), transparent 50%)",
    },
  };
  
  return themes[theme as keyof typeof themes] || themes.default;
}

function getBreathingIcon(breathingStyle?: string) {
  if (!breathingStyle) return null;
  
  const style = breathingStyle.toLowerCase();
  if (style.includes("flame") || style.includes("fire") || style.includes("sun") || style.includes("hinokami")) {
    return "🔥";
  }
  if (style.includes("water")) return "💧";
  if (style.includes("thunder") || style.includes("lightning")) return "⚡";
  if (style.includes("wind")) return "💨";
  if (style.includes("stone") || style.includes("earth")) return "🗿";
  if (style.includes("mist")) return "🌫️";
  if (style.includes("love")) return "❤️";
  if (style.includes("serpent") || style.includes("snake")) return "🐍";
  if (style.includes("insect")) return "🦋";
  if (style.includes("sound")) return "🎵";
  if (style.includes("beast")) return "🦁";
  return "⚔️";
}

async function Detail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const all = await readCharacters();
  const character = all.find((c) => c.slug === slug) as CharacterData | undefined;
  
  if (!character) notFound();
  
  // Find previous and next characters for navigation
  const publishedChars = all.filter((c) => c.status === "published");
  const currentIndex = publishedChars.findIndex((c) => c.slug === slug);
  const prevChar = currentIndex > 0 ? publishedChars[currentIndex - 1] : null;
  const nextChar = currentIndex < publishedChars.length - 1 ? publishedChars[currentIndex + 1] : null;
  
  const theme = getCharacterTheme(character);
  const themeStyles = getThemeStyles(theme);
  const breathingIcon = getBreathingIcon(character.breathingStyle);
  
  const paragraphs = character.intro
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
  
  // Default stats if not provided (for demo purposes, but we'll hide if not in data)
  const hasStats = character.stats && Object.keys(character.stats).length > 0;
  const hasAbilities = character.specialAbilities && character.specialAbilities.length > 0;
  const hasWeapons = character.weapons && character.weapons.length > 0;
  const hasAbilitiesList = character.abilities && character.abilities.length > 0;
  
  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white">
      {/* Atmospheric Background */}
      <div 
        className="pointer-events-none absolute inset-0"
        style={{ background: themeStyles.bgGradient }}
      />
      
      {/* Fire/Theme Particles */}
      {themeStyles.particles === "fire" && <FireParticles color="crimson" />}
      {themeStyles.particles === "fire" && <EmberParticles />}
      {themeStyles.particles === "demon" && <FireParticles color="deep-red" />}
      {themeStyles.particles === "demon" && <EmberParticles color="rose" />}
      
      {/* Subtle grid overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23dc2626%22 fill-opacity=%220.02%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50" />
      
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Top Navigation */}
        <header className="flex items-center justify-between px-6 py-4 border-b border-white/5">
          {/* Back Button */}
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-medium text-zinc-400 transition-colors hover:text-white focus-ring"
            aria-label="Back to Encyclopedia"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="hidden sm:inline tracking-[0.1em]">ENCYCLOPEDIA</span>
          </Link>
          
          {/* Character Navigation */}
          <nav className="flex items-center gap-3" aria-label="Character navigation">
            <Link
              href={prevChar ? `/characters/${prevChar.slug}` : "#"}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-300 ${
                prevChar
                  ? "text-zinc-300 hover:text-white hover:bg-white/5 border border-white/10"
                  : "text-zinc-700 cursor-not-allowed bg-white/5 border border-white/5"
              }`}
              aria-label={prevChar ? `Previous: ${prevChar.name}` : "No previous character"}
              aria-disabled={!prevChar}
              tabIndex={prevChar ? 0 : -1}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span className="hidden md:inline truncate max-w-[120px]">{prevChar?.name}</span>
            </Link>
            
            <div className="w-px h-8 bg-gradient-to-b from-transparent via-white/20 to-transparent mx-1" />
            
            <Link
              href={nextChar ? `/characters/${nextChar.slug}` : "#"}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-300 ${
                nextChar
                  ? "text-zinc-300 hover:text-white hover:bg-white/5 border border-white/10"
                  : "text-zinc-700 cursor-not-allowed bg-white/5 border border-white/5"
              }`}
              aria-label={nextChar ? `Next: ${nextChar.name}` : "No next character"}
              aria-disabled={!nextChar}
              tabIndex={nextChar ? 0 : -1}
            >
              <span className="hidden md:inline truncate max-w-[120px] text-right">{nextChar?.name}</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </nav>
          
          {/* Character Counter */}
          <div className="text-xs text-zinc-500 font-mono">
            {currentIndex + 1} / {publishedChars.length}
          </div>
        </header>
        
        {/* Main Content */}
        <div className="flex-1 overflow-y-auto px-6 py-8">
          <div className="mx-auto max-w-[1600px]">
            {/* Hero Section - Name, Subtitle, Bio on Left | Large Artwork on Right | Ability Icons Far Right */}
            <section className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr_80px] gap-6 lg:gap-10 items-start min-h-[70vh]">
              {/* Left Column - Character Info */}
              <div className="flex flex-col justify-center lg:pt-16 space-y-8">
                {/* Character Classification Badge */}
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 text-xs font-semibold tracking-widest uppercase rounded-full border ${
                    theme === "fire" || theme === "demon" 
                      ? "bg-red-900/30 border-red-600/50 text-red-300" 
                      : theme === "water" 
                        ? "bg-blue-900/30 border-blue-600/50 text-blue-300"
                        : theme === "thunder"
                        ? "bg-yellow-900/30 border-yellow-600/50 text-yellow-300"
                        : "bg-zinc-800/50 border-zinc-600/50 text-zinc-300"
                  }`}>
                    {character.rank || "DEMON SLAYER"}
                  </span>
                  {breathingIcon && (
                    <span className="text-2xl" aria-hidden="true">{breathingIcon}</span>
                  )}
                </div>
                
                {/* Name & Subtitle */}
                <div>
                  <p className="text-xs tracking-[0.4em] text-zinc-500 uppercase font-medium">
                    CHARACTER PROFILE
                  </p>
                  <h1 className="mt-2 text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.95] tracking-tight">
                    <span className={`${themeStyles.gradient}`}>{character.name}</span>
                  </h1>
                  {character.breathingStyle && (
                    <p className="mt-3 text-lg sm:text-xl text-zinc-300 font-medium">
                      {character.breathingStyle}
                    </p>
                  )}
                  <div className="mt-6 h-1 w-32 bg-gradient-to-r from-crimson via-ember to-amber rounded-full" />
                </div>
                
                {/* Quick Info Tags */}
                <div className="flex flex-wrap gap-2">
                  {character.affiliation && (
                    <span className="px-3 py-1 text-xs font-medium bg-zinc-800/50 border border-zinc-700 rounded-full text-zinc-300">
                      {character.affiliation}
                    </span>
                  )}
                  {character.age && (
                    <span className="px-3 py-1 text-xs font-medium bg-zinc-800/50 border border-zinc-700 rounded-full text-zinc-300">
                      Age: {character.age}
                    </span>
                  )}
                  {character.birthday && (
                    <span className="px-3 py-1 text-xs font-medium bg-zinc-800/50 border border-zinc-700 rounded-full text-zinc-300">
                      {character.birthday}
                    </span>
                  )}
                  {character.height && (
                    <span className="px-3 py-1 text-xs font-medium bg-zinc-800/50 border border-zinc-700 rounded-full text-zinc-300">
                      {character.height}
                    </span>
                  )}
                </div>
                
                {/* Biography */}
                <div className="glass-dark rounded-2xl p-6 max-w-xl border-l-4 border-crimson/50">
                  <h3 className="text-sm tracking-widest uppercase text-amber-400 mb-4">BIOGRAPHY</h3>
                  <div className="space-y-4 text-zinc-300 leading-relaxed text-base">
                    {paragraphs.slice(0, 3).map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                    {paragraphs.length > 3 && (
                      <p className="text-zinc-500 text-sm italic">
                        ... ({paragraphs.length - 3} more paragraphs)
                      </p>
                    )}
                  </div>
                </div>
              </div>
              
              {/* Center Column - Large Character Artwork */}
              <div className="relative lg:pt-8">
                {/* Glow Rings Behind Character */}
                <div className="pointer-events-none absolute -inset-8 -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-crimson/20 via-ember/10 to-transparent blur-3xl opacity-50 pulse-glow" />
                <div className="pointer-events-none absolute -inset-4 -top-12 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full border-2 border-crimson/30 blur-xl opacity-30" style={{ animation: "pulse-glow 4s ease-in-out infinite" }} />
                
                {/* Character Image Container */}
                <div className="relative aspect-[3/4] w-full max-w-md mx-auto lg:max-w-lg xl:max-w-xl">
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-crimson/20 via-ember/10 to-transparent blur-2xl" />
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-3xl border border-crimson/30 shadow-[0_0_60px_rgba(220,38,38,0.4),0_30px_60px_rgba(0,0,0,0.5)] border-glow">
                    <Image
                      src={character.image || "/tanjiro.svg"}
                      alt={character.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 480px"
                      className="object-cover"
                      priority
                    />
                    {/* Vignette overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                    {/* Breathing style indicator on image */}
                    {breathingIcon && (
                      <div className="absolute bottom-6 right-6 text-6xl opacity-80 drop-shadow-[0_0_20px_rgba(220,38,38,0.8)]" aria-hidden="true">
                        {breathingIcon}
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Decorative corner accents */}
                <div className="absolute -bottom-8 -left-8 w-24 h-24 border-l-2 border-t-2 border-crimson/50 rounded-tl-3xl opacity-50" />
                <div className="absolute -bottom-8 -right-8 w-24 h-24 border-r-2 border-t-2 border-crimson/50 rounded-tr-3xl opacity-50" />
              </div>
              
              {/* Right Column - Character Gallery */}
              {(character.image1 || character.image2 || character.image3) && (
                <div className="hidden lg:block relative">
                  <div className="sticky top-24 space-y-4">
                    <h3 className="text-xs tracking-widest uppercase text-amber-400 mb-2">
                      CHARACTER GALLERY
                    </h3>
                    <div className="space-y-3">
                      {character.image1 && (
                        <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-crimson/30 shadow-[0_0_30px_rgba(220,38,38,0.3)]">
                          <Image
                            src={character.image1}
                            alt={`${character.name} Gallery 1`}
                            fill
                            sizes="(max-width: 1024px) 100vw, 200px"
                            className="object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                          <span className="absolute bottom-2 left-2 text-xs font-bold text-white drop-shadow-md">
                            IMAGE 01
                          </span>
                        </div>
                      )}
                      {character.image2 && (
                        <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-crimson/30 shadow-[0_0_30px_rgba(220,38,38,0.3)]">
                          <Image
                            src={character.image2}
                            alt={`${character.name} Gallery 2`}
                            fill
                            sizes="(max-width: 1024px) 100vw, 200px"
                            className="object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                          <span className="absolute bottom-2 left-2 text-xs font-bold text-white drop-shadow-md">
                            IMAGE 02
                          </span>
                        </div>
                      )}
                      {character.image3 && (
                        <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-crimson/30 shadow-[0_0_30px_rgba(220,38,38,0.3)]">
                          <Image
                            src={character.image3}
                            alt={`${character.name} Gallery 3`}
                            fill
                            sizes="(max-width: 1024px) 100vw, 200px"
                            className="object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                          <span className="absolute bottom-2 left-2 text-xs font-bold text-white drop-shadow-md">
                            IMAGE 03
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </section>
            
            {/* Statistics Section */}
            {hasStats && (
              <section className="mt-16 lg:mt-24" aria-labelledby="stats-heading">
                <div className="flex items-center justify-between mb-8">
                  <h2 id="stats-heading" className="text-sm tracking-widest uppercase text-amber-400">COMBAT PARAMETERS</h2>
                  <div className="h-1 w-24 bg-gradient-to-r from-crimson via-ember to-amber rounded-full" />
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
                  {Object.entries(character.stats!).map(([key, value]) => (
                    <StatBar
                      key={key}
                      label={key.toUpperCase()}
                      value={value}
                      max={100}
                      theme={themeStyles}
                    />
                  ))}
                </div>
              </section>
            )}
            
            {/* Special Abilities Section */}
            {hasAbilities && (
              <section className="mt-16 lg:mt-24" aria-labelledby="abilities-heading">
                <div className="flex items-center justify-between mb-8">
                  <h2 id="abilities-heading" className="text-sm tracking-widest uppercase text-amber-400">SPECIAL TECHNIQUES</h2>
                  <div className="h-1 w-24 bg-gradient-to-r from-crimson via-ember to-amber rounded-full" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {character.specialAbilities!.map((ability, index) => (
                    <AbilityCard
                      key={index}
                      ability={ability}
                      theme={themeStyles}
                      index={index}
                    />
                  ))}
                </div>
              </section>
            )}
            
            {/* Weapons Section */}
            {hasWeapons && (
              <section className="mt-16 lg:mt-24" aria-labelledby="weapons-heading">
                <div className="flex items-center justify-between mb-8">
                  <h2 id="weapons-heading" className="text-sm tracking-widest uppercase text-amber-400">ARMAMENT</h2>
                  <div className="h-1 w-24 bg-gradient-to-r from-crimson via-ember to-amber rounded-full" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {character.weapons!.map((weapon, index) => (
                    <div
                      key={index}
                      className="glass-dark rounded-2xl p-6 border-l-4 border-ember/50 group hover:border-ember transition-all duration-300 hover:shadow-[0_0_30px_rgba(234,88,12,0.15)]"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-900 border border-zinc-700 flex items-center justify-center text-3xl flex-shrink-0">
                          {weapon.type === "nichirin" ? "⚔️" : weapon.type === "gun" ? "🔫" : "🛡️"}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                            {weapon.name}
                          </h3>
                          <p className="mt-1 text-sm text-zinc-400">{weapon.type.toUpperCase()}</p>
                          <p className="mt-3 text-zinc-300 text-sm leading-relaxed">{weapon.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
            
            {/* Footer spacing */}
            <div className="mt-24 h-16" />
          </div>
        </div>
      </div>
    </main>
  );
}

export default function CharacterDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-crimson/30 border-t-crimson rounded-full animate-spin mx-auto mb-4" />
          <p className="text-zinc-500">Loading character profile...</p>
        </div>
      </div>
    }>
      <Detail params={params} />
    </Suspense>
  );
}
