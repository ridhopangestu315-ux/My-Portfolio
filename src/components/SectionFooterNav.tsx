import React from 'react';
import { ArrowRight } from 'lucide-react';
import { NAV_STATIONS } from '../data/navigation';
import { NavStation, SectionId } from '../types/portfolio';

interface SectionFooterNavProps {
  currentSection: SectionId;
  onNavigate: (station: NavStation) => void;
  onOpenOrbit: () => void;
}

export const SectionFooterNav: React.FC<SectionFooterNavProps> = ({
  currentSection,
  onNavigate,
  onOpenOrbit,
}) => {
  const currentIdx = Math.max(0, NAV_STATIONS.findIndex((s) => s.id === currentSection));
  const nextStation = NAV_STATIONS[(currentIdx + 1) % NAV_STATIONS.length];

  return (
    <footer className="mx-auto w-full max-w-7xl px-5 pb-28 sm:px-9 lg:px-14">
      <div className="hairline-t flex flex-col items-start justify-between gap-6 pt-10 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono-tech text-[10px] tracking-[0.24em] text-[var(--text-muted)] uppercase">
            STASIUN ORBIT BERIKUTNYA · {nextStation.coordinates}
          </p>
          <button
            type="button"
            onClick={() => onNavigate(nextStation)}
            className="group mt-2 flex cursor-pointer items-center gap-3 rounded-sm text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
          >
            <span className="font-mono-tech text-xs tracking-[0.2em] text-[var(--solar-gold)]">
              {nextStation.index}
            </span>
            <span className="font-display text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--solar-gold)] sm:text-3xl">
              {nextStation.label}
            </span>
            <ArrowRight
              aria-hidden="true"
              className="h-5 w-5 text-[var(--solar-gold)] transition-transform duration-200 group-hover:translate-x-1"
            />
          </button>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">{nextStation.shortDesc}</p>
        </div>

        <button
          type="button"
          onClick={onOpenOrbit}
          className="font-mono-tech cursor-pointer rounded-sm border-b border-[var(--border-strong)] pb-1 text-[11px] tracking-[0.2em] text-[var(--text-secondary)] uppercase transition-colors hover:border-[var(--solar-gold)] hover:text-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
        >
          ATAU PUTAR NAVIGASI ORBIT [O]
        </button>
      </div>
    </footer>
  );
};
