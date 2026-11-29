'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface Character {
  id: string;
  name: string;
  slug: string;
  intro: string;
  status: 'draft' | 'published';
  image: string;
  image1?: string;
  image2?: string;
  image3?: string;
  breathingStyle?: string;
  rank?: string;
  affiliation?: string;
}

function EmptyState({ searchQuery, onClear }: { searchQuery: string; onClear: () => void }) {
  return (
    <div className="max-w-md mx-auto text-center py-24">
      <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-crimson/20 to-transparent rounded-2xl flex items-center justify-center border border-crimson/30">
        <svg className="w-12 h-12 text-crimson/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <h3 className="text-2xl font-bold text-white mb-3">No characters found</h3>
      <p className="text-zinc-400 mb-6">
        No Demon Slayers match your search for <span className="text-crimson font-medium">"{searchQuery}"</span>.
      </p>
      <button
        onClick={onClear}
        className="px-6 py-3 bg-gradient-to-r from-crimson to-crimson/80 text-white font-medium rounded-full hover:from-crimson/90 hover:to-crimson hover:shadow-[0_0_30px_rgba(220,38,38,0.4)] transition-all duration-300"
      >
        Clear Search
      </button>
    </div>
  );
}

function CharacterGrid({ characters }: { characters: Character[] }) {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {characters.map((character, index) => (
          <CharacterCardWrapper
            key={character.id}
            character={character}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}

function FooterStats({ characters }: { characters: Character[] }) {
  return (
    <div className="mt-24 pt-12 border-t border-crimson/20">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-8 md:gap-16 text-center">
        <div className="flex flex-col items-center">
          <div className="text-3xl md:text-4xl font-black bg-gradient-to-r from-crimson to-ember bg-clip-text text-transparent">
            {characters.length}
          </div>
          <div className="text-sm text-zinc-500 uppercase tracking-wide mt-1">Total Slayers</div>
        </div>
        <div className="w-px h-8 bg-gradient-to-b from-transparent via-crimson/30 to-transparent hidden md:block"></div>
        <div className="flex flex-col items-center">
          <div className="text-3xl md:text-4xl font-black bg-gradient-to-r from-amber to-ember bg-clip-text text-transparent">
            {characters.filter((c) => c.breathingStyle).length || '?'}
          </div>
          <div className="text-sm text-zinc-500 uppercase tracking-wide mt-1">Breathing Styles</div>
        </div>
        <div className="w-px h-8 bg-gradient-to-b from-transparent via-crimson/30 to-transparent hidden md:block"></div>
        <div className="flex flex-col items-center">
          <div className="text-3xl md:text-4xl font-black bg-gradient-to-r from-cyan to-blue bg-clip-text text-transparent">
            {characters.filter((c) => c.rank).length || '?'}
          </div>
          <div className="text-sm text-zinc-500 uppercase tracking-wide mt-1">Known Ranks</div>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [filteredCharacters, setFilteredCharacters] = useState<Character[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadCharacters = async () => {
      try {
        const response = await fetch('/api/characters?published=true');
        if (response.ok) {
          const data = await response.json();
          setCharacters(data.characters);
          setFilteredCharacters(data.characters);
        } else {
          const allResponse = await fetch('/api/characters');
          if (allResponse.ok) {
            const allData = await allResponse.json();
            const published = allData.characters.filter((c: Character) => c.status === 'published');
            setCharacters(published);
            setFilteredCharacters(published);
          }
        }
      } catch (error) {
        console.error('Failed to load characters:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadCharacters();
  }, []);

  useEffect(() => {
    const filtered = characters.filter((character) =>
      character.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredCharacters(filtered);
  }, [searchQuery, characters]);

  const scrollToCharacters = () => {
    const element = document.getElementById('character-collection');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-crimson/30 border-t-crimson rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-zinc-500">Loading Demon Slayer Encyclopedia...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white relative overflow-x-hidden">
      {/* Atmospheric Background - matching character detail pages */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Radial gradient glow - fire theme */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-br from-crimson/20 via-ember/10 to-transparent blur-3xl opacity-50" />
        {/* Bottom glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-gradient-to-t from-crimson/15 via-transparent to-transparent blur-3xl" />
        {/* Subtle grid pattern overlay - matching detail pages */}
        <div className="pointer-events-none absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23dc2626%22 fill-opacity=%220.02%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50" />
      </div>

      {/* Hero Section */}
      <header className="relative z-10 min-h-[90vh] flex flex-col items-center justify-center px-6 pt-32 pb-20">
        {/* Hero Background Image with Gradient Overlay */}
        <div
          className="absolute inset-0 -z-10"
          style={{
            backgroundImage: 'url(/images/homepage-bg.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        >
          {/* Subtle black gradient overlay for readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
          {/* Red accent gradient overlay - matching Demon Slayer theme */}
          <div className="absolute inset-0 bg-gradient-to-br from-crimson/10 via-transparent to-ember/10" />
          {/* Vignette effect for depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40" />
        </div>

        <div className="text-center max-w-5xl mx-auto relative z-10">
          {/* Japanese text accent */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-crimson/50 to-transparent" />
            <span className="text-crimson text-sm tracking-widest uppercase font-light">鬼滅の刃</span>
            <div className="w-20 h-px bg-gradient-to-r from-crimson/50 via-transparent to-transparent" />
          </div>

          {/* Main Title - matching detail page gradient style */}
          <h1 className="text-7xl md:text-9xl lg:text-[10rem] font-black tracking-tight leading-none mb-6">
            <span className="bg-gradient-to-b from-white via-zinc-300 to-zinc-500 bg-clip-text text-transparent">
              DEMON
            </span>
            <br />
            <span className="bg-gradient-to-b from-crimson via-ember to-amber bg-clip-text text-transparent">
              SLAYER
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl lg:text-3xl font-light text-zinc-300 max-w-2xl mx-auto mb-12">
            Explore the World of Demon Slayers
          </p>

          {/* Divider - matching detail page style */}
          <div className="flex items-center justify-center gap-4 mb-12">
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-crimson/50 to-transparent" />
            <div className="w-3 h-3 rounded-full bg-crimson" />
            <div className="w-16 h-px bg-gradient-to-r from-crimson/50 via-transparent to-transparent" />
          </div>

          {/* CTA Button - matching detail page button style */}
          <button
            onClick={scrollToCharacters}
            className="group relative px-10 py-4 bg-gradient-to-r from-crimson to-crimson/80 text-white font-medium text-lg rounded-full overflow-hidden transition-all duration-300 hover:from-crimson/90 hover:to-crimson hover:shadow-[0_0_40px_rgba(220,38,38,0.5)] focus:outline-none focus:ring-2 focus:ring-crimson focus:ring-offset-2 focus:ring-offset-black"
          >
            <span className="relative z-10 flex items-center gap-3">
              Explore Characters
              <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
            {/* Shine effect */}
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
          </button>

          {/* Scroll indicator */}
          <div className="mt-16 flex items-center justify-center gap-2">
            <svg className="w-6 h-6 text-crimson/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
            <span className="text-sm text-zinc-500 uppercase tracking-wider hidden sm:block">Scroll to explore</span>
          </div>
        </div>
      </header>

      {/* Character Collection Section */}
      <section id="character-collection" className="relative z-10 px-6 py-24 pb-32">
        {/* Section Header - matching detail page section style */}
        <div className="max-w-7xl mx-auto mb-16 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-2 bg-zinc-900/50 border border-zinc-700 rounded-full mb-6">
            <div className="w-2 h-2 rounded-full bg-crimson" />
            <span className="text-crimson text-sm font-medium tracking-wide uppercase">Character Archive</span>
            <div className="w-2 h-2 rounded-full bg-crimson" />
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4 bg-gradient-to-r from-white via-zinc-300 to-crimson bg-clip-text text-transparent">
            The Demon Slayer Corps
          </h2>
          <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto">
            Discover the warriors who stand against the darkness. Each slayer carries a unique breathing technique and an unwavering resolve.
          </p>
        </div>

        {/* Search Bar - matching detail page input style */}
        <div className="max-w-3xl mx-auto mb-16 relative">
          <div className="relative">
            <svg className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search characters by name..."
              className="w-full px-14 py-4 pl-14 bg-zinc-900/50 border border-zinc-700 rounded-xl text-white text-lg placeholder-zinc-500 focus:outline-none focus:border-crimson/50 focus:ring-2 focus:ring-crimson/20 focus:bg-zinc-900/70 transition-all duration-300"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-5 top-1/2 -translate-y-1/2 w-6 h-6 text-zinc-500 hover:text-crimson transition-colors"
                aria-label="Clear search"
              >
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
          {searchQuery && (
            <p className="mt-3 text-center text-sm text-zinc-500">
              Showing <span className="text-crimson font-medium">{filteredCharacters.length}</span> of <span className="text-white font-medium">{characters.length}</span> characters
            </p>
          )}
        </div>

        {/* Character Grid */}
        {filteredCharacters.length > 0 ? (
          <CharacterGrid characters={filteredCharacters} />
        ) : (
          <EmptyState searchQuery={searchQuery} onClear={() => setSearchQuery('')} />
        )}

        <FooterStats characters={characters} />
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-zinc-800 py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="text-crimson text-sm tracking-widest uppercase font-light">鬼滅の刃</span>
            <span className="text-zinc-600">|</span>
            <span className="text-crimson text-sm tracking-widest uppercase font-light">Demon Slayer</span>
          </div>
          <p className="text-zinc-500 text-sm">
            This is a fan-made encyclopedia. Demon Slayer: Kimetsu no Yaiba made by 9c Sodbilig
          </p>
        </div>
      </footer>
    </div>
  );
}

/* Character Card Wrapper */
function CharacterCardWrapper({ character, index }: { character: Character; index: number }) {
  return (
    <div style={{ animationDelay: `${Math.min(index * 100, 500)}ms` }}>
      <CharacterCard character={character} />
    </div>
  );
}

/* Premium Character Card Component - matching detail page card style */
function CharacterCard({ character }: { character: Character }) {
  return (
    <Link
      href={`/characters/${character.slug}`}
      className="group relative block h-full"
    >
      <article className="relative h-full bg-gradient-to-b from-zinc-950 to-zinc-900 border border-crimson/30 rounded-2xl overflow-hidden transition-all duration-500 hover:border-crimson/50 hover:shadow-[0_0_40px_rgba(220,38,38,0.3),0_20px_40px_rgba(0,0,0,0.5)]">
        {/* Background glow effect */}
        <div className="absolute inset-0 bg-gradient-to-t from-crimson/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        
        {/* Image Section - matching detail page image container */}
        <div className="relative aspect-[3/4] overflow-hidden">
          {character.image ? (
            <Image
              src={character.image}
              alt={character.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-zinc-800 to-zinc-900">
              <svg className="w-20 h-20 text-zinc-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
          )}
          
          {/* Vignette overlay - matching detail page */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
          
          {/* Rank badge - matching detail page badge style */}
          {character.rank && (
            <div className="absolute top-4 left-4 px-3 py-1 bg-red-900/30 border border-red-600/50 text-red-300 text-xs font-bold uppercase tracking-wider rounded-full backdrop-blur-sm">
              {character.rank}
            </div>
          )}
          
          {/* Breathing type indicator - matching detail page badge style */}
          {character.breathingStyle && (
            <div className="absolute top-4 right-4 px-3 py-1 bg-zinc-900/50 border border-zinc-700 text-zinc-300 text-xs font-medium uppercase tracking-wider rounded-full backdrop-blur-sm">
              {character.breathingStyle}
            </div>
          )}
        </div>
        
        {/* Content Section */}
        <div className="p-6 relative z-10">
          {/* Name */}
          <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-crimson transition-colors duration-300">
            {character.name}
          </h3>
          
          {/* Description */}
          <p className="text-zinc-300 text-base leading-relaxed line-clamp-3 mb-6">
            {character.intro || 'A mysterious Demon Slayer with unknown abilities.'}
          </p>
          
          {/* View Button - matching detail page button style */}
          <div className="relative">
            <button className="w-full py-3 px-6 bg-gradient-to-r from-crimson to-crimson/80 text-white font-semibold rounded-xl transition-all duration-300 hover:from-crimson/90 hover:to-crimson hover:shadow-[0_0_30px_rgba(220,38,38,0.4)] focus:outline-none focus:ring-2 focus:ring-crimson focus:ring-offset-2 focus:ring-offset-black">
              <span className="flex items-center justify-center gap-2">
                View Character
                <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </button>
          </div>
        </div>
      </article>
    </Link>
  );
}
