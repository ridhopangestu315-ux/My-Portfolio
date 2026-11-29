import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { NAV_STATIONS } from '../data/navigation';
import { PROFILE_DATA } from '../data/profile';
import {
  SOLAR_PLANETS,
  SolarPlanetConfig,
  computeOrbitPoint,
  computeSolarViewportGeometry,
} from '../data/solarOrbits';
import { NavStation } from '../types/portfolio';
import { resolveAssetUrl } from '../utils/assetUrl';

interface HomeSectionProps {
  onOpenOrbit: () => void;
  onNavigate: (station: NavStation) => void;
}

/**
 * Smoothstep interpolation helper for gentle opacity transitions when an outer planet
 * passes behind foreground editorial typography zones.
 */
function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Computes soft foreground-protection opacity so orbiting planets remain legible
 * in open space while dimming gracefully behind HUD and editorial text columns.
 */
function computeEditorialSafeOpacity(
  x: number,
  y: number,
  width: number,
  height: number,
  isDesktop: boolean,
  baseOpacity: number
): number {
  let factor = 1;

  if (isDesktop) {
    // Left Hero editorial zone (headline, Ridho Pangestu, bio, CTAs)
    if (x < width * 0.4 && y > height * 0.15 && y < height * 0.85) {
      const xFade = smoothstep(width * 0.25, width * 0.4, x);
      const yFadeTop = smoothstep(height * 0.15, height * 0.23, y);
      const yFadeBot = 1 - smoothstep(height * 0.77, height * 0.85, y);
      const inZone = (1 - xFade) * Math.min(yFadeTop, yFadeBot);
      factor = Math.min(factor, 1 - inZone * 0.82);
    }

    // Right 06 STASIUN ORBIT rail zone
    if (x > width * 0.76 && y > height * 0.55 && y < height * 0.94) {
      const xFade = smoothstep(width * 0.76, width * 0.87, x);
      const yFade = smoothstep(height * 0.55, height * 0.66, y);
      factor = Math.min(factor, 1 - xFade * yFade * 0.76);
    }

    // Top Header HUD clearance
    if (y < 86) {
      factor = Math.min(factor, 0.35 + 0.65 * smoothstep(30, 86, y));
    }

    // Bottom Telemetry HUD clearance
    if (y > height - 64) {
      factor = Math.min(factor, 0.35 + 0.65 * (1 - smoothstep(height - 64, height - 16, y)));
    }
  } else {
    // Tablet & Mobile: protect upper editorial hero copy & CTA zone
    const heroLimitY = height * 0.48;
    if (y < heroLimitY) {
      factor = Math.min(factor, 0.24 + 0.76 * smoothstep(heroLimitY - 90, heroLimitY, y));
    }
    if (y > height - 48) {
      factor = Math.min(factor, 0.4 + 0.6 * (1 - smoothstep(height - 48, height - 10, y)));
    }
  }

  return Number((baseOpacity * factor).toFixed(3));
}

/**
 * Orbiting astronomical planet rendered from authentic NASA imagery with:
 * - Slow axial texture rotation (respecting prefers-reduced-motion)
 * - Real-time Sun-facing directional rim illumination & night terminator
 * - Ring preservation for Cassini Saturn
 * - Automatic CSS gradient fallback
 */
