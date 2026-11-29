import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Compass, RotateCcw } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { ConstellationAccent, JourneyPhaseStatus, TimelineEntry } from '../types/portfolio';

interface JourneyOrbitalMapProps {
  entries: TimelineEntry[];
  selectedId: string;
  isFiltered: boolean;
  onSelect: (id: string) => void;
  onResetFilter: () => void;
}

const ACCENT_COLOR: Record<ConstellationAccent, string> = {
  gold: 'var(--solar-gold)',
  blue: 'var(--accent)',
  violet: 'var(--accent-violet)',
};

const ACCENT_HALO_DARK: Record<ConstellationAccent, string> = {
  gold: 'rgba(245, 193, 92, 0.48)',
  blue: 'rgba(120, 152, 255, 0.48)',
  violet: 'rgba(167, 148, 255, 0.48)',
};

const ACCENT_HALO_LIGHT: Record<ConstellationAccent, string> = {
  gold: 'rgba(154, 101, 24, 0.3)',
  blue: 'rgba(44, 78, 196, 0.3)',
  violet: 'rgba(90, 66, 196, 0.3)',
};

const PHASE_LABEL: Record<JourneyPhaseStatus, string> = {
  recorded: 'RIWAYAT AKADEMIK',
  ongoing: 'PROSES BELAJAR · BERLANGSUNG',
  upcoming: 'ASPIRASI · RENCANA BERIKUTNYA',
};

const AMBIENT_STARS = [
  { x: 6, y: 18, r: 1.0, o: 0.42 },
  { x: 18, y: 12, r: 0.9, o: 0.34 },
  { x: 34, y: 16, r: 1.1, o: 0.4 },
  { x: 52, y: 10, r: 0.9, o: 0.36 },
  { x: 68, y: 16, r: 1.1, o: 0.42 },
  { x: 84, y: 14, r: 1.0, o: 0.38 },
  { x: 94, y: 24, r: 0.9, o: 0.34 },
  { x: 12, y: 82, r: 1.0, o: 0.36 },
  { x: 42, y: 86, r: 0.9, o: 0.32 },
  { x: 74, y: 84, r: 1.1, o: 0.4 },
  { x: 92, y: 78, r: 0.9, o: 0.35 },
];

/**
 * Evaluates a gentle sinusoidal cosmic orbital arc y(t) in SVG percentage space (0..100).
 */
function computeArcPoint(index: number, total: number): { x: number; y: number } {
  if (total <= 1) {
    return { x: 50, y: 48 };
  }
  const t = index / (total - 1);
  const x = 10 + t * 80;
  // Smooth cosmic wave peaking gently near the middle milestones
  const y = 58 - Math.sin(t * Math.PI) * 20 + Math.cos(t * Math.PI * 2) * 3.5;
  return { x: Number(x.toFixed(2)), y: Number(y.toFixed(2)) };
}

