import React from 'react';
import { ArrowLeft, Compass } from 'lucide-react';
import { EditorialReveal } from '../components/EditorialReveal';
import { NAV_STATIONS } from '../data/navigation';
import { NavStation } from '../types/portfolio';

interface NotFoundSectionProps {
  pathname: string;
  onNavigate: (station: NavStation) => void;
  onOpenOrbit: () => void;
}

export const NotFoundSection: React.FC<NotFoundSectionProps> = ({
  pathname,
  onNavigate,
  onOpenOrbit,
}) => {
  const homeStation = NAV_STATIONS[0];

  return (
    <section
      aria-label="Page Not Found"
      data-testid="not-found-section"
      className="mx-auto flex min-h-[100dvh] w-full max-w-7xl flex-col justify-center px-5 pb-32 pt-28 sm:px-9 sm:pt-32 lg:px-14"
    >
      <EditorialReveal immediate>
        <div className="hairline-b pb-10">
          <p className="font-mono-tech text-[11px] tracking-[0.26em] text-[var(--solar-gold)] uppercase">
            404 — SIGNAL LOST / OFF ORBIT
          </p>

          <h1 className="font-display mt-5 max-w-3xl text-[clamp(2.4rem,5.4vw,4.5rem)] leading-[1.02] font-medium tracking-[-0.03em] text-[var(--text-primary)]">
            Coordinates not{' '}
            <span className="font-editorial font-normal italic text-[var(--solar-gold)]">
              mapped.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-sm leading-[1.8] text-[var(--text-secondary)] sm:text-[15px]">
            The coordinate{' '}
            <code className="font-mono-tech border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 text-xs text-[var(--text-primary)]">
              {pathname}
            </code>{' '}
            does not match any station in ORBIT. Return to the Solar Core or open the radial dial to
            navigate to one of the six stations.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate(homeStation)}
              data-testid="not-found-home-button"
              className="inline-flex cursor-pointer items-center gap-2.5 border border-[var(--solar-bright)] bg-[var(--solar-bright)] px-5 py-3 text-xs font-semibold tracking-[0.18em] text-[var(--on-solar)] uppercase transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]"
            >
              <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
              <span>RETURN TO 01 HOME</span>
            </button>

            <button
              type="button"
              onClick={onOpenOrbit}
              data-testid="not-found-orbit-button"
              className="cosmic-glass theme-transition inline-flex cursor-pointer items-center gap-2.5 border border-[var(--border-strong)] px-5 py-3 text-xs font-medium tracking-[0.18em] text-[var(--text-primary)] uppercase transition-colors hover:border-[var(--solar-gold)] hover:text-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
            >
              <Compass aria-hidden="true" className="h-3.5 w-3.5 text-[var(--solar-gold)]" />
              <span>OPEN SOLAR DIAL [O]</span>
            </button>
          </div>
        </div>
      </EditorialReveal>

      <EditorialReveal immediate delay={0.08} className="mt-10">
        <p className="font-mono-tech text-[10px] tracking-[0.24em] text-[var(--text-muted)] uppercase">
          AVAILABLE STATIONS
        </p>

        <nav aria-label="Available orbital stations" className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {NAV_STATIONS.map((station) => (
            <button
              key={station.id}
              type="button"
              onClick={() => onNavigate(station)}
              className="cosmic-glass theme-transition group flex cursor-pointer flex-col items-start border border-[var(--border-subtle)] px-4 py-3 text-left transition-colors hover:border-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
            >
              <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[var(--solar-gold)]">
                {station.index}
              </span>
              <span className="font-display mt-1 text-xs font-medium tracking-[0.16em] text-[var(--text-primary)] uppercase transition-colors group-hover:text-[var(--solar-gold)]">
                {station.label}
              </span>
            </button>
          ))}
        </nav>
      </EditorialReveal>
    </section>
  );
};
