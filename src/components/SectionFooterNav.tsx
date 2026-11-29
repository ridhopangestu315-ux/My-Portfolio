import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { NAV_STATIONS } from '../data/navigation';
import { NavStation, SectionId } from '../types/portfolio';

const STATION_DISPLAY_NAME: Record<SectionId, string> = {
  home: 'Beranda',
  about: 'Tentang Saya',
  works: 'Karya',
  skills: 'Keahlian',
  journey: 'Perjalanan',
  contact: 'Kontak',
};

interface SectionFooterNavProps {
  currentSection: SectionId;
  onNavigate: (station: NavStation) => void;
  onOpenOrbit?: () => void;
  variant?: 'default' | 'home';
}

/**
 * Unified cyclic bottom navigation bar shared across all 6 ORBIT stations.
 * - Left: Previous page button with left arrow and destination name
 * - Center: Exactly 6 station indicator dots synced to the active route
 * - Right: Next page button with destination name and right arrow
 */
export const SectionFooterNav: React.FC<SectionFooterNavProps> = ({
  currentSection,
  onNavigate,
  variant = 'default',
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const totalStations = NAV_STATIONS.length;
  const currentIdx = Math.max(
    0,
    NAV_STATIONS.findIndex((s) => s.id === currentSection)
  );
  const prevStation = NAV_STATIONS[(currentIdx - 1 + totalStations) % totalStations];
  const nextStation = NAV_STATIONS[(currentIdx + 1) % totalStations];

  const prevLabel = STATION_DISPLAY_NAME[prevStation.id];
  const nextLabel = STATION_DISPLAY_NAME[nextStation.id];
  const activeLabel = STATION_DISPLAY_NAME[currentSection];

  const isHomeVariant = variant === 'home';

  return (
    <footer
      data-testid="section-footer-nav"
      data-active-section={currentSection}
      className={
        isHomeVariant
          ? 'pointer-events-auto relative z-10 mt-2 w-full shrink-0 sm:mt-3'
          : 'relative z-10 mx-auto w-full max-w-7xl px-5 pb-24 pt-2 sm:px-9 sm:pb-24 lg:px-14'
      }
    >
      <nav
        aria-label="Navigasi antarhalaman ORBIT"
        className={`grid grid-cols-2 items-center gap-y-1 border-t sm:grid-cols-[1fr_auto_1fr] sm:gap-4 ${
          isHomeVariant ? 'pt-2.5 sm:pt-3' : 'pt-5 sm:pt-6'
        } ${isDark ? 'border-white/12' : 'border-[var(--border-subtle)]'}`}
      >
        {/* Left: Cyclic Previous Station */}
        <button
          type="button"
          onClick={() => onNavigate(prevStation)}
          data-testid="footer-nav-prev"
          data-target-path={prevStation.path}
          aria-label={`Halaman sebelumnya: Ke ${prevLabel}`}
          className="group inline-flex min-h-[42px] cursor-pointer items-center justify-self-start gap-2 rounded-full px-1.5 py-1.5 text-[13px] font-medium whitespace-nowrap text-[var(--text-secondary)] transition-colors hover:text-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] sm:min-h-[44px] sm:gap-2.5 sm:px-2 sm:text-sm"
        >
          <ArrowLeft
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-[var(--solar-gold)] transition-transform duration-200 group-hover:-translate-x-1 motion-reduce:transition-none"
          />
          <span>Ke {prevLabel}</span>
        </button>

        {/* Center: Strictly 6 Orbital Station Indicator Dots */}
        <div
          role="group"
          aria-label={`Indikator halaman: ${String(currentIdx + 1).padStart(2, '0')} dari 06 — ${activeLabel}`}
          data-testid="footer-nav-indicators"
          className="col-span-2 row-start-2 flex items-center justify-center gap-2 sm:col-span-1 sm:row-start-auto sm:gap-2.5"
        >
          {NAV_STATIONS.map((station) => {
            const isCurrent = station.id === currentSection;
            const displayName = STATION_DISPLAY_NAME[station.id];
            return (
              <button
                key={station.id}
                type="button"
                onClick={() => onNavigate(station)}
                data-testid={`footer-dot-${station.id}`}
                data-active={isCurrent ? 'true' : 'false'}
                aria-label={`${station.index} ${displayName}`}
                aria-current={isCurrent ? 'page' : undefined}
                title={`${station.index} · ${displayName}`}
                className="group flex h-7 w-7 cursor-pointer items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
              >
                <span
                  aria-hidden="true"
                  className={`block rounded-full transition-all duration-300 motion-reduce:transition-none ${
                    isCurrent
                      ? 'h-2.5 w-2.5 scale-100 bg-[var(--solar-bright)] shadow-[0_0_12px_var(--solar-gold)]'
                      : isDark
                        ? 'h-1.5 w-1.5 bg-white/30 group-hover:scale-125 group-hover:bg-[var(--solar-gold)]'
                        : 'h-1.5 w-1.5 bg-[var(--text-muted)]/45 group-hover:scale-125 group-hover:bg-[var(--solar-gold)]'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Right: Cyclic Next Station */}
        <button
          type="button"
          onClick={() => onNavigate(nextStation)}
          data-testid="footer-nav-next"
          data-target-path={nextStation.path}
          aria-label={`Halaman berikutnya: Ke ${nextLabel}`}
          className="group inline-flex min-h-[42px] cursor-pointer items-center justify-self-end gap-2 rounded-full px-1.5 py-1.5 text-[13px] font-medium whitespace-nowrap text-[var(--text-secondary)] transition-colors hover:text-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] sm:min-h-[44px] sm:gap-2.5 sm:px-2 sm:text-sm"
        >
          <span>Ke {nextLabel}</span>
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-[var(--solar-gold)] transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
          />
        </button>
      </nav>
    </footer>
  );
};
