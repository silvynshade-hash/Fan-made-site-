import Image from "next/image";
import Link from "next/link";

export type Character = {
  slug: string;
  name: string;
  description: string;
  image: string;
};

type CharacterCardProps = {
  character: Character;
};

export default function CharacterCard({ character }: CharacterCardProps) {
  return (
    <Link
      href={`/characters/${character.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-red-900/40 bg-zinc-950 transition-all duration-300 hover:-translate-y-1 hover:border-red-600 hover:shadow-[0_0_28px_rgba(220,38,38,0.45)]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={character.image}
          alt={character.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-bold text-red-500 led-red-text">
          {character.name}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm text-zinc-400">
          {character.description}
        </p>
        <span className="mt-4 inline-flex w-fit items-center rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition group-hover:bg-red-500">
          View Character
        </span>
      </div>
    </Link>
  );
}
