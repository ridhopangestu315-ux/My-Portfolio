import React from 'react';
import { motion } from 'framer-motion';
import { NAV_STATIONS } from '../data/navigation';
import { NavStation, SectionId } from '../types/portfolio';

interface OrbitalStationsRailProps {
  activeSection: SectionId;
  onNavigate: (station: NavStation) => void;
  className?: string;
}

/**
 * Reusable desktop right-side orbital stations quick index.
 * Mirrors the exact visual grammar of the ORBIT global navigation system.
 */
export const OrbitalStationsRail: React.FC<OrbitalStationsRailProps> = ({
  activeSection,
  onNavigate,
  className = '',
}) => {
  return (
    <motion.nav
      aria-label="Orbital stations quick index"
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
      className={`hidden flex-col items-end lg:flex ${className}`}
    >
      <p className="font-mono-tech mb-3 text-[10px] tracking-[0.26em] text-[var(--text-secondary)] uppercase">
        06 ORBITAL STATIONS
      </p>
      <ul className="space-y-1.5 text-right">
        {NAV_STATIONS.map((station) => {
          const isCurrent = station.id === activeSection;
          return (
            <li key={station.id}>
              <button
                type="button"
                onClick={() => onNavigate(station)}
                aria-current={isCurrent ? 'page' : undefined}
                className={`group inline-flex cursor-pointer items-center gap-2.5 rounded-sm px-1.5 py-0.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] ${
                  isCurrent
                    ? 'text-[var(--solar-gold)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span className="font-mono-tech text-[10px] tracking-[0.22em] uppercase">
                  {station.label}
                </span>
                <span
                  aria-hidden="true"
                  className={`h-px transition-all duration-200 ${
                    isCurrent
                      ? 'w-5 bg-[var(--solar-gold)]'
                      : 'w-2.5 bg-[var(--border-strong)] group-hover:w-4 group-hover:bg-[var(--text-primary)]'
                  }`}
                />
                <span className="font-mono-tech text-[10px] tracking-[0.16em]">
                  {station.index}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </motion.nav>
  );
};
