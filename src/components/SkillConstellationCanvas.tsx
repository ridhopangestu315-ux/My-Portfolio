import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { CONSTELLATION_BRIDGES, SKILLS_DATA } from '../data/skills';
import { ConstellationAccent, SkillCategory, SkillCategoryId, SkillEntry } from '../types/portfolio';
import { resolveAssetUrl } from '../utils/assetUrl';

interface SkillConstellationCanvasProps {
  activeCategory: 'ALL' | SkillCategoryId;
  selectedSkillId: string | null;
  onSelectSkill: (skillId: string | null) => void;
  onSelectCategory: (categoryId: 'ALL' | SkillCategoryId) => void;
  onResetFilter: () => void;
}

interface AccentPalette {
  core: string;
  pillBorderDark: string;
  pillBorderLight: string;
  pillTextDark: string;
  pillTextLight: string;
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
    pillBorderDark: 'rgba(245, 193, 92, 0.52)',
    pillBorderLight: 'rgba(154, 101, 24, 0.5)',
    pillTextDark: '#f6d68e',
    pillTextLight: '#7b4e0d',
    haloDark: 'rgba(245, 193, 92, 0.48)',
    haloLight: 'rgba(154, 101, 24, 0.3)',
    lineActiveDark: 'rgba(245, 193, 92, 0.72)',
    lineActiveLight: 'rgba(154, 101, 24, 0.66)',
    lineIdleDark: 'rgba(245, 193, 92, 0.3)',
    lineIdleLight: 'rgba(154, 101, 24, 0.3)',
    badgeText: 'text-[var(--solar-gold)]',
  },
  blue: {
    core: 'var(--accent)',
    pillBorderDark: 'rgba(120, 152, 255, 0.54)',
    pillBorderLight: 'rgba(44, 78, 196, 0.48)',
    pillTextDark: '#b8ccff',
    pillTextLight: '#1e3fb0',
    haloDark: 'rgba(120, 152, 255, 0.48)',
    haloLight: 'rgba(44, 78, 196, 0.3)',
    lineActiveDark: 'rgba(120, 152, 255, 0.74)',
    lineActiveLight: 'rgba(44, 78, 196, 0.66)',
    lineIdleDark: 'rgba(120, 152, 255, 0.3)',
    lineIdleLight: 'rgba(44, 78, 196, 0.3)',
    badgeText: 'text-[var(--accent)]',
  },
  violet: {
    core: 'var(--accent-violet)',
    pillBorderDark: 'rgba(167, 148, 255, 0.54)',
    pillBorderLight: 'rgba(90, 66, 196, 0.48)',
    pillTextDark: '#d0c4ff',
    pillTextLight: '#4932a8',
    haloDark: 'rgba(167, 148, 255, 0.48)',
    haloLight: 'rgba(90, 66, 196, 0.3)',
    lineActiveDark: 'rgba(167, 148, 255, 0.74)',
    lineActiveLight: 'rgba(90, 66, 196, 0.66)',
    lineIdleDark: 'rgba(167, 148, 255, 0.32)',
    lineIdleLight: 'rgba(90, 66, 196, 0.3)',
    badgeText: 'text-[var(--accent-violet)]',
  },
};

/** Pill badge anchor coordinates on the full 7-cluster sky map (matching radial reference around central Sun) */
const CLUSTER_PILL_POS: Record<SkillCategoryId, { x: number; y: number }> = {
  'programming-languages': { x: 28, y: 6.5 },
  'web-development': { x: 72, y: 7.5 },
  database: { x: 84, y: 40 },
  'design-editing': { x: 80, y: 66.5 },
  'ai-creative-workflow': { x: 50, y: 65.5 },
  'tools-collaboration': { x: 17.5, y: 70.5 },
  'technology-systems': { x: 17.5, y: 40 },
};

/** Deterministic ambient star dust inside the sky canvas */
const AMBIENT_STARS = [
  { x: 5, y: 12, r: 1.1, o: 0.45 },
  { x: 14, y: 8, r: 0.9, o: 0.34 },
  { x: 47, y: 10, r: 1.2, o: 0.42 },
  { x: 56, y: 14, r: 0.9, o: 0.34 },
  { x: 92, y: 11, r: 1.1, o: 0.44 },
  { x: 95, y: 29, r: 1.0, o: 0.36 },
  { x: 4, y: 34, r: 1.0, o: 0.38 },
  { x: 42, y: 44, r: 1.1, o: 0.36 },
  { x: 64, y: 43, r: 1.0, o: 0.38 },
  { x: 95, y: 62, r: 1.1, o: 0.42 },
  { x: 6, y: 71, r: 0.9, o: 0.34 },
  { x: 33, y: 66, r: 1.0, o: 0.36 },
  { x: 67, y: 64, r: 1.0, o: 0.36 },
  { x: 14, y: 94, r: 1.1, o: 0.4 },
  { x: 50, y: 96, r: 1.0, o: 0.34 },
  { x: 93, y: 95, r: 0.9, o: 0.38 },
];

