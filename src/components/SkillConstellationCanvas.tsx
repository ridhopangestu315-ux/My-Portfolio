import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { CONSTELLATION_BRIDGES, SKILLS_DATA } from '../data/skills';
import { ConstellationAccent, SkillCategory, SkillCategoryId, SkillEntry } from '../types/portfolio';

export interface SelectedSkillRef {
  category: SkillCategory;
  skill: SkillEntry;
}

interface SkillConstellationCanvasProps {
  activeCategory: 'ALL' | SkillCategoryId;
  selectedSkillId: string;
  onSelectSkill: (skillId: string) => void;
  onSelectCategory: (categoryId: 'ALL' | SkillCategoryId) => void;
  onResetFilter: () => void;
}

interface AccentPalette {
  core: string;
  haloDark: string;
  haloLight: string;
  lineActiveDark: string;
  lineActiveLight: string;
  lineIdleDark: string;
  lineIdleLight: string;
  badgeText: string;
}

const ACCENT_PALETTES: Record<ConstellationAccent, AccentPalette> = {
  gold: {
    core: 'var(--solar-gold)',
    haloDark: 'rgba(245, 193, 92, 0.42)',
    haloLight: 'rgba(154, 101, 24, 0.28)',
    lineActiveDark: 'rgba(245, 193, 92, 0.68)',
    lineActiveLight: 'rgba(154, 101, 24, 0.62)',
    lineIdleDark: 'rgba(245, 193, 92, 0.24)',
    lineIdleLight: 'rgba(154, 101, 24, 0.26)',
    badgeText: 'text-[var(--solar-gold)]',
  },
  blue: {
    core: 'var(--accent)',
    haloDark: 'rgba(120, 152, 255, 0.44)',
    haloLight: 'rgba(44, 78, 196, 0.28)',
    lineActiveDark: 'rgba(120, 152, 255, 0.72)',
    lineActiveLight: 'rgba(44, 78, 196, 0.64)',
    lineIdleDark: 'rgba(120, 152, 255, 0.25)',
    lineIdleLight: 'rgba(44, 78, 196, 0.26)',
    badgeText: 'text-[var(--accent)]',
  },
  violet: {
    core: 'var(--accent-violet)',
    haloDark: 'rgba(167, 148, 255, 0.44)',
    haloLight: 'rgba(90, 66, 196, 0.28)',
    lineActiveDark: 'rgba(167, 148, 255, 0.72)',
    lineActiveLight: 'rgba(90, 66, 196, 0.64)',
    lineIdleDark: 'rgba(167, 148, 255, 0.26)',
    lineIdleLight: 'rgba(90, 66, 196, 0.26)',
    badgeText: 'text-[var(--accent-violet)]',
  },
};

/** Subtle deterministic ambient dust stars inside the observatory canvas */
const AMBIENT_STARS = [
  { x: 6, y: 9, r: 1.1, o: 0.45 },
  { x: 18, y: 6, r: 0.9, o: 0.35 },
  { x: 37, y: 8, r: 1.2, o: 0.4 },
  { x: 52, y: 7, r: 0.9, o: 0.32 },
  { x: 71, y: 9, r: 1.1, o: 0.42 },
  { x: 93, y: 12, r: 1.0, o: 0.38 },
  { x: 5, y: 39, r: 1.0, o: 0.35 },
  { x: 37, y: 38, r: 1.2, o: 0.46 },
  { x: 75, y: 39, r: 0.9, o: 0.36 },
  { x: 94, y: 45, r: 1.2, o: 0.42 },
  { x: 8, y: 73, r: 0.9, o: 0.34 },
  { x: 38, y: 76, r: 1.1, o: 0.4 },
  { x: 57, y: 84, r: 1.2, o: 0.44 },
  { x: 94, y: 69, r: 0.9, o: 0.35 },
  { x: 48, y: 92, r: 1.0, o: 0.38 },
  { x: 64, y: 91, r: 0.9, o: 0.3 },
];

/** Decorative mobile overview hub filaments connecting the 7 category hubs */
const MOBILE_HUB_LINKS: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [0, 3],
  [1, 4],
  [3, 4],
  [2, 4],
  [3, 5],
  [4, 5],
  [4, 6],
  [2, 6],
];

