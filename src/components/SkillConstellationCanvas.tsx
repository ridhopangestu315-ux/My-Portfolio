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
  coreHexDark: string;
  coreHexLight: string;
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
    coreHexDark: '#f8ce74',
    coreHexLight: '#9a6518',
    pillBorderDark: 'rgba(248, 206, 116, 0.54)',
    pillBorderLight: 'rgba(154, 101, 24, 0.48)',
    pillTextDark: '#f8dba0',
    pillTextLight: '#7b4e0d',
    haloDark: 'rgba(248, 206, 116, 0.56)',
    haloLight: 'rgba(154, 101, 24, 0.32)',
    lineActiveDark: 'rgba(248, 206, 116, 0.86)',
    lineActiveLight: 'rgba(154, 101, 24, 0.72)',
    lineIdleDark: 'rgba(248, 206, 116, 0.38)',
    lineIdleLight: 'rgba(154, 101, 24, 0.34)',
    badgeText: 'text-[var(--solar-gold)]',
  },
  blue: {
    core: 'var(--accent)',
    coreHexDark: '#8ab0ff',
    coreHexLight: '#2c4ec4',
    pillBorderDark: 'rgba(138, 176, 255, 0.56)',
    pillBorderLight: 'rgba(44, 78, 196, 0.48)',
    pillTextDark: '#c5d8ff',
    pillTextLight: '#1e3fb0',
    haloDark: 'rgba(120, 152, 255, 0.56)',
    haloLight: 'rgba(44, 78, 196, 0.32)',
    lineActiveDark: 'rgba(138, 176, 255, 0.86)',
    lineActiveLight: 'rgba(44, 78, 196, 0.72)',
    lineIdleDark: 'rgba(120, 152, 255, 0.38)',
    lineIdleLight: 'rgba(44, 78, 196, 0.34)',
    badgeText: 'text-[var(--accent)]',
  },
  violet: {
    core: 'var(--accent-violet)',
    coreHexDark: '#b9a6ff',
    coreHexLight: '#5a42c4',
    pillBorderDark: 'rgba(185, 166, 255, 0.56)',
    pillBorderLight: 'rgba(90, 66, 196, 0.48)',
    pillTextDark: '#dad0ff',
    pillTextLight: '#4932a8',
    haloDark: 'rgba(167, 148, 255, 0.56)',
    haloLight: 'rgba(90, 66, 196, 0.32)',
    lineActiveDark: 'rgba(185, 166, 255, 0.86)',
    lineActiveLight: 'rgba(90, 66, 196, 0.72)',
    lineIdleDark: 'rgba(167, 148, 255, 0.4)',
    lineIdleLight: 'rgba(90, 66, 196, 0.34)',
    badgeText: 'text-[var(--accent-violet)]',
  },
};

/** Pill badge anchor coordinates on the full 7-cluster sky map */
const CLUSTER_PILL_POS: Record<SkillCategoryId, { x: number; y: number }> = {
  'programming-languages': { x: 28, y: 6.5 },
  'web-development': { x: 72, y: 7.5 },
  database: { x: 84, y: 40 },
  'design-editing': { x: 82, y: 65.5 },
  'ai-creative-workflow': { x: 50, y: 65.5 },
  'tools-collaboration': { x: 17.5, y: 70.5 },
  'technology-systems': { x: 17.5, y: 40 },
};

/** Clean non-overlapping mobile hub positions balanced around the central mini Sun (keeps clear above docked nav) */
const MOBILE_BALANCED_HUBS: Record<SkillCategoryId, { x: number; y: number }> = {
  'programming-languages': { x: 23, y: 17 },
  'web-development': { x: 56, y: 14 },
  database: { x: 84, y: 31 },
  'technology-systems': { x: 18, y: 46 },
  'tools-collaboration': { x: 21, y: 76 },
  'ai-creative-workflow': { x: 52, y: 80 },
  'design-editing': { x: 81, y: 69 },
};

