interface FamilyTreeHeaderProps {
  onOpenMenu: () => void;
  onContinue: () => void;
}

export default function FamilyTreeHeader({ onOpenMenu, onContinue }: FamilyTreeHeaderProps) {
  return (
    <header className="absolute inset-x-0 top-0 z-20 flex h-[76px] items-center justify-between border-b border-white/[0.06] px-6 sm:px-10">
      <button type="button" onClick={onOpenMenu} className="group flex items-center gap-3 text-white/55 transition hover:text-white" aria-label="Open navigation menu">
        <span className="flex w-5 flex-col gap-[5px]">
          <span className="h-px w-5 bg-current transition-all group-hover:w-4" />
          <span className="h-px w-3 bg-current transition-all group-hover:w-5" />
        </span>
        <span className="text-[9px] uppercase tracking-[0.28em]">Menu</span>
      </button>
      <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 text-center">
        <p className="text-[9px] font-medium uppercase tracking-[0.34em] text-white/70">BrandMonk Group</p>
        <p className="mt-1 text-[7px] uppercase tracking-[0.28em] text-white/30">The living archive</p>
      </div>
      <button type="button" onClick={onContinue} className="group flex items-center gap-3 text-white/45 transition hover:text-white" aria-label="Continue to gallery">
        <span className="hidden text-[9px] uppercase tracking-[0.24em] sm:inline">Continue</span>
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current transition-transform group-hover:translate-x-1" strokeWidth="1.2">
          <path d="M4 12h15m0 0-6-6m6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </header>
  );
}