const OrbitingPlanetVisual: React.FC<{
  planet: SolarPlanetConfig;
  isDark: boolean;
  rimRef: (el: HTMLSpanElement | null) => void;
}> = ({ planet, isDark, rimRef }) => {
  const [failed, setFailed] = useState(false);

  if (planet.isRinged) {
    return (
      <div
        data-testid={planet.testId}
        className={`relative ${planet.sizeClass}`}
        style={{ transform: 'rotate(-11deg)' }}
      >
        {!failed ? (
          <img
            src={resolveAssetUrl(planet.src)}
            alt=""
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className={`h-auto w-full select-none transition-[filter,opacity] duration-700 ${
              isDark
                ? 'opacity-95 drop-shadow-[0_18px_36px_rgba(0,0,0,0.75)]'
                : 'opacity-90 drop-shadow-[0_14px_26px_rgba(17,22,41,0.22)]'
            }`}
          />
        ) : (
          <div
            className="mx-auto h-14 w-14 rounded-full"
            style={{ background: planet.fallbackGradient }}
          />
        )}
      </div>
    );
  }

  const baseShadow =
    planet.depthTier === 'outer'
      ? isDark
        ? '0 8px 22px rgba(0, 0, 0, 0.56)'
        : '0 8px 16px rgba(17, 22, 41, 0.14)'
      : planet.depthTier === 'mid'
        ? isDark
          ? '0 14px 32px rgba(0, 0, 0, 0.66)'
          : '0 10px 22px rgba(17, 22, 41, 0.18)'
        : isDark
          ? '0 10px 24px rgba(0, 0, 0, 0.58)'
          : '0 8px 18px rgba(17, 22, 41, 0.15)';

  const atmosphereGlow = isDark ? planet.atmosphereGlowDark : planet.atmosphereGlowLight;
  const boxShadow = atmosphereGlow ? `${baseShadow}, ${atmosphereGlow}` : baseShadow;

  return (
    <div
      data-testid={planet.testId}
      className={`relative overflow-hidden rounded-full ${planet.sizeClass}`}
      style={{
        background: planet.fallbackGradient,
        boxShadow,
      }}
    >
      {!failed && (
        <div
          className="animate-planet-spin h-full w-full"
          style={
            {
              '--planet-spin-duration': planet.axialSpinDuration,
            } as React.CSSProperties
          }
        >
          <img
            src={resolveAssetUrl(planet.src)}
            alt=""
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className={`h-full w-full object-cover ${planet.imgScaleClass ?? 'scale-[1.15]'}`}
          />
        </div>
      )}

      {/* Real-time Sun-facing solar rim illumination & shadowed night hemisphere */}
      <span
        ref={rimRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full will-change-transform"
        style={{
          background: isDark
            ? `linear-gradient(90deg, ${planet.rimColor} 0%, transparent 38%, rgba(5, 8, 20, 0.76) 85%, rgba(4, 6, 16, 0.9) 100%)`
            : `linear-gradient(90deg, ${planet.rimColor} 0%, transparent 44%, rgba(17, 22, 41, 0.46) 92%)`,
        }}
      />
    </div>
  );
};

export const HomeSection: React.FC<HomeSectionProps> = ({ onOpenOrbit, onNavigate }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [satFailed, setSatFailed] = useState(false);
  const [viewport, setViewport] = useState(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 1440,
    height: typeof window !== 'undefined' ? window.innerHeight : 900,
  }));

  // Direct DOM refs for zero-React-re-render 60fps orbital kinematics
  const planetNodeRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const planetRimRefs = useRef<Record<string, HTMLSpanElement | null>>({});
  const parallaxStageRef = useRef<HTMLDivElement | null>(null);
  const issParallaxRef = useRef<HTMLDivElement | null>(null);

  // Sync viewport dimensions cleanly on resize
  useEffect(() => {
    const onResize = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const orbitGeometry = useMemo(
    () => computeSolarViewportGeometry(viewport.width, viewport.height),
    [viewport.width, viewport.height]
  );

  // Heliocentric 8-Planet Elliptical Orbital Engine:
  // - Single requestAnimationFrame loop (0 React re-renders per frame)
  // - Automatically pauses when browser tab is hidden (`visibilitychange`)
  // - Respects `prefers-reduced-motion: reduce` (locks planets to exact initial reference layout)
  useEffect(() => {
    const mediaQuery =
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;

    let rafId: number | null = null;
    let elapsedSec = 0;
    let lastTimestamp: number | null = null;
    let isTabHidden = typeof document !== 'undefined' ? document.hidden : false;

    const applyOrbitsAtTime = (simSec: number) => {
      const { cx, cy, scaleX, scaleY, isDesktop } = orbitGeometry;

      for (let i = 0; i < SOLAR_PLANETS.length; i += 1) {
        const planet = SOLAR_PLANETS[i];
        const node = planetNodeRefs.current[planet.id];
        if (!node) continue;

        const rx = planet.rx * scaleX;
        const ry = planet.ry * scaleY;

        // Counterclockwise orbital revolution around the fixed central Sun
        const angularSpeedRad = (Math.PI * 2) / planet.periodSeconds;
        const angleRad = (planet.initialAngleDeg * Math.PI) / 180 - angularSpeedRad * simSec;

        const { x, y, depthFactor } = computeOrbitPoint(cx, cy, rx, ry, planet.tiltDeg, angleRad);

        // Subtle 3D perspective depth scaling (slightly smaller on far arc behind Sun, fuller in front)
        const perspectiveScale = 1 + depthFactor * 0.065;
        const opacity = computeEditorialSafeOpacity(
          x,
          y,
          viewport.width,
          viewport.height,
          isDesktop,
          planet.baseOpacity
        );

        node.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0px) translate(-50%, -50%) scale(${perspectiveScale.toFixed(4)})`;
        node.style.opacity = String(opacity);
        // Subtle depth layering: foreground near-side planets pass visually in front of far-side ones
        node.style.zIndex = String(Math.round(20 + depthFactor * 8));

        // Orient planetary day/night terminator dynamically toward the central Sun
        const rimEl = planetRimRefs.current[planet.id];
        if (rimEl) {
          const sunAngleDeg = (Math.atan2(cy - y, cx - x) * 180) / Math.PI + 180;
          rimEl.style.transform = `rotate(${sunAngleDeg.toFixed(1)}deg)`;
        }
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTimestamp = null;
    };

    const tick = (now: number) => {
      if (isTabHidden || mediaQuery?.matches) {
        stopLoop();
        return;
      }
      if (lastTimestamp !== null) {
        // Clamp frame delta to prevent huge jumps after wake/resume
        const dt = Math.min(0.1, Math.max(0, (now - lastTimestamp) / 1000));
        elapsedSec += dt;
      }
      lastTimestamp = now;
      applyOrbitsAtTime(elapsedSec);
      rafId = window.requestAnimationFrame(tick);
    };

    const syncMotionState = () => {
      applyOrbitsAtTime(mediaQuery?.matches ? 0 : elapsedSec);
      if (mediaQuery?.matches || isTabHidden) {
        stopLoop();
      } else if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleVisibilityChange = () => {
      isTabHidden = document.hidden;
      syncMotionState();
    };

    syncMotionState();
    mediaQuery?.addEventListener('change', syncMotionState);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      stopLoop();
      mediaQuery?.removeEventListener('change', syncMotionState);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [orbitGeometry, viewport.width, viewport.height]);

  // Subtle one-shot rAF-coalesced desktop pointer parallax (0 continuous loops, disabled on reduced-motion)
  useEffect(() => {
    const mediaQuery =
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;

    let rafId: number | null = null;
    let pendingX = 0;
    let pendingY = 0;

    const resetParallax = () => {
      if (parallaxStageRef.current) {
        parallaxStageRef.current.style.transform = 'translate3d(0px, 0px, 0px)';
      }
      if (issParallaxRef.current) {
        issParallaxRef.current.style.transform = 'translate3d(0px, 0px, 0px)';
      }
    };

    const applyTransform = () => {
      rafId = null;
      if (parallaxStageRef.current) {
        parallaxStageRef.current.style.transform = `translate3d(${(pendingX * -0.45).toFixed(2)}px, ${(pendingY * -0.35).toFixed(2)}px, 0px)`;
      }
      if (issParallaxRef.current) {
        issParallaxRef.current.style.transform = `translate3d(${(pendingX * -0.75).toFixed(2)}px, ${(pendingY * -0.55).toFixed(2)}px, 0px)`;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (window.innerWidth < 1024) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      pendingX = nx * 9;
      pendingY = ny * 7;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(applyTransform);
      }
    };

    const syncListener = () => {
      if (mediaQuery?.matches) {
        window.removeEventListener('pointermove', handlePointerMove);
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
        resetParallax();
      } else {
        window.addEventListener('pointermove', handlePointerMove, { passive: true });
      }
    };

    syncListener();
    mediaQuery?.addEventListener('change', syncListener);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      mediaQuery?.removeEventListener('change', syncListener);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const worksStation = NAV_STATIONS.find((s) => s.id === 'works')!;
  const { cx, cy, scaleX, scaleY, isDesktop } = orbitGeometry;

  return (
    <section
      aria-label="Beranda — Navigasi Orbit"
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden px-5 pb-5 pt-[74px] sm:px-9 sm:pb-7 sm:pt-24 lg:px-12 lg:pb-8"
    >
      {/* LIVING HELIOCENTRIC SOLAR SYSTEM STAGE (8 Elliptical Orbits + 8 Continuously Orbiting Planets + ISS) */}
      <div
        aria-hidden="true"
        data-testid="floating-planets-stage"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div
          ref={parallaxStageRef}
          className="absolute inset-0 transition-transform duration-700 ease-out motion-reduce:transition-none"
        >
          {/* VISIBLE ELLIPTICAL ORBITAL RINGS — Mathematically synchronized with all 8 planets around fixed Sun (cx, cy) */}
          <svg
            data-testid={isDesktop ? 'orbital-rings-desktop' : 'orbital-rings-responsive'}
            viewBox={`0 0 ${viewport.width} ${viewport.height}`}
            width={viewport.width}
            height={viewport.height}
            className="absolute inset-0 z-0 h-full w-full"
          >
            {/* Subtle inner solar sanctuary ring on desktop */}
            {isDesktop && (
              <circle
                cx={cx}
                cy={cy}
                r={132 * scaleX}
                fill="none"
                stroke="var(--orbit-track-warm)"
                strokeWidth="0.95"
                opacity="0.58"
              />
            )}

            {SOLAR_PLANETS.map((planet) => (
              <ellipse
                key={planet.id}
                cx={cx}
                cy={cy}
                rx={planet.rx * scaleX}
                ry={planet.ry * scaleY}
                fill="none"
                stroke={`var(${planet.trackStrokeVar})`}
                strokeWidth={planet.trackStrokeWidth}
                strokeDasharray={planet.trackDashArray}
                transform={`rotate(${planet.tiltDeg} ${cx} ${cy})`}
              />
            ))}
          </svg>

          {/* ALL 8 ORBITING PLANETS (Merkurius → Neptunus) */}
          <div className="absolute inset-0 z-10">
            {SOLAR_PLANETS.map((planet) => (
              <div
                key={planet.id}
                ref={(el) => {
                  planetNodeRefs.current[planet.id] = el;
                }}
                data-planet-id={planet.id}
                className="pointer-events-none absolute left-0 top-0 will-change-transform"
              >
                <OrbitingPlanetVisual
                  planet={planet}
                  isDark={isDark}
                  rimRef={(el) => {
                    planetRimRefs.current[planet.id] = el;
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Authentic NASA ISS Satellite — preserved in approved upper-right exploration position */}
        <div
          ref={issParallaxRef}
          className="absolute right-[4%] top-[14%] z-20 hidden w-24 transition-transform duration-700 ease-out motion-reduce:transition-none md:block lg:right-[5%] lg:top-[15%] lg:w-32 xl:w-36"
        >
          <div className="animate-satellite-drift relative">
            {!satFailed ? (
              <img
                src={resolveAssetUrl('/assets/satellite.png')}
                alt=""
                loading="lazy"
                decoding="async"
                onError={() => setSatFailed(true)}
                className={`h-auto w-full select-none transition-all duration-700 ${
                  isDark
                    ? 'opacity-82 drop-shadow-[0_10px_24px_rgba(0,0,0,0.75)]'
                    : 'opacity-78 drop-shadow-[0_8px_18px_rgba(17,22,41,0.25)]'
                }`}
              />
            ) : (
              <div className="h-20 w-36 rounded-full border border-[var(--solar-line)] opacity-25" />
            )}
          </div>
        </div>
      </div>

      {/* FOREGROUND ASYMMETRIC EDITORIAL LAYOUT */}
      <div className="relative z-10 grid flex-1 grid-cols-1 items-start gap-6 pb-48 sm:pb-56 lg:grid-cols-12 lg:items-center lg:pb-0">
        {/* LEFT HERO EDITORIAL COLUMN (ORBIT Identity, Headline, Ridho Pangestu, Statement, CTA) */}
        <div className="flex flex-col items-start lg:col-span-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-2.5"
          >
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--solar-gold)]"
            />
            <span className="font-mono-tech text-[11px] tracking-[0.28em] text-[var(--solar-gold)] uppercase">
              PORTOFOLIO · TATA SURYA
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
            className="font-display mt-4 text-[clamp(2rem,4.1vw,3.75rem)] leading-[0.98] font-semibold tracking-[-0.03em] text-[var(--text-primary)] uppercase"
          >
            <span className="block">{PROFILE_DATA.heroHeadline[0]}</span>
            <span className="block">
              <span className="font-editorial font-normal italic tracking-[0.01em] text-[var(--solar-gold)]">
                {PROFILE_DATA.heroHeadline[1]}
              </span>
            </span>
            <span className="block">{PROFILE_DATA.heroHeadline[2]}</span>
          </motion.h1>

          {/* Personal Signature placed directly beneath main headline */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-l border-[var(--solar-line)] pl-3.5"
          >
            <p className="font-editorial text-xl tracking-[0.02em] text-[var(--text-primary)] sm:text-2xl">
              {PROFILE_DATA.ownerName}
            </p>
            <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[var(--text-muted)] uppercase">
              {PROFILE_DATA.roleLabel}
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-sm text-sm leading-[1.75] text-[var(--text-secondary)]"
          >
            {PROFILE_DATA.heroStatement}
          </motion.p>

          {/* Primary CTA + Secondary Orbit Dial Trigger (side-by-side single row on mobile portrait matching Master Reference) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 flex w-full max-w-[356px] flex-nowrap items-center gap-2.5 sm:mt-6 sm:w-auto sm:max-w-none sm:gap-4"
          >
            <button
              type="button"
              onClick={() => onNavigate(worksStation)}
              data-testid="home-explore-works"
              className="group inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap border border-[var(--solar-bright)] bg-[var(--solar-bright)] px-3.5 py-2.5 text-[11px] font-semibold tracking-[0.14em] text-[var(--on-solar)] uppercase shadow-[0_0_24px_rgba(245,193,92,0.24)] transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] sm:flex-none sm:gap-2.5 sm:px-5 sm:text-xs sm:tracking-[0.18em]"
            >
              <span>JELAJAHI KARYA</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </button>

            <button
              type="button"
              onClick={onOpenOrbit}
              aria-label="Buka Navigasi Orbit (Pintasan: O)"
              title="Buka Navigasi Orbit (O)"
              className="cosmic-glass font-mono-tech inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center whitespace-nowrap border border-[var(--border-strong)] px-3 py-2.5 text-[10px] tracking-[0.14em] text-[var(--text-secondary)] uppercase transition-colors hover:border-[var(--solar-gold)] hover:text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] sm:flex-none sm:px-4 sm:text-[11px] sm:tracking-[0.18em]"
            >
              BUKA NAVIGASI
            </button>
          </motion.div>

          {/* Compact Progress Indicator (Desktop left column; on mobile portrait relocated cleanly to bottom footer strip) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="mt-7 hidden items-center gap-3 lg:flex"
          >
            <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[var(--solar-gold)]">
              01 / 06
            </span>
            <span
              aria-hidden="true"
              className="relative h-[2px] w-20 overflow-hidden bg-[var(--border-subtle)]"
            >
              <span className="absolute inset-y-0 left-0 w-1/6 bg-[var(--solar-gold)]" />
            </span>
            <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[var(--text-secondary)] uppercase">
              PETA ORBIT AKTIF
            </span>
          </motion.div>
        </div>

        {/* PROTECTED CENTRAL SANCTUARY FOR THE FIXED INTERACTIVE SUN */}
        <div
          aria-hidden="true"
          className="hidden lg:col-span-5 lg:block lg:min-h-[340px]"
        />

        {/* RIGHT STATION INDEX SHORTCUT (Accessible alternative navigation) */}
        <motion.nav
          aria-label="Indeks cepat stasiun orbit"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:col-span-3 lg:flex lg:flex-col lg:items-end lg:self-end lg:pb-6"
        >
          <p className="font-mono-tech mb-3 text-[10px] tracking-[0.26em] text-[var(--text-secondary)] uppercase">
            06 STASIUN ORBIT
          </p>
          <ul className="space-y-1.5 text-right">
            {NAV_STATIONS.map((station) => {
              const isCurrent = station.id === 'home';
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
      </div>

      {/* BOTTOM HUD TELEMETRY STRIP (Mobile/Tablet: Master Reference 01/06 Peta Orbit Aktif progress strip; Desktop: full telemetry) */}
      <div className="relative z-10 mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)]/70 pt-3 sm:mt-4 sm:pt-3.5">
        {/* Mobile & Tablet (< lg) Master Reference progress bar */}
        <div className="flex w-full items-center justify-between gap-3 lg:hidden">
          <span className="font-mono-tech shrink-0 text-[10px] tracking-[0.22em] text-[var(--solar-gold)]">
            01 / 06
          </span>
          <span
            aria-hidden="true"
            className="relative h-[2px] flex-1 overflow-hidden bg-[var(--border-subtle)]"
          >
            <span className="absolute inset-y-0 left-0 w-1/6 bg-[var(--solar-gold)]" />
          </span>
          <span className="font-mono-tech shrink-0 text-[10px] tracking-[0.2em] text-[var(--text-secondary)] uppercase">
            PETA ORBIT AKTIF
          </span>
        </div>

        {/* Desktop (lg+) Telemetry Strip */}
        <span className="font-mono-tech hidden text-[10px] tracking-[0.22em] text-[var(--text-secondary)] uppercase lg:inline">
          NAVIGASI ORBIT · BERANDA
        </span>

        <span className="font-mono-tech hidden text-[10px] tracking-[0.22em] text-[var(--text-secondary)] uppercase lg:inline">
          KLIK MATAHARI · GESER ATAU GULIR UNTUK MEMUTAR · TEKAN [O]
        </span>
      </div>
    </section>
  );
};