/** Decorative mobile overview filaments connecting the 7 category hubs around the center Sun */
const MOBILE_HUB_LINKS: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 0],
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
  const [sunImgError, setSunImgError] = useState(false);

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
    const map = new Map<string, { category: SkillCategory; skill: SkillEntry }>();
    for (const category of SKILLS_DATA) {
      for (const skill of category.items) {
        map.set(skill.id, { category, skill });
      }
    }
    return map;
  }, []);

  const selectedEntry = selectedSkillId ? (skillById.get(selectedSkillId) ?? null) : null;
  const highlightedCategoryId =
    hoveredCatId ??
    (hoveredSkillId ? (skillById.get(hoveredSkillId)?.category.id ?? null) : null) ??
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
    } else if (e.key === 'Escape') {
      e.preventDefault();
      if (isFiltered) {
        onResetFilter();
      } else {
        onSelectSkill(null);
      }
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

  const showMobileHubOverview = isCompactMobile && !isFiltered;

  return (
    <div
      ref={containerRef}
      data-testid="constellation-canvas"
      className={`theme-transition relative w-full overflow-hidden rounded-xl border ${
        isDark
          ? 'border-[var(--border-subtle)]/70 bg-[#080e20]/62'
          : 'border-[var(--border-strong)]/60 bg-[var(--bg-surface)]/80'
      }`}
    >
      {/* Atmospheric Cosmic Nebula Bloom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: isDark
            ? 'radial-gradient(circle at 50% 46%, rgba(245, 193, 92, 0.14) 0%, rgba(167, 148, 255, 0.08) 34%, rgba(120, 152, 255, 0.06) 58%, transparent 78%)'
            : 'radial-gradient(circle at 50% 46%, rgba(214, 162, 74, 0.14) 0%, rgba(90, 66, 196, 0.06) 38%, rgba(44, 78, 196, 0.05) 60%, transparent 80%)',
        }}
      />

      {/* Focused Category Header Bar (shown cleanly when zoomed into 1 category) */}
      {isFiltered && visibleCategories[0] && (
        <div className="relative z-20 flex items-center justify-between gap-3 border-b border-[var(--border-subtle)]/70 px-4 py-2.5 sm:px-5">
          <div className="flex min-w-0 items-center gap-2">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full"
              style={{ backgroundColor: ACCENT_PALETTES[visibleCategories[0].accent].core }}
            />
            <span className="font-mono-tech truncate text-[10px] tracking-[0.18em] text-[var(--text-secondary)] uppercase">
              KLASTER {visibleCategories[0].index} ·{' '}
              {isCompactMobile ? visibleCategories[0].shortTitle : visibleCategories[0].title}
            </span>
          </div>
          <button
            type="button"
            onClick={onResetFilter}
            data-testid="canvas-reset-filter"
            className="font-mono-tech inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-2.5 py-1 text-[9.5px] tracking-[0.16em] text-[var(--text-secondary)] uppercase transition-colors hover:border-[var(--solar-gold)] hover:text-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
          >
            <RotateCcw aria-hidden="true" className="h-3 w-3" />
            <span>SEMUA</span>
          </button>
        </div>
      )}

      {/* Main Interactive Star Map Surface */}
      <div
        className={`relative w-full select-none ${
          showMobileHubOverview
            ? 'h-[300px]'
            : isCompactMobile
              ? 'h-[265px]'
              : 'h-[490px] xl:h-[520px]'
        }`}
      >
        {/* SVG Orbital Rings, Ambient Dust & Constellation Lines */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          {/* Concentric Elliptical Orbital Guides around the Solar Core */}
          <ellipse
            cx="50"
            cy="46"
            rx="16"
            ry="13"
            fill="none"
            stroke="var(--orbit-track-warm)"
            strokeWidth="0.18"
            opacity="0.7"
          />
          <ellipse
            cx="50"
            cy="46"
            rx="32"
            ry="26"
            fill="none"
            stroke="var(--orbit-track-soft)"
            strokeWidth="0.18"
            strokeDasharray="1.1 1.6"
          />
          <ellipse
            cx="50"
            cy="46"
            rx="46"
            ry="40"
            fill="none"
            stroke="var(--orbit-track-soft)"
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

          {/* Mobile 7-Hub Overview Ring Filaments */}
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

          {/* Subtle Inter-Constellation Bridges on Full 7-Cluster Sky Map */}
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
                  stroke={isDark ? 'rgba(158, 182, 224, 0.13)' : 'rgba(138, 106, 66, 0.18)'}
                  strokeWidth="0.18"
                  strokeDasharray="0.9 1.6"
                />
              );
            })}

          {/* Intra-Constellation Lines */}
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
                    strokeWidth={isClusterActive ? '0.38' : '0.26'}
                    className="transition-all duration-300"
                  />
                );
              });
            })}
        </svg>

        {/* Central Luminous Solar Emblem (visible in Full 7-Constellation View & Mobile Overview) */}
        {!isFiltered && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[46%] z-[5] -translate-x-1/2 -translate-y-1/2"
          >
            <div
              className="animate-solar-pulse absolute -inset-4 rounded-full"
              style={{
                background: isDark
                  ? 'radial-gradient(circle, rgba(248, 206, 116, 0.42) 0%, rgba(245, 193, 92, 0.14) 55%, transparent 74%)'
                  : 'radial-gradient(circle, rgba(242, 186, 78, 0.38) 0%, rgba(201, 151, 75, 0.12) 55%, transparent 74%)',
              }}
            />
            <div
              className={`relative overflow-hidden rounded-full ${
                isCompactMobile ? 'h-12 w-12' : 'h-[76px] w-[76px] xl:h-[84px] xl:w-[84px]'
              }`}
              style={{
                background:
                  'radial-gradient(circle at 38% 36%, #fffdf2 0%, #ffe399 42%, #f4b64c 78%, #c77b24 100%)',
                boxShadow: isDark
                  ? '0 0 36px rgba(245, 193, 92, 0.52), 0 0 76px rgba(245, 193, 92, 0.22)'
                  : '0 0 28px rgba(226, 168, 66, 0.42), 0 0 54px rgba(201, 151, 75, 0.18)',
              }}
            >
              {!sunImgError && (
                <img
                  src={resolveAssetUrl('/assets/sun.jpg')}
                  alt=""
                  onError={() => setSunImgError(true)}
                  className="animate-solar-surface h-full w-full object-cover opacity-85 brightness-115 contrast-95"
                />
              )}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle at 38% 36%, rgba(255, 254, 240, 0.58) 0%, rgba(255, 224, 140, 0.22) 52%, rgba(245, 178, 66, 0.18) 100%)',
                }}
              />
            </div>
          </div>
        )}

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
                      className="relative flex h-3.5 w-3.5 items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-125"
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
                      className={`mt-1.5 whitespace-nowrap rounded-full border px-2 py-0.5 text-[9.5px] font-medium leading-none ${
                        isDark
                          ? 'bg-[#090f22]/90 text-[var(--text-primary)]'
                          : 'bg-[var(--bg-surface)]/92 text-[var(--text-primary)]'
                      }`}
                      style={{
                        borderColor: isDark ? palette.pillBorderDark : palette.pillBorderLight,
                      }}
                    >
                      {category.shortTitle}{' '}
                      <span className={`font-mono-tech text-[8.5px] ${palette.badgeText}`}>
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
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.985 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 z-10"
            >
              {/* Reference-Inspired Pill Headers above Each of the 7 Constellations */}
              {!isFiltered &&
                visibleCategories.map((category) => {
                  const pillPos = CLUSTER_PILL_POS[category.id];
                  const palette = ACCENT_PALETTES[category.accent];
                  const isHighlighted = highlightedCategoryId === category.id;

                  return (
                    <button
                      key={`cluster-pill-${category.id}`}
                      type="button"
                      onClick={() => onSelectCategory(category.id)}
                      onMouseEnter={() => setHoveredCatId(category.id)}
                      onMouseLeave={() => setHoveredCatId(null)}
                      style={{
                        left: `${pillPos.x}%`,
                        top: `${pillPos.y}%`,
                        borderColor: isDark ? palette.pillBorderDark : palette.pillBorderLight,
                        color: isDark ? palette.pillTextDark : palette.pillTextLight,
                      }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[10px] font-medium tracking-[0.02em] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] lg:text-[10.5px] ${
                        isDark ? 'bg-[#0b132b]/84' : 'bg-[var(--bg-surface)]/92'
                      } ${isHighlighted ? 'scale-[1.04] opacity-100' : 'opacity-90 hover:opacity-100'}`}
                    >
                      {category.title}
                    </button>
                  );
                })}

              {/* Interactive Skill Star Nodes */}
              {visibleFlatNodes.map(({ category, skill }, flatIndex) => {
                const pos = isFiltered ? skill.focusPos : skill.skyPos;
                const isSelected = selectedEntry?.skill.id === skill.id;
                const isHovered = hoveredSkillId === skill.id;
                const isClusterActive =
                  isFiltered || !highlightedCategoryId || highlightedCategoryId === category.id;
                const palette = ACCENT_PALETTES[category.accent];

                const dotPx =
                  skill.starSize === 'lg'
                    ? isSelected
                      ? 13
                      : 10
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
                    onClick={() => onSelectSkill(isSelected ? null : skill.id)}
                    onMouseEnter={() => setHoveredSkillId(skill.id)}
                    onMouseLeave={() => setHoveredSkillId(null)}
                    onKeyDown={(e) => handleStarKeyDown(e, flatIndex)}
                    style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                    className="group absolute flex min-h-[44px] min-w-[44px] -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center justify-center rounded-md px-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
                  >
                    <span className="relative flex items-center justify-center">
                      {isSelected && (
                        <span
                          aria-hidden="true"
                          className="absolute -inset-2.5 rounded-full border opacity-90"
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
                          opacity: isClusterActive || isSelected ? 1 : 0.62,
                        }}
                      />
                    </span>

                    <span
                      className={`mt-1 whitespace-nowrap rounded px-1.5 py-0.5 text-[10.5px] leading-tight transition-colors sm:text-[11px] ${
                        isSelected
                          ? isDark
                            ? 'bg-[#0b132b]/95 font-semibold text-[var(--solar-bright)]'
                            : 'bg-[var(--bg-surface)]/95 font-semibold text-[var(--solar-gold)]'
                          : isHovered || isClusterActive
                            ? isDark
                              ? 'bg-[#0b132b]/78 font-medium text-[var(--text-primary)]'
                              : 'bg-[var(--bg-surface)]/86 font-medium text-[var(--text-primary)]'
                            : isDark
                              ? 'bg-[#0b132b]/58 text-[var(--text-secondary)]'
                              : 'bg-[var(--bg-surface)]/70 text-[var(--text-secondary)]'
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

      {/* Simple Inline Selected-Node Caption Strip (lightweight highlight — NO side detail panel) */}
      <div className="relative z-20 min-h-[42px] border-t border-[var(--border-subtle)]/70 px-4 py-2 sm:px-5">
        <AnimatePresence mode="wait">
          {selectedEntry ? (
            <motion.div
              key={selectedEntry.skill.id}
              data-testid="skill-inline-caption"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.18 }}
              className="flex items-start justify-between gap-3 sm:items-center"
            >
              <div className="flex min-w-0 flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                <span className="inline-flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{
                      backgroundColor: ACCENT_PALETTES[selectedEntry.category.accent].core,
                    }}
                  />
                  <span
                    data-testid="skill-inline-title"
                    className="font-display text-xs font-semibold text-[var(--text-primary)] sm:text-[13px]"
                  >
                    {selectedEntry.skill.name}
                  </span>
                </span>
                <span
                  className={`font-mono-tech text-[9.5px] tracking-[0.16em] uppercase ${ACCENT_PALETTES[selectedEntry.category.accent].badgeText}`}
                >
                  {selectedEntry.category.title}
                </span>
                <span
                  data-testid="skill-inline-description"
                  className="text-xs leading-relaxed text-[var(--text-secondary)]"
                >
                  — {selectedEntry.skill.description}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onSelectSkill(null)}
                aria-label="Tutup sorotan titik"
                title="Tutup sorotan"
                className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-muted)] transition-colors hover:border-[var(--solar-gold)] hover:text-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
              >
                <X aria-hidden="true" className="h-3 w-3" />
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="idle-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-wrap items-center justify-between gap-2 py-0.5"
            >
              <span className="font-mono-tech text-[9.5px] tracking-[0.18em] text-[var(--text-muted)] uppercase">
                {showMobileHubOverview
                  ? 'SENTUH SALAH SATU KLASTER UNTUK MELIHAT KONSTELASI'
                  : 'KLIK TITIK KONSTELASI UNTUK MENYOROT INFORMASI RINGKAS'}
              </span>
              <span className="font-mono-tech hidden text-[9.5px] tracking-[0.16em] text-[var(--text-muted)] uppercase md:inline">
                PANAH [← →] UNTUK MENJELAJAHI TITIK
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
