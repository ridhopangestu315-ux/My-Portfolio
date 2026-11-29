import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { NAV_STATIONS } from '../data/navigation';
import { PROFILE_DATA } from '../data/profile';
import {
  EARTH_MOON_CONFIG,
  SOLAR_PLANETS,
  SolarPlanetConfig,
  SolarStageBounds,
  computeLunarOrbitRadii,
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
    // Tablet & Mobile: dedicated solar stage below Hero guarantees separation;
    // keep planets crisp inside the stage while gently guarding header & bottom edge.
    if (y < 64) {
      factor = Math.min(factor, 0.3 + 0.7 * smoothstep(24, 64, y));
    }
    if (y > height - 42) {
      factor = Math.min(factor, 0.45 + 0.55 * (1 - smoothstep(height - 42, height - 10, y)));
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

/**
 * Earth's natural satellite (Bulan) rendered inside Earth's local orbital frame with:
 * - Natural cratered grey lunar texture + gradient fallback
 * - Real-time heliocentric Sun-facing illumination (realistic day/night lunar shading, zero excess glow)
 * - Subtle axial surface rotation respecting prefers-reduced-motion
 */
const OrbitingMoonVisual: React.FC<{
  isDark: boolean;
  rimRef: (el: HTMLSpanElement | null) => void;
}> = ({ isDark, rimRef }) => {
  const [failed, setFailed] = useState(false);

  return (
    <div
      data-testid={EARTH_MOON_CONFIG.testId}
      className={`relative overflow-hidden rounded-full ${EARTH_MOON_CONFIG.sizeClass}`}
      style={{
        background: EARTH_MOON_CONFIG.fallbackGradient,
        boxShadow: isDark
          ? '0 4px 10px rgba(0, 0, 0, 0.65)'
          : '0 3px 8px rgba(14, 27, 45, 0.22)',
      }}
    >
      {!failed && (
        <div
          className="animate-planet-spin h-full w-full"
          style={
            {
              '--planet-spin-duration': EARTH_MOON_CONFIG.axialSpinDuration,
            } as React.CSSProperties
          }
        >
          <img
            src={resolveAssetUrl(EARTH_MOON_CONFIG.src)}
            alt=""
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className="h-full w-full scale-[1.18] object-cover"
          />
        </div>
      )}

      {/* Real-time Sun-facing lunar day/night shading (no artificial glow) */}
      <span
        ref={rimRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full will-change-transform"
        style={{
          background: isDark
            ? `linear-gradient(90deg, ${EARTH_MOON_CONFIG.rimColor} 0%, transparent 40%, rgba(5, 8, 20, 0.78) 84%, rgba(3, 5, 14, 0.94) 100%)`
            : `linear-gradient(90deg, ${EARTH_MOON_CONFIG.rimColor} 0%, transparent 46%, rgba(14, 27, 45, 0.56) 92%)`,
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
  const [stageBounds, setStageBounds] = useState<SolarStageBounds | null>(null);

  // Direct DOM refs for zero-React-re-render 60fps orbital kinematics & root-level depth sorting
  const solarStageRef = useRef<HTMLDivElement | null>(null);
  const planetNodeRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const planetRimRefs = useRef<Record<string, HTMLSpanElement | null>>({});
  const moonNodeRef = useRef<HTMLDivElement | null>(null);
  const moonRimRef = useRef<HTMLSpanElement | null>(null);
  const orbitRingsRef = useRef<SVGSVGElement | null>(null);
  const issParallaxRef = useRef<HTMLDivElement | null>(null);
  // Continuous orbital elapsed time preserved across viewport resizes (zero sudden jump!)
  const elapsedSecRef = useRef(0);
  // Smoothed desktop pointer parallax offset integrated directly into orbital coordinates
  // (avoids creating a transform stacking context that would trap planets behind the Sun)
  const parallaxTargetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const parallaxCurrentRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Measure live viewport & dedicated Tablet/Mobile solar stage via ResizeObserver
  useEffect(() => {
    const measureStage = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      setViewport((prev) => (prev.width === w && prev.height === h ? prev : { width: w, height: h }));

      if (w >= 1024) {
        document.documentElement.style.removeProperty('--solar-stage-cx');
        document.documentElement.style.removeProperty('--solar-stage-cy');
        setStageBounds((prev) => (prev === null ? prev : null));
        return;
      }

      const el = solarStageRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return;

      const next: SolarStageBounds = {
        left: Number(r.left.toFixed(1)),
        top: Number(r.top.toFixed(1)),
        width: Number(r.width.toFixed(1)),
        height: Number(r.height.toFixed(1)),
      };
      const centerX = next.left + next.width / 2;
      const centerY = next.top + next.height / 2;
      document.documentElement.style.setProperty('--solar-stage-cx', `${centerX.toFixed(1)}px`);
      document.documentElement.style.setProperty('--solar-stage-cy', `${centerY.toFixed(1)}px`);

      setStageBounds((prev) => {
        if (
          prev &&
          Math.abs(prev.left - next.left) < 0.5 &&
          Math.abs(prev.top - next.top) < 0.5 &&
          Math.abs(prev.width - next.width) < 0.5 &&
          Math.abs(prev.height - next.height) < 0.5
        ) {
          return prev;
        }
        return next;
      });
    };

    measureStage();
    const rafMeasure = window.requestAnimationFrame(measureStage);
    const fontsReady = document.fonts?.ready?.then(() => measureStage());
    void fontsReady;

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && solarStageRef.current) {
      ro = new ResizeObserver(measureStage);
      ro.observe(solarStageRef.current);
    }

    window.addEventListener('resize', measureStage, { passive: true });
    window.addEventListener('scroll', measureStage, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafMeasure);
      ro?.disconnect();
      window.removeEventListener('resize', measureStage);
      window.removeEventListener('scroll', measureStage);
      document.documentElement.style.removeProperty('--solar-stage-cx');
      document.documentElement.style.removeProperty('--solar-stage-cy');
    };
  }, []);

  const orbitGeometry = useMemo(
    () => computeSolarViewportGeometry(viewport.width, viewport.height, stageBounds),
    [viewport.width, viewport.height, stageBounds]
  );

  const lunarRadii = useMemo(
    () => computeLunarOrbitRadii(viewport.width),
    [viewport.width]
  );

  // Live geometry refs consumed by the single continuous rAF loop (zero phase reset on resize!)
  const orbitGeometryRef = useRef(orbitGeometry);
  const lunarRadiiRef = useRef(lunarRadii);
  const viewportRef = useRef(viewport);
  const applyOrbitsRef = useRef<((simSec: number) => void) | null>(null);

  useEffect(() => {
    orbitGeometryRef.current = orbitGeometry;
    lunarRadiiRef.current = lunarRadii;
    viewportRef.current = viewport;
    const isReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    applyOrbitsRef.current?.(isReduced ? 0 : elapsedSecRef.current);
  }, [orbitGeometry, lunarRadii, viewport]);

  // Heliocentric 8-Planet Elliptical Orbital Engine:
  // - Single continuous requestAnimationFrame loop (0 React re-renders per frame)
  // - Preserves exact orbital phase & angular velocity continuously across viewport resizes
  // - Automatically pauses when browser tab is hidden (`visibilitychange`)
  // - Respects `prefers-reduced-motion: reduce` (locks planets to exact initial reference layout)
  useEffect(() => {
    const mediaQuery =
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;

    let rafId: number | null = null;
    let lastTimestamp: number | null = null;
    let isTabHidden = typeof document !== 'undefined' ? document.hidden : false;

    const applyOrbitsAtTime = (simSec: number) => {
      const geom = orbitGeometryRef.current;
      const vp = viewportRef.current;
      const moonRad = lunarRadiiRef.current;
      const { cx, cy, isDesktop, radiiById } = geom;

      // Smoothly ease pointer parallax on Desktop only (zero drift on touch devices)
      const targetP = isDesktop ? parallaxTargetRef.current : { x: 0, y: 0 };
      const curP = parallaxCurrentRef.current;
      curP.x += (targetP.x - curP.x) * 0.08;
      curP.y += (targetP.y - curP.y) * 0.08;
      const stageOffsetX = isDesktop ? curP.x * -0.45 : 0;
      const stageOffsetY = isDesktop ? curP.y * -0.35 : 0;

      if (orbitRingsRef.current) {
        orbitRingsRef.current.style.transform = `translate3d(${stageOffsetX.toFixed(2)}px, ${stageOffsetY.toFixed(2)}px, 0px)`;
      }
      if (issParallaxRef.current) {
        issParallaxRef.current.style.transform = isDesktop
          ? `translate3d(${(curP.x * -0.75).toFixed(2)}px, ${(curP.y * -0.55).toFixed(2)}px, 0px)`
          : 'translate3d(0px, 0px, 0px)';
      }

      for (let i = 0; i < SOLAR_PLANETS.length; i += 1) {
        const planet = SOLAR_PLANETS[i];
        const node = planetNodeRefs.current[planet.id];
        if (!node) continue;

        const { rx, ry } = radiiById[planet.id];

        // Counterclockwise orbital revolution around the fixed central Sun
        const angularSpeedRad = (Math.PI * 2) / planet.periodSeconds;
        const angleRad = (planet.initialAngleDeg * Math.PI) / 180 - angularSpeedRad * simSec;

        const { x, y, depthFactor } = computeOrbitPoint(cx, cy, rx, ry, planet.tiltDeg, angleRad);
        const renderX = x + stageOffsetX;
        const renderY = y + stageOffsetY;

        // Subtle 3D perspective depth scaling (slightly smaller on far arc behind Sun, fuller in front)
        const perspectiveScale = 1 + depthFactor * 0.065;
        const opacity = computeEditorialSafeOpacity(
          renderX,
          renderY,
          vp.width,
          vp.height,
          isDesktop,
          planet.baseOpacity
        );

        // Dynamic Front/Back Orbital Depth Sorting relative to the Central Sun (z-20):
        // - Back arc (depthFactor < 0, upper ellipse): z-index 10..14 (occluded naturally behind Sun)
        // - Front arc (depthFactor >= 0, lower ellipse): z-index 22..27 (transits visibly in front of Sun, always behind UI z-30)
        // Transitions occur strictly at left/right orbital extremes (depthFactor === 0), far from the Sun disc -> zero flicker.
        const isFront = depthFactor >= 0;
        const dynamicZ = isFront
          ? Math.round(22 + depthFactor * 5)
          : Math.round(14 + depthFactor * 4);

        node.style.transform = `translate3d(${renderX.toFixed(2)}px, ${renderY.toFixed(2)}px, 0px) translate(-50%, -50%) scale(${perspectiveScale.toFixed(4)})`;
        node.style.opacity = String(opacity);
        node.style.zIndex = String(dynamicZ);
        node.dataset.depthLayer = isFront ? 'front' : 'back';

        // Orient planetary day/night terminator dynamically toward the central Sun
        const rimEl = planetRimRefs.current[planet.id];
        if (rimEl) {
          const sunAngleDeg = (Math.atan2(cy - y, cx - x) * 180) / Math.PI + 180;
          rimEl.style.transform = `rotate(${sunAngleDeg.toFixed(1)}deg)`;
        }

        // Nested Lunar Orbit around Earth's local center (follows Earth continuously)
        if (planet.id === 'earth' && moonNodeRef.current) {
          const moonAngularSpeed = (Math.PI * 2) / EARTH_MOON_CONFIG.periodSeconds;
          const moonAngleRad =
            (EARTH_MOON_CONFIG.initialAngleDeg * Math.PI) / 180 - moonAngularSpeed * simSec;

          const {
            x: lx,
            y: ly,
            depthFactor: moonDepth,
          } = computeOrbitPoint(
            0,
            0,
            moonRad.rx,
            moonRad.ry,
            EARTH_MOON_CONFIG.tiltDeg,
            moonAngleRad
          );

          const moonScale = 1 + moonDepth * 0.1;
          moonNodeRef.current.style.transform = `translate3d(${lx.toFixed(2)}px, ${ly.toFixed(2)}px, 0px) translate(-50%, -50%) scale(${moonScale.toFixed(4)})`;
          // Authentic 3D pass: behind Earth (z=0) on far arc, in front of Earth (z=20) on near arc
          moonNodeRef.current.style.zIndex = moonDepth < 0 ? '0' : '20';
          moonNodeRef.current.dataset.depthLayer = moonDepth >= 0 ? 'front' : 'back';

          // Compute Moon's real-time heliocentric lighting direction from the central Sun
          if (moonRimRef.current) {
            const moonWorldX = x + lx * perspectiveScale;
            const moonWorldY = y + ly * perspectiveScale;
            const moonSunAngleDeg =
              (Math.atan2(cy - moonWorldY, cx - moonWorldX) * 180) / Math.PI + 180;
            moonRimRef.current.style.transform = `rotate(${moonSunAngleDeg.toFixed(1)}deg)`;
          }
        }
      }
    };

    applyOrbitsRef.current = applyOrbitsAtTime;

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
        elapsedSecRef.current += dt;
      }
      lastTimestamp = now;
      applyOrbitsAtTime(elapsedSecRef.current);
      rafId = window.requestAnimationFrame(tick);
    };

    const syncMotionState = () => {
      applyOrbitsAtTime(mediaQuery?.matches ? 0 : elapsedSecRef.current);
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
      applyOrbitsRef.current = null;
      stopLoop();
      mediaQuery?.removeEventListener('change', syncMotionState);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  // Subtle desktop pointer parallax target (smoothed inside the main rAF loop; disabled on reduced-motion)
  useEffect(() => {
    const mediaQuery =
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;

    const resetParallax = () => {
      parallaxTargetRef.current = { x: 0, y: 0 };
      parallaxCurrentRef.current = { x: 0, y: 0 };
      if (orbitRingsRef.current) {
        orbitRingsRef.current.style.transform = 'translate3d(0px, 0px, 0px)';
      }
      if (issParallaxRef.current) {
        issParallaxRef.current.style.transform = 'translate3d(0px, 0px, 0px)';
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (window.innerWidth < 1024) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      parallaxTargetRef.current = { x: nx * 9, y: ny * 7 };
    };

    const syncListener = () => {
      if (mediaQuery?.matches) {
        window.removeEventListener('pointermove', handlePointerMove);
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
    };
  }, []);

  const worksStation = NAV_STATIONS.find((s) => s.id === 'works')!;
  const { cx, cy, isDesktop, isTablet, radiiById, innerHaloRadius } = orbitGeometry;
  const neptuneRy = radiiById.neptune.ry;
  const issResponsiveStyle: React.CSSProperties | undefined = isDesktop
    ? undefined
    : {
        top: `${Math.max(86, Math.round(cy - neptuneRy * 0.96))}px`,
        right: isTablet ? '7%' : '4%',
      };

  // Root-level portal stage using `display: contents` so NO wrapper creates a stacking context
  // (Chromium implicitly creates a stacking context on `position: fixed`, which would trap child z-indices).
  // True root stacking order: Orbit Rings (z-5) < Back Planets (z-10..14) < ISS (z-15) < Fixed Sun (z-20) < Front Planets (z-22..27) < Foreground UI & Header (z-30) < Radial Overlay (z-50)
  const solarSystemStage = (
    <div
      aria-hidden="true"
      data-testid="floating-planets-stage"
      className="contents"
    >
      {/* LAYER 1 (z-[5]): Visible Elliptical Orbital Rings — strictly behind all planets & Sun */}
      <svg
        ref={orbitRingsRef}
        data-testid={isDesktop ? 'orbital-rings-desktop' : 'orbital-rings-responsive'}
        viewBox={`0 0 ${viewport.width} ${viewport.height}`}
        width={viewport.width}
        height={viewport.height}
        className="pointer-events-none fixed inset-0 z-[5] h-full w-full will-change-transform"
      >
        {/* Subtle inner solar sanctuary ring on desktop */}
        {isDesktop && (
          <circle
            cx={cx}
            cy={cy}
            r={innerHaloRadius}
            fill="none"
            stroke="var(--orbit-track-warm)"
            strokeWidth="0.95"
            opacity="0.58"
          />
        )}

        {SOLAR_PLANETS.map((planet) => {
          const { rx, ry } = radiiById[planet.id];
          return (
            <ellipse
              key={planet.id}
              data-orbit-planet={planet.id}
              cx={cx}
              cy={cy}
              rx={rx}
              ry={ry}
              fill="none"
              stroke={`var(${planet.trackStrokeVar})`}
              strokeWidth={isDesktop ? planet.trackStrokeWidth : Math.max(0.75, planet.trackStrokeWidth * 0.82)}
              strokeDasharray={planet.trackDashArray}
              transform={`rotate(${planet.tiltDeg} ${cx} ${cy})`}
            />
          );
        })}
      </svg>

      {/* LAYER 2 & 4 (dynamic z-index 10..14 back / 22..27 front): All 8 Orbiting Planets + Nested Lunar System */}
      {SOLAR_PLANETS.map((planet) => {
        const isEarth = planet.id === 'earth';
        const lunarBoxW = Math.ceil(lunarRadii.rx * 2 + 24);
        const lunarBoxH = Math.ceil(lunarRadii.ry * 2 + 24);

        return (
          <div
            key={planet.id}
            ref={(el) => {
              planetNodeRefs.current[planet.id] = el;
            }}
            data-planet-id={planet.id}
            className="pointer-events-none fixed left-0 top-0 will-change-transform"
          >
            {isEarth && (
              <>
                {/* Delicate Nested Lunar Orbit Track centered strictly on Earth (moves with Earth) */}
                <svg
                  data-testid="lunar-orbit-track"
                  viewBox={`${-lunarBoxW / 2} ${-lunarBoxH / 2} ${lunarBoxW} ${lunarBoxH}`}
                  width={lunarBoxW}
                  height={lunarBoxH}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 z-[1] -translate-x-1/2 -translate-y-1/2 overflow-visible"
                >
                  <ellipse
                    cx="0"
                    cy="0"
                    rx={lunarRadii.rx}
                    ry={lunarRadii.ry}
                    fill="none"
                    stroke="var(--orbit-track-soft)"
                    strokeWidth="0.85"
                    strokeDasharray="2 4.5"
                    opacity={isDark ? '0.72' : '0.76'}
                    transform={`rotate(${EARTH_MOON_CONFIG.tiltDeg})`}
                  />
                </svg>

                {/* Natural Satellite: Bulan orbiting Earth's local center */}
                <div
                  ref={moonNodeRef}
                  data-satellite-id="moon"
                  className="pointer-events-none absolute left-1/2 top-1/2 will-change-transform"
                >
                  <OrbitingMoonVisual
                    isDark={isDark}
                    rimRef={(el) => {
                      moonRimRef.current = el;
                    }}
                  />
                </div>
              </>
            )}

            <div className={isEarth ? 'relative z-10' : undefined}>
              <OrbitingPlanetVisual
                planet={planet}
                isDark={isDark}
                rimRef={(el) => {
                  planetRimRefs.current[planet.id] = el;
                }}
              />
            </div>
          </div>
        );
      })}

      {/* Authentic NASA ISS Satellite — Desktop upper-right preserved; Tablet/Mobile anchored gracefully above outer orbits */}
      <div
        ref={issParallaxRef}
        style={issResponsiveStyle}
        className="pointer-events-none fixed z-[15] w-11 will-change-transform md:w-16 lg:right-[5%] lg:top-[15%] lg:w-32 xl:w-36"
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
  );

  return (
    <section
      aria-label="Beranda — Navigasi Orbit"
      className="pointer-events-none relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden px-4 pb-4 pt-[58px] sm:px-6 md:px-9 md:pb-6 md:pt-[76px] lg:px-12 lg:pb-8 lg:pt-24"
    >
      {/* Portal the Solar System Stage to document.body so front/back planets sort accurately around the Fixed Sun (z-20) */}
      {typeof document !== 'undefined' ? createPortal(solarSystemStage, document.body) : null}

      {/* FOREGROUND EDITORIAL LAYOUT (Always above all planets at z-30; Desktop lg+ grid preserved unchanged) */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-between lg:grid lg:grid-cols-12 lg:items-center lg:gap-6">
        {/* HERO EDITORIAL COLUMN (Centered top on Mobile/Tablet; Left column on Desktop lg+) */}
        <div
          data-testid="home-hero-block"
          className="pointer-events-auto flex w-full shrink-0 flex-col items-center text-center lg:col-span-4 lg:items-start lg:text-left"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-2 lg:gap-2.5"
          >
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--solar-gold)]"
            />
            <span className="font-mono-tech text-[10px] tracking-[0.26em] text-[var(--solar-gold)] uppercase md:text-[11px] lg:tracking-[0.28em]">
              PORTOFOLIO · TATA SURYA
            </span>
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--solar-gold)] lg:hidden"
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
            className="font-display mt-2.5 text-[clamp(1.85rem,8.2vw,2.35rem)] leading-[0.96] font-semibold tracking-[-0.03em] text-[var(--text-primary)] uppercase md:mt-3.5 md:text-[2.75rem] md:leading-[0.97] lg:mt-4 lg:text-[clamp(2rem,4.1vw,3.75rem)] lg:leading-[0.98]"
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
            className="mt-2.5 flex flex-col items-center gap-0.5 md:mt-3.5 md:gap-1 lg:mt-4 lg:flex-row lg:flex-wrap lg:items-baseline lg:gap-x-3 lg:gap-y-1 lg:border-l lg:border-[var(--solar-line)] lg:pl-3.5"
          >
            <p className="font-editorial text-[20px] tracking-[0.02em] text-[var(--text-primary)] md:text-2xl">
              {PROFILE_DATA.ownerName}
            </p>
            <span className="font-mono-tech text-[9px] tracking-[0.22em] text-[var(--text-muted)] uppercase md:text-[10px]">
              {PROFILE_DATA.roleLabel}
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2 max-w-[308px] text-[12px] leading-[1.58] text-[var(--text-secondary)] md:mt-3 md:max-w-[440px] md:text-[13.5px] md:leading-[1.68] lg:mt-4 lg:max-w-sm lg:text-sm lg:leading-[1.75]"
          >
            {PROFILE_DATA.heroStatement}
          </motion.p>

          {/* Primary CTA + Secondary Orbit Dial Trigger (Stacked full-width on Mobile; Side-by-side on Tablet & Desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 flex w-full max-w-[310px] flex-col items-stretch gap-2 md:mt-4 md:w-auto md:max-w-none md:flex-row md:items-center md:gap-3.5 lg:mt-6 lg:gap-4"
          >
            <button
              type="button"
              onClick={() => onNavigate(worksStation)}
              data-testid="home-explore-works"
              className="group inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap border border-[var(--solar-bright)] bg-[var(--solar-bright)] px-4 py-2 text-[11px] font-semibold tracking-[0.16em] text-[var(--on-solar)] uppercase shadow-[0_0_24px_rgba(245,193,92,0.24)] transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] md:min-h-[44px] md:px-5 md:py-2.5 md:text-xs md:tracking-[0.18em] lg:gap-2.5"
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
              className="cosmic-glass font-mono-tech inline-flex min-h-[40px] cursor-pointer items-center justify-center whitespace-nowrap border border-[var(--border-strong)] px-4 py-2 text-[10px] tracking-[0.16em] text-[var(--text-secondary)] uppercase transition-colors hover:border-[var(--solar-gold)] hover:text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] md:min-h-[44px] md:px-5 md:py-2.5 md:text-[11px] md:tracking-[0.18em] lg:px-4"
            >
              BUKA NAVIGASI
            </button>
          </motion.div>

          {/* Compact Progress Indicator (Desktop left column; on mobile/tablet relocated cleanly to bottom footer strip) */}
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

        {/* DEDICATED RESPONSIVE SOLAR STAGE (Tablet & Mobile < lg — measured live via ResizeObserver) */}
        <div
          ref={solarStageRef}
          data-testid="solar-stage-container"
          aria-hidden="true"
          className="pointer-events-none relative my-1 min-h-[240px] w-full flex-1 md:my-2 md:min-h-[380px] lg:hidden"
        />

        {/* COMPACT MOBILE SOLAR HINT CARD (Neatly below solar stage & above bottom bar — zero collision with planets) */}
        <button
          type="button"
          onClick={onOpenOrbit}
          data-testid="mobile-solar-hint"
          aria-label="Matahari Pusat Orbit — Klik untuk membuka navigasi 6 stasiun"
          className="cosmic-glass pointer-events-auto mb-1.5 flex w-full max-w-[292px] shrink-0 cursor-pointer flex-col items-start rounded-md border border-[var(--border-subtle)] px-3.5 py-2 text-left shadow-[var(--shadow-subtle)] transition-colors hover:border-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] md:hidden"
        >
          <span className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--solar-gold)]"
            />
            <span className="font-mono-tech text-[9.5px] font-medium tracking-[0.18em] text-[var(--solar-gold)] uppercase">
              MATAHARI · PUSAT ORBIT
            </span>
          </span>
          <span className="mt-0.5 pl-3.5 text-[10.5px] leading-snug text-[var(--text-secondary)]">
            Klik Matahari untuk membuka &amp; memutar 6 stasiun.
          </span>
        </button>

        {/* PROTECTED CENTRAL SANCTUARY FOR THE FIXED INTERACTIVE SUN (Desktop lg+ preserved) */}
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
          className="pointer-events-auto hidden lg:col-span-3 lg:flex lg:flex-col lg:items-end lg:self-end lg:pb-6"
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
      <div className="pointer-events-auto relative z-10 mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)]/70 pt-3 sm:mt-4 sm:pt-3.5">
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