/** Deterministic ambient starfield dust inside the constellation sky */
const AMBIENT_STARS = [
  { x: 5, y: 12, r: 1.1, o: 0.48 },
  { x: 14, y: 8, r: 0.9, o: 0.36 },
  { x: 47, y: 10, r: 1.2, o: 0.44 },
  { x: 56, y: 14, r: 0.9, o: 0.36 },
  { x: 92, y: 11, r: 1.1, o: 0.46 },
  { x: 95, y: 29, r: 1.0, o: 0.38 },
  { x: 4, y: 34, r: 1.0, o: 0.4 },
  { x: 42, y: 44, r: 1.1, o: 0.38 },
  { x: 64, y: 43, r: 1.0, o: 0.4 },
  { x: 95, y: 62, r: 1.1, o: 0.44 },
  { x: 6, y: 71, r: 0.9, o: 0.36 },
  { x: 33, y: 66, r: 1.0, o: 0.38 },
  { x: 67, y: 64, r: 1.0, o: 0.38 },
  { x: 14, y: 94, r: 1.1, o: 0.42 },
  { x: 50, y: 96, r: 1.0, o: 0.36 },
  { x: 93, y: 95, r: 0.9, o: 0.4 },
];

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
      className={`theme-transition relative w-full overflow-hidden rounded-[22px] border backdrop-blur-md ${
        isDark
          ? 'border-[var(--solar-line)]/28 bg-[#070d1f]/48 shadow-[0_24px_70px_rgba(0,0,0,0.44),inset_0_1px_0_rgba(248,206,116,0.16)]'
          : 'border-[var(--solar-line)]/40 bg-[var(--bg-surface)]/78 shadow-[0_20px_54px_rgba(14,27,45,0.09),inset_0_1px_0_rgba(255,255,255,0.8)]'
      }`}
    >
      {/* Subtle Internal Solar & Nebula Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 56% 52% at 50% 46%, rgba(248, 206, 116, 0.14) 0%, rgba(120, 152, 255, 0.08) 40%, rgba(167, 148, 255, 0.06) 64%, transparent 82%)'
            : 'radial-gradient(ellipse 58% 54% at 50% 46%, rgba(226, 174, 82, 0.14) 0%, rgba(44, 78, 196, 0.05) 44%, rgba(90, 66, 196, 0.04) 66%, transparent 84%)',
        }}
      />

      {/* Focused Category Header Bar (shown only when filtered into 1 category) */}
      {isFiltered && visibleCategories[0] && (
        <div className="relative z-20 flex items-center justify-between gap-3 border-b border-[var(--border-subtle)]/65 px-4 py-2.5 sm:px-5">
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
            ? 'h-[310px]'
            : isCompactMobile
              ? 'h-[268px]'
              : 'h-[495px] xl:h-[528px]'
        }`}
      >
        {/* SVG Orbital Rings, Ambient Dust, & Luminous Constellation Filaments */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <filter id="skills-line-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="0.45" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Concentric Celestial Orbital Guides Around the Solar Core */}
          <ellipse
            cx="50"
            cy="46"
            rx="15.5"
            ry="12.5"
            fill="none"
            stroke="var(--orbit-track-warm)"
            strokeWidth="0.2"
            opacity="0.78"
          />
          <ellipse
            cx="50"
            cy="46"
            rx="31.5"
            ry="25.5"
            fill="none"
            stroke="var(--orbit-track-soft)"
            strokeWidth="0.18"
            strokeDasharray="1.1 1.7"
          />
          <ellipse
            cx="50"
            cy="46"
            rx="46.5"
            ry="40.5"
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
              r={star.r * 0.26}
              fill={isDark ? '#e8e6df' : '#6c5a3e'}
              opacity={isDark ? star.o : star.o * 0.56}
            />
          ))}

          {/* Mobile 7-Hub Overview Ring Filaments */}
          {showMobileHubOverview &&
            MOBILE_HUB_LINKS.map(([aIdx, bIdx], idx) => {
              const catA = SKILLS_DATA[aIdx];
              const catB = SKILLS_DATA[bIdx];
              if (!catA || !catB) return null;
              const pA = MOBILE_BALANCED_HUBS[catA.id];
              const pB = MOBILE_BALANCED_HUBS[catB.id];
              return (
                <line
                  key={idx}
                  x1={pA.x}
                  y1={pA.y}
                  x2={pB.x}
                  y2={pB.y}
                  stroke={isDark ? 'rgba(158, 182, 224, 0.28)' : 'rgba(138, 106, 66, 0.3)'}
                  strokeWidth="0.3"
                  strokeDasharray="1 1.4"
                />
              );
            })}

          {/* Delicate Inter-Constellation Bridges on Full 7-Cluster Sky Map */}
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
                  stroke={isDark ? 'rgba(168, 190, 232, 0.14)' : 'rgba(138, 106, 66, 0.18)'}
                  strokeWidth="0.18"
                  strokeDasharray="0.85 1.6"
                />
              );
            })}

          {/* Crisp Luminous Intra-Constellation Lines */}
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
                    strokeWidth={isClusterActive ? '0.44' : '0.3'}
                    filter={isDark && isClusterActive ? 'url(#skills-line-glow)' : undefined}
                    className="transition-all duration-300"
                  />
                );
              });
            })}
        </svg>

        {/* Central Radiant Solar Core Emblem */}
        {!isFiltered && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[46%] z-[5] -translate-x-1/2 -translate-y-1/2"
          >
            {/* Outer warm corona halo */}
            <div
              className="animate-solar-pulse absolute -inset-6 rounded-full motion-reduce:animate-none"
              style={{
                background: isDark
                  ? 'radial-gradient(circle, rgba(248, 206, 116, 0.44) 0%, rgba(245, 193, 92, 0.16) 52%, transparent 74%)'
                  : 'radial-gradient(circle, rgba(242, 186, 78, 0.36) 0%, rgba(201, 151, 75, 0.12) 52%, transparent 74%)',
              }}
            />
            {/* Delicate golden sanctuary ring around Solar Core */}
            <span
              className="absolute -inset-2.5 rounded-full border border-dashed"
              style={{
                borderColor: isDark ? 'rgba(248, 206, 116, 0.34)' : 'rgba(154, 101, 24, 0.3)',
              }}
            />
            <div
              className={`relative overflow-hidden rounded-full ${
                isCompactMobile ? 'h-12 w-12' : 'h-[80px] w-[80px] xl:h-[88px] xl:w-[88px]'
              }`}
              style={{
                background:
                  'radial-gradient(circle at 38% 36%, #fffef4 0%, #ffe69f 42%, #f4b64c 78%, #c77b24 100%)',
                boxShadow: isDark
                  ? '0 0 42px rgba(248, 206, 116, 0.56), 0 0 84px rgba(245, 193, 92, 0.24)'
                  : '0 0 28px rgba(226, 168, 66, 0.42), 0 0 56px rgba(201, 151, 75, 0.18)',
              }}
            >
              {!sunImgError && (
                <img
                  src={resolveAssetUrl('/assets/sun.jpg')}
                  alt=""
                  onError={() => setSunImgError(true)}
                  className="animate-solar-surface h-full w-full object-cover opacity-86 brightness-115 contrast-95 motion-reduce:animate-none"
                />
              )}
              <span
                className="pointer-events-none absolute inset-0 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle at 38% 36%, rgba(255, 254, 240, 0.62) 0%, rgba(255, 224, 140, 0.24) 52%, rgba(245, 178, 66, 0.18) 100%)',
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
                const pos = MOBILE_BALANCED_HUBS[category.id];
                const isSelectedCluster = selectedEntry?.category.id === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    data-mobile-hub={category.id}
                    onClick={() => onSelectCategory(category.id)}
                    aria-label={`Buka konstelasi ${category.title} (${category.items.length} keahlian)`}
                    style={{
                      left: `${pos.x}%`,
                      top: `${pos.y}%`,
                    }}
                    className="group absolute flex min-h-[44px] min-w-[44px] -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center justify-center rounded-md px-1 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
                  >
                    <span
                      aria-hidden="true"
                      className="relative flex h-3.5 w-3.5 items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-125"
                      style={{
                        backgroundColor: palette.core,
                        boxShadow: `0 0 ${isSelectedCluster ? 20 : 13}px ${isDark ? palette.haloDark : palette.haloLight}`,
                      }}
                    >
                      <span
                        className="absolute -inset-1.5 rounded-full border opacity-60"
                        style={{ borderColor: palette.core }}
                      />
                    </span>
                    <span
                      className={`mt-1.5 whitespace-nowrap rounded-full border px-2 py-0.5 text-[9.5px] font-medium leading-none ${
                        isDark
                          ? 'bg-[#090f22]/92 text-[var(--text-primary)]'
                          : 'bg-[var(--bg-surface)]/95 text-[var(--text-primary)]'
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
              {/* Frosted Celestial Category Pill Headers Above Each of the 7 Constellations */}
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
                        boxShadow: isHighlighted
                          ? `0 0 18px ${isDark ? palette.haloDark : palette.haloLight}`
                          : undefined,
                      }}
                      className={`absolute inline-flex -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[10px] font-medium tracking-[0.02em] transition-[transform,opacity,background-color,border-color] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] lg:text-[10.5px] ${
                        isDark ? 'bg-[#0b132b]/84' : 'bg-[var(--bg-surface)]/92'
                      } ${isHighlighted ? 'scale-[1.05] opacity-100' : 'opacity-92 hover:opacity-100'}`}
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: palette.core }}
                      />
                      <span>{category.title}</span>
                    </button>
                  );
                })}

              {/* Interactive Glowing Skill Star Nodes */}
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
                      ? 13.5
                      : 10.5
                    : isSelected
                      ? 12.5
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
                      {/* Soft Outer Halo Ring on Active / Hover */}
                      {(isSelected || isHovered) && (
                        <span
                          aria-hidden="true"
                          className="absolute -inset-2.5 rounded-full border transition-opacity"
                          style={{
                            borderColor: palette.core,
                            opacity: isSelected ? 0.92 : 0.45,
                            boxShadow: `0 0 20px ${isDark ? palette.haloDark : palette.haloLight}`,
                          }}
                        />
                      )}
                      {/* Delicate 4-Point Celestial Crosshair Flare on Major / Selected Stars (Dark Mode) */}
                      {isDark && (skill.starSize === 'lg' || isSelected) && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute h-[1px] w-5 opacity-45"
                          style={{
                            background: `linear-gradient(90deg, transparent, ${palette.coreHexDark}, transparent)`,
                          }}
                        />
                      )}
                      <span
                        aria-hidden="true"
                        className={`block rounded-full transition-transform duration-200 motion-reduce:transition-none ${
                          isSelected || isHovered ? 'scale-125' : 'group-hover:scale-125'
                        }`}
                        style={{
                          width: `${dotPx}px`,
                          height: `${dotPx}px`,
                          backgroundColor: isDark ? palette.coreHexDark : palette.coreHexLight,
                          boxShadow:
                            isSelected || isHovered
                              ? `0 0 22px ${isDark ? palette.haloDark : palette.haloLight}, 0 0 8px ${palette.core}`
                              : `0 0 12px ${isDark ? palette.haloDark : palette.haloLight}`,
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
                              ? 'bg-[#0b132b]/76 font-medium text-[var(--text-primary)]'
                              : 'bg-[var(--bg-surface)]/86 font-medium text-[var(--text-primary)]'
                            : isDark
                              ? 'bg-[#0b132b]/54 text-[var(--text-secondary)]'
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

      {/* Sleek Inline Selected-Node Caption Strip (Zero Side Detail Panel) */}
      <div className="relative z-20 min-h-[44px] border-t border-[var(--border-subtle)]/60 px-4 py-2.5 sm:px-5">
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
