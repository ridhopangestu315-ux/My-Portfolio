import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Compass, RotateCcw } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { TimelineEntry } from '../types/portfolio';
import { JourneyPlanetMarker } from './journey/JourneyPlanetMarker';
import { JOURNEY_TONE_STYLES, resolveJourneyTone } from './journey/journeyVisualTone';

interface JourneyOrbitalMapProps {
  entries: TimelineEntry[];
  selectedId: string;
  isFiltered: boolean;
  onSelect: (id: string) => void;
  onResetFilter: () => void;
}

const PHASE_TELEMETRY_LABEL: Record<TimelineEntry['phase'], string> = {
  recorded: 'RIWAYAT AKADEMIK · TERCATAT',
  ongoing: 'PROSES BELAJAR · SEDANG BERLANGSUNG',
  upcoming: 'ASPIRASI · RENCANA BERIKUTNYA',
};

const AMBIENT_STARS = [
  { x: 6, y: 18, r: 1.0, o: 0.46 },
  { x: 18, y: 12, r: 0.9, o: 0.36 },
  { x: 34, y: 16, r: 1.1, o: 0.42 },
  { x: 52, y: 10, r: 0.9, o: 0.38 },
  { x: 68, y: 16, r: 1.1, o: 0.44 },
  { x: 84, y: 14, r: 1.0, o: 0.4 },
  { x: 94, y: 24, r: 0.9, o: 0.36 },
  { x: 12, y: 82, r: 1.0, o: 0.38 },
  { x: 42, y: 86, r: 0.9, o: 0.34 },
  { x: 74, y: 84, r: 1.1, o: 0.42 },
  { x: 92, y: 78, r: 0.9, o: 0.36 },
];

/**
 * Evaluates a sweeping cosmic orbital arc across SVG percentage coordinates (0..100).
 */
