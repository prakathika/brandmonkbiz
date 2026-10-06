import Image from "next/image";
import type { FamilyTreeCharacter } from "@/data/familyTree";

interface CharacterNodeProps {
  character: FamilyTreeCharacter;
  selected: boolean;
  onSelect: (character: FamilyTreeCharacter) => void;
}

export default function CharacterNode({ character, selected, onSelect }: CharacterNodeProps) {
  return (
    <button
      type="button"
      data-tree-character={character.id}
      className={`tree-character-node absolute flex w-[150px] flex-col items-center text-center transition-[filter] duration-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#d4c09a] ${selected ? "z-10" : "z-[1]"}`}
      style={{ left: character.position.x, top: character.position.y }}
      onClick={(event) => { if (event.detail === 0) onSelect(character); }}
      aria-label={`View ${character.name}, ${character.family}`}
      aria-pressed={selected}
    >
      <span className={`relative block aspect-[4/5] w-full overflow-hidden border bg-[#10100f] transition-all duration-500 ${selected ? "border-[#c6b58e]/75 shadow-[0_0_32px_rgba(198,181,142,0.16)]" : "border-white/[0.15] shadow-[0_0_20px_rgba(0,0,0,0.2)]"}`}>
        {character.image ? (
          <Image src={character.image} alt="" fill sizes="150px" unoptimized className="object-cover" />
        ) : (
          <span className="tree-photo-placeholder absolute inset-0 flex items-center justify-center">
            <span className="text-[8px] font-medium uppercase tracking-[0.28em] text-white/20">Portrait pending</span>
          </span>
        )}
        <span className="pointer-events-none absolute inset-2 border border-white/[0.045]" />
      </span>
      <span className={`mt-3 block text-[10px] font-medium uppercase tracking-[0.22em] transition-colors duration-500 ${selected ? "text-[#eee5d4]" : "text-white/65"}`}>
        {character.name}
      </span>
      <span className="mt-1 block text-[8px] uppercase tracking-[0.24em] text-white/35">{character.family}</span>
    </button>
  );
}