export const JourneyOrbitalMap: React.FC<JourneyOrbitalMapProps> = ({
  entries,
  selectedId,
  isFiltered,
  onSelect,
  onResetFilter,
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [containerWidth, setContainerWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1024
  );
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateWidth = () => {
      const w = el.getBoundingClientRect().width;
      if (w > 0) setContainerWidth(w);
    };

    updateWidth();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateWidth, { passive: true });
      return () => window.removeEventListener('resize', updateWidth);
    }

    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const isCompactMobile = containerWidth < 600;

  const plotted = useMemo(
    () =>
      entries.map((entry, idx) => ({
        entry,
        pos: computeArcPoint(idx, entries.length),
      })),
    [entries]
  );

  const selectedEntry = useMemo(
    () => entries.find((item) => item.id === selectedId) ?? entries[0] ?? null,
    [entries, selectedId]
  );

  const handleNodeKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    const total = entries.length;
    if (total === 0) return;

    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      nextIndex = (currentIndex + 1) % total;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      nextIndex = (currentIndex - 1 + total) % total;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = total - 1;
    } else if (e.key === 'Escape' && isFiltered) {
      e.preventDefault();
      onResetFilter();
      return;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      const target = entries[nextIndex];
      onSelect(target.id);
      const nextBtn = containerRef.current?.querySelector<HTMLButtonElement>(
        `[data-journey-node="${target.id}"]`
      );
      nextBtn?.focus();
    }
  };

  if (entries.length === 0) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      data-testid="journey-orbital-map"
      className={`theme-transition relative w-full overflow-hidden rounded-xl border ${
        isDark
          ? 'border-[var(--border-subtle)]/80 bg-[#080e20]/68 shadow-[var(--shadow-subtle)]'
          : 'border-[var(--border-strong)]/65 bg-[var(--bg-surface)]/84 shadow-[var(--shadow-subtle)]'
      }`}
    >
      {/* Subtle Cosmic Nebula Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: isDark
            ? 'radial-gradient(circle at 18% 55%, rgba(245, 193, 92, 0.11) 0%, transparent 44%), radial-gradient(circle at 55% 42%, rgba(120, 152, 255, 0.09) 0%, transparent 48%), radial-gradient(circle at 86% 52%, rgba(167, 148, 255, 0.1) 0%, transparent 45%)'
            : 'radial-gradient(circle at 18% 55%, rgba(201, 151, 75, 0.11) 0%, transparent 46%), radial-gradient(circle at 55% 42%, rgba(44, 78, 196, 0.06) 0%, transparent 48%), radial-gradient(circle at 86% 52%, rgba(90, 66, 196, 0.06) 0%, transparent 45%)',
        }}
      />

      {/* Top Observatory Strip */}
      <div className="relative z-20 flex items-center justify-between gap-3 border-b border-[var(--border-subtle)]/75 px-4 py-2.5 sm:px-5">
        <div className="flex min-w-0 items-center gap-2">
          <Compass aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[var(--solar-gold)]" />
          <span className="font-mono-tech truncate text-[10px] tracking-[0.18em] text-[var(--text-secondary)] uppercase sm:tracking-[0.2em]">
            LINTASAN ORBITAL · {String(entries.length).padStart(2, '0')}{' '}
            {isCompactMobile ? 'TAHAPAN' : 'TAHAPAN PERJALANAN'}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {isFiltered ? (
            <button
              type="button"
              onClick={onResetFilter}
              data-testid="journey-map-reset"
              className="font-mono-tech inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-2.5 py-1 text-[9.5px] tracking-[0.16em] text-[var(--text-secondary)] uppercase transition-colors hover:border-[var(--solar-gold)] hover:text-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
            >
              <RotateCcw aria-hidden="true" className="h-3 w-3" />
              <span>SEMUA</span>
            </button>
          ) : (
            <span className="font-mono-tech hidden text-[9.5px] tracking-[0.18em] text-[var(--text-muted)] uppercase sm:inline">
              KLIK TITIK ATAU GUNAKAN PANAH [← →]
            </span>
          )}
        </div>
      </div>

      {/* Responsive Orbital Trajectory Body */}
      {isCompactMobile ? (
        /* Purpose-Built Mobile Orbital Strip (Zero Cramped Labels / Zero Horizontal Overflow) */
        <div className="relative z-10 px-4 py-4">
          <div
            role="list"
            aria-label="Tahapan perjalanan orbital"
            className="-mx-1 flex items-center gap-2 overflow-x-auto px-1 pb-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {entries.map((entry, idx) => {
              const isSelected = selectedEntry?.id === entry.id;
              const isUpcoming = entry.phase === 'upcoming';
              const accent = ACCENT_COLOR[entry.accent];

              return (
                <button
                  key={entry.id}
                  type="button"
                  data-journey-node={entry.id}
                  aria-pressed={isSelected}
                  aria-label={`${entry.number} — ${entry.title} (${entry.period})`}
                  onClick={() => onSelect(entry.id)}
                  onKeyDown={(e) => handleNodeKeyDown(e, idx)}
                  className={`inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-full border px-3.5 py-2 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] ${
                    isSelected
                      ? 'border-[var(--solar-gold)] bg-[var(--solar-soft)] text-[var(--text-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-glass)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`flex h-3 w-3 shrink-0 items-center justify-center rounded-full ${
                      isUpcoming ? 'border border-dashed' : ''
                    }`}
                    style={{
                      backgroundColor: isUpcoming ? 'transparent' : accent,
                      borderColor: accent,
                      boxShadow: isUpcoming
                        ? 'none'
                        : `0 0 10px ${isDark ? ACCENT_HALO_DARK[entry.accent] : ACCENT_HALO_LIGHT[entry.accent]}`,
                    }}
                  />
                  <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--solar-gold)]">
                    {entry.number}
                  </span>
                  <span className="text-xs font-medium">{entry.shortTitle}</span>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        /* Tablet & Desktop Sweeping Cosmic Orbital Arc */
        <div className="relative h-[225px] w-full select-none lg:h-[250px]">
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {/* Faint Celestial Horizon Arcs */}
            <ellipse
              cx="50"
              cy="88"
              rx="58"
              ry="66"
              fill="none"
              stroke="var(--border-subtle)"
              strokeWidth="0.18"
              strokeDasharray="1.1 1.7"
            />
            <ellipse
              cx="50"
              cy="94"
              rx="42"
              ry="46"
              fill="none"
              stroke="var(--border-subtle)"
              strokeWidth="0.16"
            />

            {/* Ambient Starfield Dust */}
            {AMBIENT_STARS.map((star, idx) => (
              <circle
                key={idx}
                cx={star.x}
                cy={star.y}
                r={star.r * 0.25}
                fill={isDark ? '#e8e6df' : '#6c5a3e'}
                opacity={isDark ? star.o : star.o * 0.6}
              />
            ))}

            {/* Orbital Trajectory Segments (Solid for recorded/ongoing, Dashed into future aspiration) */}
            {plotted.slice(0, -1).map((item, idx) => {
              const next = plotted[idx + 1];
              const isFutureSegment = next.entry.phase === 'upcoming';
              const midX = (item.pos.x + next.pos.x) / 2;
              const midY = (item.pos.y + next.pos.y) / 2 - 4;
              return (
                <path
                  key={`${item.entry.id}-${next.entry.id}`}
                  d={`M ${item.pos.x} ${item.pos.y} Q ${midX} ${midY} ${next.pos.x} ${next.pos.y}`}
                  fill="none"
                  stroke={
                    isFutureSegment
                      ? 'var(--solar-line)'
                      : isDark
                        ? 'rgba(245, 193, 92, 0.42)'
                        : 'rgba(154, 101, 24, 0.45)'
                  }
                  strokeWidth={isFutureSegment ? '0.32' : '0.38'}
                  strokeDasharray={isFutureSegment ? '1.3 1.4' : undefined}
                />
              );
            })}
          </svg>

          {/* Interactive Orbital Milestone Beacons */}
          <div className="absolute inset-0 z-10">
            {plotted.map(({ entry, pos }, idx) => {
              const isSelected = selectedEntry?.id === entry.id;
              const isHovered = hoveredId === entry.id;
              const isUpcoming = entry.phase === 'upcoming';
              const isRecorded = entry.phase === 'recorded';
              const accent = ACCENT_COLOR[entry.accent];
              const halo = isDark ? ACCENT_HALO_DARK[entry.accent] : ACCENT_HALO_LIGHT[entry.accent];

              return (
                <button
                  key={entry.id}
                  type="button"
                  data-journey-node={entry.id}
                  data-journey-phase={entry.phase}
                  aria-pressed={isSelected}
                  aria-label={`${entry.number} — ${entry.title} (${entry.period})`}
                  onClick={() => onSelect(entry.id)}
                  onMouseEnter={() => setHoveredId(entry.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onKeyDown={(e) => handleNodeKeyDown(e, idx)}
                  style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                  className="group absolute flex min-h-[44px] min-w-[44px] -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center justify-center rounded-md px-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
                >
                  {/* Period Pill Above Node */}
                  <span
                    className={`font-mono-tech mb-2 whitespace-nowrap rounded-full border px-2 py-0.5 text-[8.5px] tracking-[0.14em] uppercase transition-colors lg:text-[9px] ${
                      isSelected
                        ? 'border-[var(--solar-gold)] bg-[var(--solar-soft)] text-[var(--solar-gold)]'
                        : isDark
                          ? 'border-[var(--border-subtle)] bg-[#0b132b]/85 text-[var(--text-muted)] group-hover:text-[var(--text-primary)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]/92 text-[var(--text-muted)] group-hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {entry.period}
                  </span>

                  {/* Planetary / Star Beacon Core */}
                  <span className="relative flex items-center justify-center">
                    {(isSelected || isRecorded) && (
                      <span
                        aria-hidden="true"
                        className={`absolute -inset-2.5 rounded-full border ${
                          isUpcoming ? 'border-dashed' : ''
                        }`}
                        style={{
                          borderColor: accent,
                          opacity: isSelected ? 0.9 : 0.45,
                          boxShadow: isSelected ? `0 0 18px ${halo}` : 'none',
                        }}
                      />
                    )}
                    <span
                      aria-hidden="true"
                      className={`block rounded-full transition-transform duration-200 motion-reduce:transition-none ${
                        isSelected || isHovered ? 'scale-125' : 'group-hover:scale-125'
                      } ${isUpcoming ? 'border-2 border-dashed' : ''}`}
                      style={{
                        width: isRecorded ? '15px' : isSelected ? '13px' : '11px',
                        height: isRecorded ? '15px' : isSelected ? '13px' : '11px',
                        backgroundColor: isUpcoming ? 'transparent' : accent,
                        borderColor: accent,
                        boxShadow: isUpcoming
                          ? 'none'
                          : isSelected || isHovered
                            ? `0 0 18px ${halo}, 0 0 6px ${accent}`
                            : `0 0 10px ${halo}`,
                      }}
                    />
                  </span>

                  {/* Short Milestone Title Beneath Node */}
                  <span
                    className={`mt-2 whitespace-nowrap rounded px-1.5 py-0.5 text-[10.5px] leading-tight transition-colors lg:text-[11px] ${
                      isSelected
                        ? isDark
                          ? 'bg-[#0b132b]/95 font-semibold text-[var(--solar-bright)]'
                          : 'bg-[var(--bg-surface)]/95 font-semibold text-[var(--solar-gold)]'
                        : isDark
                          ? 'bg-[#0b132b]/72 font-medium text-[var(--text-primary)]'
                          : 'bg-[var(--bg-surface)]/85 font-medium text-[var(--text-primary)]'
                    }`}
                  >
                    {entry.number} · {entry.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Selected Milestone Brief Telemetry Ribbon */}
      {selectedEntry && (
        <div className="relative z-20 border-t border-[var(--border-subtle)]/75 px-4 py-3 sm:px-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedEntry.id}
              data-testid="journey-selected-ribbon"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.18 }}
              className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
            >
              <div className="flex min-w-0 flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span
                  className="font-mono-tech text-[9.5px] font-medium tracking-[0.18em] uppercase"
                  style={{ color: ACCENT_COLOR[selectedEntry.accent] }}
                >
                  {PHASE_LABEL[selectedEntry.phase]}
                </span>
                <span
                  data-testid="journey-ribbon-title"
                  className="font-display text-sm font-semibold text-[var(--text-primary)]"
                >
                  {selectedEntry.title}
                </span>
                <span className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  — {selectedEntry.summary}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};
