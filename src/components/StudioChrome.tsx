import React from 'react';
import { Compass, Menu, Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { NAV_STATIONS } from '../data/navigation';
import { NavStation, SectionId } from '../types/portfolio';

interface StudioChromeProps {
  activeSection: SectionId | null;
  onNavigate: (station: NavStation) => void;
  onOpenOrbit: () => void;
}

/**
 * Minimal celestial HUD header.
 * Keeps top-left ORBIT identity & coordinates + top-right Solar Dial shortcut & Theme pill.
 * Primary navigation remains exclusively on the Solar Radial Navigation wheel.
 */
export const StudioChrome: React.FC<StudioChromeProps> = ({
  activeSection,
  onNavigate,
  onOpenOrbit,
}) => {
  const { theme, toggleTheme } = useTheme();
  const currentStation = activeSection
    ? (NAV_STATIONS.find((s) => s.id === activeSection) ?? null)
    : null;
  const isDark = theme === 'dark';

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between px-4 py-3.5 sm:px-6 md:px-9 md:py-5 lg:px-12 lg:py-7">
      {/* Top-Left: ORBIT Brand Identity & Live Orbital Telemetry */}
      <div className="flex items-center gap-3.5">
        <button
          type="button"
          onClick={() => onNavigate(NAV_STATIONS[0])}
          aria-label="ORBIT — Kembali ke Beranda"
          title="Kembali ke Beranda"
          className="pointer-events-auto group flex cursor-pointer items-center gap-2.5 rounded-full pr-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
        >
          <span className="relative flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-glass)] backdrop-blur-md transition-colors group-hover:border-[var(--solar-gold)]">
            <svg
              viewBox="0 0 28 28"
              aria-hidden="true"
              className="h-5 w-5"
            >
              <ellipse
                cx="14"
                cy="14"
                rx="11"
                ry="4.8"
                fill="none"
                stroke="var(--border-strong)"
                strokeWidth="1"
                transform="rotate(-28 14 14)"
              />
              <circle cx="14" cy="14" r="3.2" fill="var(--solar-gold)" />
              <circle cx="22.5" cy="9.6" r="1.3" fill="var(--accent)" />
            </svg>
          </span>
          <span className="font-display text-xs font-semibold tracking-[0.3em] text-[var(--text-primary)] uppercase">
            ORBIT
          </span>
        </button>

        <span
          aria-hidden="true"
          className="hidden h-3.5 w-px bg-[var(--border-strong)] md:inline-block"
        />

        <div className="hidden items-center gap-2.5 md:flex">
          <span className="font-mono-tech whitespace-nowrap text-[11px] tracking-[0.2em] text-[var(--solar-gold)] uppercase">
            {currentStation ? currentStation.index : '404'}
          </span>
          <span className="font-mono-tech whitespace-nowrap text-[11px] tracking-[0.2em] text-[var(--text-secondary)] uppercase">
            {currentStation ? currentStation.label : 'DI LUAR ORBIT'}
          </span>
          {currentStation && (
            <span className="font-mono-tech hidden whitespace-nowrap text-[10px] tracking-[0.18em] text-[var(--text-muted)] uppercase lg:inline">
              · {currentStation.coordinates}
            </span>
          )}
        </div>
      </div>

      {/* Top-Right: Solar Dial Shortcut + Reference-Inspired Theme Pill Switcher */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenOrbit}
          aria-label="Buka Orbit — Navigasi Radial (Pintasan: O)"
          title="Buka Orbit (O)"
          className="cosmic-glass theme-transition pointer-events-auto hidden cursor-pointer items-center gap-2 rounded-full border border-[var(--border-subtle)] px-3.5 py-1.5 text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--solar-gold)] hover:text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] lg:flex"
        >
          <Compass aria-hidden="true" className="h-3.5 w-3.5 text-[var(--solar-gold)]" />
          <span className="font-mono-tech whitespace-nowrap tracking-[0.18em] uppercase">BUKA ORBIT</span>
          <kbd className="font-mono-tech rounded border border-[var(--border-subtle)] px-1.5 py-0.5 text-[9px] text-[var(--text-muted)]">
            O
          </kbd>
        </button>

        <button
          type="button"
          role="switch"
          aria-checked={!isDark}
          onClick={toggleTheme}
          aria-label={isDark ? 'Beralih ke Mode Terang' : 'Beralih ke Mode Gelap'}
          title={isDark ? 'Mode Gelap — Klik untuk Mode Terang' : 'Mode Terang — Klik untuk Mode Gelap'}
          data-testid="theme-toggle"
          className="cosmic-glass theme-transition pointer-events-auto relative flex h-9 w-9 shrink-0 touch-manipulation cursor-pointer select-none items-center justify-center rounded-full border border-[var(--border-strong)] p-0 text-[var(--text-primary)] transition-colors hover:border-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] lg:h-9 lg:w-auto lg:gap-2 lg:p-1 lg:pr-3"
        >
          {/* Compact circular icon-only indicator on mobile & tablet (< lg) matching Responsive Reference */}
          <span className="flex items-center justify-center text-[var(--solar-gold)] lg:hidden">
            {isDark ? (
              <Moon aria-hidden="true" className="h-4 w-4" />
            ) : (
              <Sun aria-hidden="true" className="h-4 w-4" />
            )}
          </span>

          {/* Sliding switch + label on desktop (lg+) — preserved unchanged */}
          <span className="relative hidden h-7 w-12 items-center rounded-full bg-[var(--bg-surface)] p-1 lg:flex">
            <span
              aria-hidden="true"
              className={`flex h-5 w-5 items-center justify-center rounded-full transition-transform duration-300 motion-reduce:transition-none ${
                isDark
                  ? 'translate-x-0 bg-[var(--solar-soft)] text-[var(--solar-gold)]'
                  : 'translate-x-5 bg-[var(--solar-soft)] text-[var(--solar-gold)]'
              }`}
            >
              {isDark ? (
                <Moon aria-hidden="true" className="h-3 w-3" />
              ) : (
                <Sun aria-hidden="true" className="h-3 w-3" />
              )}
            </span>
          </span>
          <span className="font-mono-tech hidden min-w-[88px] whitespace-nowrap text-left text-[10px] tracking-[0.16em] text-[var(--text-secondary)] uppercase lg:inline-block">
            {isDark ? 'MODE GELAP' : 'MODE TERANG'}
          </span>
        </button>

        {/* Compact Radial Navigation Menu Trigger on Mobile & Tablet (< lg) matching Responsive Reference */}
        <button
          type="button"
          onClick={onOpenOrbit}
          aria-label="Buka Menu Navigasi Orbit"
          title="Buka Navigasi Orbit"
          data-testid="mobile-orbit-menu"
          className="cosmic-glass theme-transition pointer-events-auto flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] text-[var(--text-primary)] transition-colors hover:border-[var(--solar-gold)] hover:text-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] lg:hidden"
        >
          <Menu aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
};