export const SkillConstellationCanvas: React.FC<SkillConstellationCanvasProps> = ({
  activeCategory,
  selectedSkillId,
  onSelectSkill,
  onSelectCategory,
  onResetFilter,
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [containerWidth, setContainerWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1024
  );
  const [hoveredSkillId, setHoveredSkillId] = useState<string | null>(null);
  const [hoveredCatId, setHoveredCatId] = useState<SkillCategoryId | null>(null);

  // Track observatory container width cleanly via ResizeObserver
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

  const isCompactMobile = containerWidth < 540;
  const isFiltered = activeCategory !== 'ALL';

  const visibleCategories = useMemo(
    () =>
      isFiltered
        ? SKILLS_DATA.filter((category) => category.id === activeCategory)
        : SKILLS_DATA,
    [activeCategory, isFiltered]
  );

  const visibleFlatNodes = useMemo(
    () =>
      visibleCategories.flatMap((category) =>
        category.items.map((skill) => ({ category, skill }))
      ),
    [visibleCategories]
  );

  const skillById = useMemo(() => {
    const map = new Map<string, SelectedSkillRef>();
    for (const category of SKILLS_DATA) {
      for (const skill of category.items) {
        map.set(skill.id, { category, skill });
      }
    }
    return map;
  }, []);

  const selectedEntry = skillById.get(selectedSkillId) ?? visibleFlatNodes[0] ?? null;
  const highlightedCategoryId =
    hoveredCatId ??
    (hoveredSkillId ? skillById.get(hoveredSkillId)?.category.id ?? null : null) ??
    selectedEntry?.category.id ??
    null;

  // Keyboard arrow navigation across visible star nodes
  const handleStarKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    const total = visibleFlatNodes.length;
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
      const target = visibleFlatNodes[nextIndex];
      onSelectSkill(target.skill.id);
      const nextBtn = containerRef.current?.querySelector<HTMLButtonElement>(
        `[data-constellation-node="${target.skill.id}"]`
      );
      nextBtn?.focus();
    }
  };

  // Mobile overview mode: shows 7 spacious tappable category constellation hubs when "Semua" is active
  const showMobileHubOverview = isCompactMobile && !isFiltered;

  return (
    <div
      ref={containerRef}
      data-testid="constellation-canvas"
      className={`theme-transition relative w-full overflow-hidden rounded-lg border ${
        isDark
          ? 'border-[var(--border-subtle)] bg-[#090f22]/78 shadow-[var(--shadow-subtle)]'
          : 'border-[var(--border-strong)]/70 bg-[var(--bg-surface)]/86 shadow-[var(--shadow-subtle)]'
      }`}
    >
      {/* Subtle Cosmic Nebula & Equatorial Grid Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: isDark
            ? 'radial-gradient(circle at 22% 26%, rgba(245, 193, 92, 0.11) 0%, transparent 46%), radial-gradient(circle at 56% 52%, rgba(167, 148, 255, 0.11) 0%, transparent 48%), radial-gradient(circle at 82% 76%, rgba(120, 152, 255, 0.1) 0%, transparent 44%)'
            : 'radial-gradient(circle at 22% 26%, rgba(201, 151, 75, 0.12) 0%, transparent 48%), radial-gradient(circle at 56% 52%, rgba(90, 66, 196, 0.08) 0%, transparent 48%), radial-gradient(circle at 82% 76%, rgba(44, 78, 196, 0.08) 0%, transparent 44%)',
        }}
      />

      {/* Top Observatory Telemetry Strip */}
      <div className="relative z-20 flex items-center justify-between gap-3 border-b border-[var(--border-subtle)]/80 px-4 py-2.5 sm:px-5">
        <div className="flex min-w-0 items-center gap-2">
          <Sparkles aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[var(--solar-gold)]" />
          <span className="font-mono-tech truncate text-[10px] tracking-[0.18em] text-[var(--text-secondary)] uppercase sm:tracking-[0.2em]">
            {isFiltered && visibleCategories[0]
              ? `KLASTER ${visibleCategories[0].index} · ${isCompactMobile ? visibleCategories[0].shortTitle : visibleCategories[0].title}`
              : showMobileHubOverview
                ? 'PETA KONSTELASI · PILIH KLASTER'
                : 'PETA KONSTELASI · 07 KLASTER TEKNOLOGI'}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {isFiltered ? (
            <button
              type="button"
              onClick={onResetFilter}
              data-testid="canvas-reset-filter"
              className="font-mono-tech inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-2.5 py-1 text-[9.5px] tracking-[0.16em] text-[var(--text-secondary)] uppercase transition-colors hover:border-[var(--solar-gold)] hover:text-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
            >
              <RotateCcw aria-hidden="true" className="h-3 w-3" />
              <span>SEMUA</span>
            </button>
          ) : (
            <span className="font-mono-tech hidden text-[9.5px] tracking-[0.18em] text-[var(--text-muted)] uppercase sm:inline">
              KLIK TITIK BINTANG UNTUK DETAIL
            </span>
          )}
        </div>
      </div>

      {/* Main Interactive Star Map Surface */}
      <div
        className={`relative w-full select-none ${
          showMobileHubOverview
            ? 'h-[268px]'
            : isCompactMobile
              ? 'h-[258px]'
              : 'h-[430px] xl:h-[455px]'
        }`}
      >
        {/* SVG Astronomical Coordinate Rings, Ambient Stars & Constellation Lines */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          {/* Delicate Celestial Coordinate Arcs */}
          <ellipse
            cx="50"
            cy="50"
            rx="42"
            ry="38"
            fill="none"
            stroke="var(--border-subtle)"
            strokeWidth="0.18"
            strokeDasharray="1.2 1.8"
          />
          <ellipse
            cx="50"
            cy="50"
            rx="24"
            ry="22"
            fill="none"
            stroke="var(--border-subtle)"
            strokeWidth="0.16"
          />
          <line x1="50" y1="4" x2="50" y2="96" stroke="var(--grid-line)" strokeWidth="0.16" />
          <line x1="4" y1="50" x2="96" y2="50" stroke="var(--grid-line)" strokeWidth="0.16" />

          {/* Faint Ambient Starfield Dust */}
          {AMBIENT_STARS.map((star, idx) => (
            <circle
              key={idx}
              cx={star.x}
              cy={star.y}
              r={star.r * 0.28}
              fill={isDark ? '#e8e6df' : '#6c5a3e'}
              opacity={isDark ? star.o : star.o * 0.65}
            />
          ))}

          {/* Mode A: Mobile 7-Hub Overview Filaments */}
          {showMobileHubOverview &&
            MOBILE_HUB_LINKS.map(([aIdx, bIdx], idx) => {
              const catA = SKILLS_DATA[aIdx];
              const catB = SKILLS_DATA[bIdx];
              if (!catA || !catB) return null;
              return (
                <line
                  key={idx}
                  x1={catA.hubPos.x}
                  y1={catA.hubPos.y}
                  x2={catB.hubPos.x}
                  y2={catB.hubPos.y}
                  stroke={isDark ? 'rgba(158, 182, 224, 0.24)' : 'rgba(138, 106, 66, 0.28)'}
                  strokeWidth="0.28"
                  strokeDasharray="1 1.4"
                />
              );
            })}

          {/* Mode B: Inter-Constellation Delicate Bridges on Full Multi-Cluster Map */}
          {!showMobileHubOverview &&
            !isFiltered &&
            CONSTELLATION_BRIDGES.map((bridge, idx) => {
              const from = skillById.get(bridge.fromSkillId);
              const to = skillById.get(bridge.toSkillId);
              if (!from || !to) return null;
              return (
                <line
                  key={idx}
                  x1={from.skill.skyPos.x}
                  y1={from.skill.skyPos.y}
                  x2={to.skill.skyPos.x}
                  y2={to.skill.skyPos.y}
                  stroke={isDark ? 'rgba(158, 182, 224, 0.12)' : 'rgba(138, 106, 66, 0.18)'}
                  strokeWidth="0.18"
                  strokeDasharray="0.9 1.6"
                />
              );
            })}

          {/* Mode B: Active & Idle Intra-Constellation Lines */}
          {!showMobileHubOverview &&
            visibleCategories.map((category) => {
              const palette = ACCENT_PALETTES[category.accent];
              const isClusterActive = isFiltered || highlightedCategoryId === category.id;
              const strokeColor = isClusterActive
                ? isDark
                  ? palette.lineActiveDark
                  : palette.lineActiveLight
                : isDark
                  ? palette.lineIdleDark
                  : palette.lineIdleLight;

              return category.connections.map(([fromIdx, toIdx], lineIdx) => {
                const a = category.items[fromIdx];
                const b = category.items[toIdx];
                if (!a || !b) return null;
                const posA = isFiltered ? a.focusPos : a.skyPos;
                const posB = isFiltered ? b.focusPos : b.skyPos;
                return (
                  <line
                    key={`${category.id}-${lineIdx}`}
                    x1={posA.x}
                    y1={posA.y}
                    x2={posB.x}
                    y2={posB.y}
                    stroke={strokeColor}
                    strokeWidth={isClusterActive ? '0.36' : '0.24'}
                    className="transition-all duration-300"
                  />
                );
              });
            })}
        </svg>

        {/* Interactive Nodes Layer */}
        <AnimatePresence mode="wait">
          {showMobileHubOverview ? (
            <motion.div
              key="mobile-hub-overview"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="absolute inset-0 z-10"
            >
              {SKILLS_DATA.map((category) => {
                const palette = ACCENT_PALETTES[category.accent];
                const isSelectedCluster = selectedEntry?.category.id === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    data-mobile-hub={category.id}
                    onClick={() => onSelectCategory(category.id)}
                    aria-label={`Buka konstelasi ${category.title} (${category.items.length} keahlian)`}
                    style={{
                      left: `${category.hubPos.x}%`,
                      top: `${category.hubPos.y}%`,
                    }}
                    className="group absolute flex min-h-[44px] min-w-[44px] -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center justify-center rounded-md px-1 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
                  >
                    <span
                      aria-hidden="true"
                      className="relative flex h-4 w-4 items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-125"
                      style={{
                        backgroundColor: palette.core,
                        boxShadow: `0 0 ${isSelectedCluster ? 18 : 12}px ${isDark ? palette.haloDark : palette.haloLight}`,
                      }}
                    >
                      <span
                        className="absolute -inset-1.5 rounded-full border opacity-55"
                        style={{ borderColor: palette.core }}
                      />
                    </span>
                    <span
                      className={`mt-1.5 whitespace-nowrap rounded px-1.5 py-0.5 text-[10px] font-medium leading-none tracking-[0.02em] ${
                        isDark
                          ? 'bg-[#090f22]/85 text-[var(--text-primary)]'
                          : 'bg-[var(--bg-surface)]/90 text-[var(--text-primary)]'
                      }`}
                    >
                      {category.shortTitle}{' '}
                      <span className={`font-mono-tech text-[9px] ${palette.badgeText}`}>
                        ({category.items.length})
                      </span>
                    </span>
                  </button>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key={isFiltered ? `cluster-${activeCategory}` : 'all-constellations'}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 z-10"
            >
              {/* Subtle Cluster Index Labels on Full Desktop/Tablet Sky Map */}
              {!isFiltered &&
                visibleCategories.map((category) => {
                  const avgX =
                    category.items.reduce((sum, item) => sum + item.skyPos.x, 0) /
                    category.items.length;
                  const minY = Math.min(...category.items.map((item) => item.skyPos.y));
                  const labelY = Math.max(5.5, minY - 6.8);
                  const isHighlighted = highlightedCategoryId === category.id;
                  const palette = ACCENT_PALETTES[category.accent];

                  return (
                    <button
                      key={`cluster-label-${category.id}`}
                      type="button"
                      onClick={() => onSelectCategory(category.id)}
                      onMouseEnter={() => setHoveredCatId(category.id)}
                      onMouseLeave={() => setHoveredCatId(null)}
                      style={{ left: `${avgX}%`, top: `${labelY}%` }}
                      className={`font-mono-tech absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer whitespace-nowrap rounded px-1.5 py-0.5 text-[8.5px] tracking-[0.18em] uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] lg:text-[9px] ${
                        isHighlighted
                          ? `${palette.badgeText} opacity-100`
                          : 'text-[var(--text-muted)] opacity-75 hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {category.index} · {category.shortTitle}
                    </button>
                  );
                })}

              {/* Interactive Skill Star Nodes */}
              {visibleFlatNodes.map(({ category, skill }, flatIndex) => {
                const pos = isFiltered ? skill.focusPos : skill.skyPos;
                const isSelected = selectedEntry?.skill.id === skill.id;
                const isHovered = hoveredSkillId === skill.id;
                const isClusterActive = isFiltered || highlightedCategoryId === category.id;
                const palette = ACCENT_PALETTES[category.accent];

                const dotPx =
                  skill.starSize === 'lg'
                    ? isSelected
                      ? 14
                      : 11
                    : skill.starSize === 'md'
                      ? isSelected
                        ? 13
                        : 9.5
                      : isSelected
                        ? 12
                        : 8.5;

                const labelText = skill.shortLabel ?? skill.name;

                return (
                  <button
                    key={skill.id}
                    type="button"
                    data-constellation-node={skill.id}
                    data-constellation-category={category.id}
                    aria-pressed={isSelected}
                    aria-label={`${skill.name} — Kategori ${category.title}`}
                    onClick={() => onSelectSkill(skill.id)}
                    onMouseEnter={() => setHoveredSkillId(skill.id)}
                    onMouseLeave={() => setHoveredSkillId(null)}
                    onKeyDown={(e) => handleStarKeyDown(e, flatIndex)}
                    style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                    className="group absolute flex min-h-[44px] min-w-[44px] -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center justify-center rounded-md px-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
                  >
                    {/* Luminous Star Core + Active Halo */}
                    <span className="relative flex items-center justify-center">
                      {isSelected && (
                        <span
                          aria-hidden="true"
                          className="absolute -inset-2.5 rounded-full border opacity-85"
                          style={{
                            borderColor: palette.core,
                            boxShadow: `0 0 18px ${isDark ? palette.haloDark : palette.haloLight}`,
                          }}
                        />
                      )}
                      <span
                        aria-hidden="true"
                        className={`block rounded-full transition-transform duration-200 ${
                          isSelected || isHovered ? 'scale-125' : 'group-hover:scale-125'
                        }`}
                        style={{
                          width: `${dotPx}px`,
                          height: `${dotPx}px`,
                          backgroundColor: palette.core,
                          boxShadow:
                            isSelected || isHovered
                              ? `0 0 18px ${isDark ? palette.haloDark : palette.haloLight}, 0 0 6px ${palette.core}`
                              : `0 0 10px ${isDark ? palette.haloDark : palette.haloLight}`,
                          opacity: isClusterActive || isSelected ? 1 : 0.72,
                        }}
                      />
                    </span>

                    {/* Crisp Legible Star Label (never truncated with ellipsis) */}
                    <span
                      className={`mt-1.5 whitespace-nowrap rounded px-1.5 py-0.5 text-[10.5px] leading-tight transition-colors sm:text-[11px] ${
                        isSelected
                          ? isDark
                            ? 'bg-[#0b132b]/95 font-semibold text-[var(--solar-bright)]'
                            : 'bg-[var(--bg-surface)]/95 font-semibold text-[var(--solar-gold)]'
                          : isHovered || isClusterActive
                            ? isDark
                              ? 'bg-[#0b132b]/82 font-medium text-[var(--text-primary)]'
                              : 'bg-[var(--bg-surface)]/88 font-medium text-[var(--text-primary)]'
                            : isDark
                              ? 'bg-[#0b132b]/65 text-[var(--text-secondary)]'
                              : 'bg-[var(--bg-surface)]/75 text-[var(--text-secondary)]'
                      }`}
                    >
                      {labelText}
                    </span>
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Legend Strip */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)]/80 px-4 py-2 text-[10px] sm:px-5">
        <div className="flex flex-wrap items-center gap-3.5">
          <span className="inline-flex items-center gap-1.5 font-mono-tech text-[9.5px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
            <span className="h-2 w-2 rounded-full bg-[var(--solar-gold)]" aria-hidden="true" />
            Pemrograman · Desain · Sistem
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono-tech text-[9.5px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
            Web · Tools
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono-tech text-[9.5px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
            <span className="h-2 w-2 rounded-full bg-[var(--accent-violet)]" aria-hidden="true" />
            Basis Data · AI &amp; Kolaborasi
          </span>
        </div>

        <span className="font-mono-tech hidden text-[9.5px] tracking-[0.16em] text-[var(--text-muted)] uppercase md:inline">
          GUNAKAN PANAH [← →] UNTUK BERPINDAH TITIK
        </span>
      </div>
    </div>
  );
};
