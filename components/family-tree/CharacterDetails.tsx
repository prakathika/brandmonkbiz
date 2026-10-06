import type { FamilyTreeCharacter } from "@/data/familyTree";

interface CharacterDetailsProps {
  character: FamilyTreeCharacter | null;
  onClose: () => void;
}

export default function CharacterDetails({ character, onClose }: CharacterDetailsProps) {
  return (
    <div className={`absolute bottom-7 left-6 z-20 w-[min(310px,calc(100vw-3rem))] transition-all duration-700 sm:left-10 ${character ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`} aria-live="polite" aria-hidden={!character}>
      {character && (
        <div className="border-l border-[#c6b58e]/55 bg-black/35 py-3 pl-5 pr-8 backdrop-blur-sm">
          <p className="text-[9px] uppercase tracking-[0.32em] text-[#c6b58e]/75">Selected / Generation {character.generation + 1}</p>
          <h2 className="mt-2 text-lg font-light uppercase tracking-[0.18em] text-[#eee8dc]">{character.name}</h2>
          <p className="mt-1 text-[9px] uppercase tracking-[0.28em] text-white/45">{character.family}</p>
          <button type="button" onClick={onClose} className="absolute right-2 top-2 p-2 text-white/40 transition hover:text-white" aria-label="Clear selected character">
            <svg viewBox="0 0 20 20" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.3">
              <path d="m5 5 10 10M15 5 5 15" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