function computeArcPoint(index: number, total: number): { x: number; y: number } {
  if (total <= 1) {
    return { x: 50, y: 48 };
  }
  const t = index / (total - 1);
  const x = 9.5 + t * 81;
  const y = 60 - Math.sin(t * Math.PI) * 22 + Math.cos(t * Math.PI * 2) * 3;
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
      className={`theme-transition relative w-full overflow-hidden rounded-[22px] border backdrop-blur-md ${
        isDark
          ? 'border-[var(--solar-line)]/30 bg-[#070d1f]/54 shadow-[0_24px_66px_rgba(0,0,0,0.46),inset_0_1px_0_rgba(248,206,116,0.16)]'
          : 'border-[var(--solar-line)]/40 bg-[var(--bg-surface)]/80 shadow-[0_20px_52px_rgba(14,27,45,0.09),inset_0_1px_0_rgba(255,255,255,0.82)]'
      }`}
    >
      {/* Internal Thematic Cosmic Glow (Gold Origin -> Blue Learning -> Violet Exploration) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: isDark
            ? 'radial-gradient(circle at 14% 58%, rgba(248, 206, 116, 0.14) 0%, transparent 40%), radial-gradient(circle at 46% 36%, rgba(120, 152, 255, 0.11) 0%, transparent 44%), radial-gradient(circle at 66% 38%, rgba(167, 148, 255, 0.12) 0%, transparent 44%)'
            : 'radial-gradient(circle at 14% 58%, rgba(214, 162, 74, 0.13) 0%, transparent 42%), radial-gradient(circle at 46% 36%, rgba(44, 78, 196, 0.06) 0%, transparent 44%), radial-gradient(circle at 66% 38%, rgba(90, 66, 196, 0.06) 0%, transparent 44%)',
        }}
      />

      {/* Top Observatory Strip */}
      <div className="relative z-20 flex items-center justify-between gap-3 border-b border-[var(--border-subtle)]/65 px-4 py-2.5 sm:px-5">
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
              KLIK PLANET ATAU GUNAKAN PANAH [← →]
            </span>
          )}
        </div>
      </div>

      {/* Responsive Orbital Trajectory Body */}
      {isCompactMobile ? (
        /* Purpose-Built Mobile Planetary Waypoint Strip */
        <div className="relative z-10 px-4 py-4">
          <div
            role="list"
            aria-label="Tahapan perjalanan orbital"
            className="-mx-1 flex items-center gap-2.5 overflow-x-auto px-1 pb-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {entries.map((entry, idx) => {
              const isSelected = selectedEntry?.id === entry.id;
              const tone = resolveJourneyTone(entry);
              const toneStyle = JOURNEY_TONE_STYLES[tone];

              return (
                <button
                  key={entry.id}
                  type="button"
                  data-journey-node={entry.id}
                  aria-pressed={isSelected}
                  aria-label={`${entry.number} — ${entry.title} (${entry.period})`}
                  onClick={() => onSelect(entry.id)}
                  onKeyDown={(e) => handleNodeKeyDown(e, idx)}
                  className={`inline-flex min-h-[46px] shrink-0 cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-full border px-3.5 py-2 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] ${
                    tone === 'upcoming' ? 'border-dashed' : ''
                  } ${
                    isSelected
                      ? 'border-[var(--solar-gold)] bg-[var(--solar-soft)] text-[var(--text-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-glass)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <JourneyPlanetMarker
                    entry={entry}
                    sizePx={16}
                    isSelected={isSelected}
                    isDark={isDark}
                  />
                  <span className={`font-mono-tech text-[10px] tracking-[0.16em] ${toneStyle.textClass}`}>
                    {entry.number}
                  </span>
                  <span className="text-xs font-medium">{entry.shortTitle}</span>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        /* Tablet & Desktop Sweeping Cosmic Orbital Arc with Miniature Planetary Markers */
        <div className="relative h-[240px] w-full select-none lg:h-[268px]">
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <defs>
              <linearGradient id="journey-arc-gradient" x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor={isDark ? '#f8ce74' : '#9a6518'} stopOpacity="0.85" />
                <stop offset="28%" stopColor={isDark ? '#7898ff' : '#2c4ec4'} stopOpacity="0.72" />
                <stop offset="58%" stopColor={isDark ? '#a794ff' : '#5a42c4'} stopOpacity="0.74" />
                <stop offset="82%" stopColor={isDark ? '#7898ff' : '#2c4ec4'} stopOpacity="0.68" />
                <stop offset="100%" stopColor={isDark ? '#f8ce74' : '#9a6518'} stopOpacity="0.55" />
              </linearGradient>
              <filter id="journey-arc-glow" x="-15%" y="-30%" width="130%" height="160%">
                <feGaussianBlur stdDeviation="0.55" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Concentric Celestial Reference Arcs */}
            <ellipse
              cx="50"
              cy="92"
              rx="60"
              ry="70"
              fill="none"
              stroke="var(--border-subtle)"
              strokeWidth="0.18"
              strokeDasharray="1.1 1.7"
            />
            <ellipse
              cx="50"
              cy="96"
              rx="44"
              ry="50"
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
                opacity={isDark ? star.o : star.o * 0.56}
              />
            ))}

            {/* Luminous Orbital Trajectory Segments (Solid through 01..05, Dashed into future aspiration 06) */}
            {plotted.slice(0, -1).map((item, idx) => {
              const next = plotted[idx + 1];
              const isFutureSegment = next.entry.phase === 'upcoming';
              const midX = (item.pos.x + next.pos.x) / 2;
              const midY = (item.pos.y + next.pos.y) / 2 - 4.2;
              return (
                <path
                  key={`${item.entry.id}-${next.entry.id}`}
                  d={`M ${item.pos.x} ${item.pos.y} Q ${midX} ${midY} ${next.pos.x} ${next.pos.y}`}
                  fill="none"
                  stroke={isFutureSegment ? 'var(--solar-line)' : 'url(#journey-arc-gradient)'}
                  strokeWidth={isFutureSegment ? '0.36' : '0.46'}
                  strokeDasharray={isFutureSegment ? '1.3 1.4' : undefined}
                  filter={isDark && !isFutureSegment ? 'url(#journey-arc-glow)' : undefined}
                />
              );
            })}
          </svg>

          {/* Interactive Planetary Milestone Nodes Along the Orbital Curve */}
          <div className="absolute inset-0 z-10">
            {plotted.map(({ entry, pos }, idx) => {
              const isSelected = selectedEntry?.id === entry.id;
              const isHovered = hoveredId === entry.id;
              const tone = resolveJourneyTone(entry);
              const toneStyle = JOURNEY_TONE_STYLES[tone];
              const planetPx = tone === 'gold' ? 24 : isSelected ? 22 : 19;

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
                  {/* Period Pill Above Planet */}
                  <span
                    className={`font-mono-tech mb-2.5 whitespace-nowrap rounded-full border px-2 py-0.5 text-[8.5px] tracking-[0.14em] uppercase transition-colors lg:text-[9px] ${
                      tone === 'upcoming' ? 'border-dashed' : ''
                    } ${
                      isSelected
                        ? `border-[var(--solar-gold)] bg-[var(--solar-soft)] ${toneStyle.textClass}`
                        : isDark
                          ? 'border-[var(--border-subtle)] bg-[#0b132b]/88 text-[var(--text-muted)] group-hover:text-[var(--text-primary)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]/94 text-[var(--text-muted)] group-hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {entry.period}
                  </span>

                  {/* Miniature Astronomical Planet Marker */}
                  <JourneyPlanetMarker
                    entry={entry}
                    sizePx={planetPx}
                    isSelected={isSelected}
                    isHovered={isHovered}
                    isDark={isDark}
                  />

                  {/* Short Milestone Title Beneath Planet */}
                  <span
                    className={`mt-2.5 whitespace-nowrap rounded px-1.5 py-0.5 text-[10.5px] leading-tight transition-colors lg:text-[11px] ${
                      isSelected
                        ? isDark
                          ? 'bg-[#0b132b]/95 font-semibold text-[var(--solar-bright)]'
                          : 'bg-[var(--bg-surface)]/95 font-semibold text-[var(--solar-gold)]'
                        : isDark
                          ? 'bg-[#0b132b]/76 font-medium text-[var(--text-primary)]'
                          : 'bg-[var(--bg-surface)]/88 font-medium text-[var(--text-primary)]'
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
        <div className="relative z-20 border-t border-[var(--border-subtle)]/65 px-4 py-3 sm:px-5">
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
                  className={`font-mono-tech text-[9.5px] font-medium tracking-[0.18em] uppercase ${JOURNEY_TONE_STYLES[resolveJourneyTone(selectedEntry)].textClass}`}
                >
                  {PHASE_TELEMETRY_LABEL[selectedEntry.phase]}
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
