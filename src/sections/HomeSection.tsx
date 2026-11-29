import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { NAV_STATIONS } from '../data/navigation';
import { PROFILE_DATA } from '../data/profile';
import { NavStation } from '../types/portfolio';
import { resolveAssetUrl } from '../utils/assetUrl';

interface HomeSectionProps {
  onOpenOrbit: () => void;
  onNavigate: (station: NavStation) => void;
}

type FloatAnimationClass =
  | 'animate-float-a'
  | 'animate-float-b'
  | 'animate-float-c'
  | 'animate-float-d';

/**
 * Free-floating spherical astronomical planet rendered from authentic NASA imagery
 * with directional solar rim illumination, soft terminator shadow, zero black borders,
 * and automatic CSS gradient fallback.
 */
const FloatingPlanet: React.FC<{
  src: string;
  sizeClass: string;
  imgScaleClass?: string;
  fallbackGradient: string;
  rimAngle: string;
  rimColor?: string;
  atmosphereGlow?: string;
  testId?: string;
  floatClass: FloatAnimationClass;
  floatDuration: string;
  floatDelay: string;
  isDark: boolean;
  depth?: 'far' | 'mid' | 'near';
  className?: string;
}> = ({
  src,
  sizeClass,
  imgScaleClass = 'scale-[1.14]',
  fallbackGradient,
  rimAngle,
  rimColor = 'rgba(255, 224, 162, 0.42)',
  atmosphereGlow,
  testId,
  floatClass,
  floatDuration,
  floatDelay,
  isDark,
  depth = 'mid',
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  const baseShadow =
    depth === 'near'
      ? isDark
        ? '0 18px 42px rgba(0, 0, 0, 0.72), 0 0 22px rgba(255, 184, 77, 0.14)'
        : '0 14px 32px rgba(17, 22, 41, 0.24)'
      : depth === 'mid'
        ? isDark
          ? '0 12px 28px rgba(0, 0, 0, 0.62)'
          : '0 10px 22px rgba(17, 22, 41, 0.18)'
        : isDark
          ? '0 6px 18px rgba(0, 0, 0, 0.45)'
          : '0 6px 14px rgba(17, 22, 41, 0.12)';

  const depthShadow = atmosphereGlow ? `${baseShadow}, ${atmosphereGlow}` : baseShadow;

  return (
    <div
      data-testid={testId}
      className={`${floatClass} relative overflow-hidden rounded-full ${sizeClass} ${className}`}
      style={
        {
          background: fallbackGradient,
          boxShadow: depthShadow,
          '--float-duration': floatDuration,
          '--float-delay': floatDelay,
        } as React.CSSProperties
      }
    >
      {!failed && (
        <img
          src={resolveAssetUrl(src)}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgScaleClass}`}
        />
      )}
      {/* Realistic directional solar rim illumination & shadowed night hemisphere */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{
          background: isDark
            ? `linear-gradient(${rimAngle}, ${rimColor} 0%, transparent 36%, rgba(5, 8, 20, 0.76) 86%, rgba(4, 6, 16, 0.9) 100%)`
            : `linear-gradient(${rimAngle}, ${rimColor} 0%, transparent 42%, rgba(17, 22, 41, 0.48) 92%)`,
        }}
      />
    </div>
  );
};

/**
 * Free-floating NASA Cassini Saturn rendered from clean transparent PNG
 * so natural planetary rings float effortlessly across both Dark and Light themes.
 */
const FloatingSaturn: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className="animate-float-saturn relative w-28 sm:w-36 md:w-44 lg:w-56 xl:w-64"
      style={
        {
          '--float-duration': '27s',
          '--float-delay': '0.8s',
        } as React.CSSProperties
      }
    >
      {!failed ? (
        <img
          src={resolveAssetUrl('/assets/planet-saturn.png')}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className={`h-auto w-full select-none transition-all duration-700 ${
            isDark
              ? 'opacity-95 drop-shadow-[0_18px_36px_rgba(0,0,0,0.75)]'
              : 'opacity-90 drop-shadow-[0_14px_26px_rgba(17,22,41,0.22)]'
          }`}
        />
      ) : (
        <div
          className="mx-auto h-16 w-16 rounded-full"
          style={{
            background:
              'radial-gradient(circle at 32% 32%, #f5dfb0 0%, #b89558 64%, #2e2314 100%)',
          }}
        />
      )}
    </div>
  );
};

export const HomeSection: React.FC<HomeSectionProps> = ({ onOpenOrbit, onNavigate }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const parallaxFarRef = useRef<HTMLDivElement | null>(null);
  const parallaxMidRef = useRef<HTMLDivElement | null>(null);
  const parallaxNearRef = useRef<HTMLDivElement | null>(null);
  const [satFailed, setSatFailed] = useState(false);

  // One-shot rAF-coalesced pointer parallax (0 continuous loop, 0 React re-renders, disabled on reduced-motion)
  useEffect(() => {
    const mediaQuery =
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;

    let rafId: number | null = null;
    let pendingX = 0;
    let pendingY = 0;

    const resetParallax = () => {
      if (parallaxFarRef.current) {
        parallaxFarRef.current.style.transform = 'translate3d(0px, 0px, 0px)';
      }
      if (parallaxMidRef.current) {
        parallaxMidRef.current.style.transform = 'translate3d(0px, 0px, 0px)';
      }
      if (parallaxNearRef.current) {
        parallaxNearRef.current.style.transform = 'translate3d(0px, 0px, 0px)';
      }
    };

    const applyTransform = () => {
      rafId = null;
      if (parallaxFarRef.current) {
        parallaxFarRef.current.style.transform = `translate3d(${pendingX * -0.25}px, ${pendingY * -0.2}px, 0px)`;
      }
      if (parallaxMidRef.current) {
        parallaxMidRef.current.style.transform = `translate3d(${pendingX * -0.6}px, ${pendingY * -0.45}px, 0px)`;
      }
      if (parallaxNearRef.current) {
        parallaxNearRef.current.style.transform = `translate3d(${pendingX * 0.95}px, ${pendingY * 0.7}px, 0px)`;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (window.innerWidth < 768) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      pendingX = nx * 11;
      pendingY = ny * 9;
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

  return (
    <section
      aria-label="Beranda — Navigasi Orbit"
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden px-5 pb-5 pt-[74px] sm:px-9 sm:pb-7 sm:pt-24 lg:px-12 lg:pb-8"
    >
      {/* LIVING SOLAR SYSTEM STAGE (Visible elliptical orbital rings behind 3-depth free-floating planets + spherical Earth + ISS) */}
      <div
        aria-hidden="true"
        data-testid="floating-planets-stage"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        {/* VISIBLE ELLIPTICAL ORBITAL RINGS — Desktop (centered around central Sun at 50%, 50%; behind all planets) */}
        <svg
          data-testid="orbital-rings-desktop"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 z-0 hidden h-full w-full lg:block"
        >
          {/* Subtle inner solar sanctuary ring */}
          <circle
            cx="720"
            cy="450"
            r="142"
            fill="none"
            stroke="var(--orbit-track-warm)"
            strokeWidth="1"
            opacity="0.65"
          />
          {/* Orbit 1 — Inner Mercury perspective ellipse */}
          <ellipse
            cx="720"
            cy="450"
            rx="215"
            ry="102"
            fill="none"
            stroke="var(--orbit-track-warm)"
            strokeWidth="1.15"
            transform="rotate(-4 720 450)"
          />
          {/* Orbit 2 — Venus / Inner Earth perspective ellipse */}
          <ellipse
            cx="720"
            cy="450"
            rx="340"
            ry="164"
            fill="none"
            stroke="var(--orbit-track)"
            strokeWidth="1.2"
            transform="rotate(-2 720 450)"
          />
          {/* Orbit 3 — Earth / Mars perspective ellipse */}
          <ellipse
            cx="720"
            cy="452"
            rx="475"
            ry="230"
            fill="none"
            stroke="var(--orbit-track)"
            strokeWidth="1.25"
            transform="rotate(1.5 720 452)"
          />
          {/* Orbit 4 — Jupiter perspective ellipse */}
          <ellipse
            cx="720"
            cy="454"
            rx="620"
            ry="302"
            fill="none"
            stroke="var(--orbit-track-soft)"
            strokeWidth="1.15"
            transform="rotate(-2.5 720 454)"
          />
          {/* Orbit 5 — Saturn perspective ellipse */}
          <ellipse
            cx="720"
            cy="456"
            rx="765"
            ry="372"
            fill="none"
            stroke="var(--orbit-track)"
            strokeWidth="1.15"
            strokeDasharray="8 6"
            transform="rotate(2 720 456)"
          />
          {/* Orbit 6 — Outer Uranus / Neptune deep orbit */}
          <ellipse
            cx="720"
            cy="458"
            rx="910"
            ry="442"
            fill="none"
            stroke="var(--orbit-track-soft)"
            strokeWidth="1.05"
            strokeDasharray="3 9"
            transform="rotate(-1.5 720 458)"
          />
        </svg>

        {/* VISIBLE ELLIPTICAL ORBITAL RINGS — Tablet Portrait (md only, centered precisely on 768x1024 Sun at y=806) */}
        <svg
          data-testid="orbital-rings-tablet"
          viewBox="0 0 768 1024"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 z-0 hidden h-full w-full md:block lg:hidden"
        >
          <ellipse
            cx="384"
            cy="806"
            rx="118"
            ry="52"
            fill="none"
            stroke="var(--orbit-track-warm)"
            strokeWidth="1.2"
            transform="rotate(-3 384 806)"
          />
          <ellipse
            cx="384"
            cy="806"
            rx="212"
            ry="102"
            fill="none"
            stroke="var(--orbit-track)"
            strokeWidth="1.25"
            transform="rotate(-2 384 806)"
          />
          <ellipse
            cx="384"
            cy="806"
            rx="315"
            ry="165"
            fill="none"
            stroke="var(--orbit-track)"
            strokeWidth="1.25"
            transform="rotate(2 384 806)"
          />
          <ellipse
            cx="384"
            cy="806"
            rx="430"
            ry="245"
            fill="none"
            stroke="var(--orbit-track-soft)"
            strokeWidth="1.15"
            strokeDasharray="7 6"
            transform="rotate(-2 384 806)"
          />
          <ellipse
            cx="384"
            cy="806"
            rx="560"
            ry="345"
            fill="none"
            stroke="var(--orbit-track-soft)"
            strokeWidth="1.1"
            strokeDasharray="3 8"
            transform="rotate(1.5 384 806)"
          />
        </svg>

        {/* VISIBLE ELLIPTICAL ORBITAL RINGS — Mobile Portrait (< md, centered precisely on smartphone Sun at ~78.5% height) */}
        <svg
          data-testid="orbital-rings-mobile"
          viewBox="0 0 400 844"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 z-0 block h-full w-full md:hidden"
        >
          <ellipse
            cx="200"
            cy="662"
            rx="84"
            ry="38"
            fill="none"
            stroke="var(--orbit-track-warm)"
            strokeWidth="1.15"
            transform="rotate(-3 200 662)"
          />
          <ellipse
            cx="200"
            cy="662"
            rx="136"
            ry="70"
            fill="none"
            stroke="var(--orbit-track)"
            strokeWidth="1.2"
            transform="rotate(-2 200 662)"
          />
          <ellipse
            cx="200"
            cy="662"
            rx="196"
            ry="112"
            fill="none"
            stroke="var(--orbit-track)"
            strokeWidth="1.2"
            transform="rotate(2 200 662)"
          />
          <ellipse
            cx="200"
            cy="662"
            rx="270"
            ry="164"
            fill="none"
            stroke="var(--orbit-track-soft)"
            strokeWidth="1.1"
            strokeDasharray="6 6"
            transform="rotate(-2 200 662)"
          />
          <ellipse
            cx="200"
            cy="662"
            rx="360"
            ry="230"
            fill="none"
            stroke="var(--orbit-track-soft)"
            strokeWidth="1.05"
            strokeDasharray="3 8"
            transform="rotate(1.5 200 662)"
          />
        </svg>

        {/* DEPTH LAYER 1 (FAR): Distant Venus, Neptune, Uranus */}
        <div
          ref={parallaxFarRef}
          className="absolute inset-0 z-10 transition-transform duration-700 ease-out motion-reduce:transition-none"
        >
          {/* Venus — distant warm amber sphere in upper-left far sky (desktop xl+) */}
          <div className="absolute left-[22%] top-[12%] hidden xl:block">
            <FloatingPlanet
              src="/assets/planet-venus.jpg"
              sizeClass="h-7 w-7"
              imgScaleClass="scale-[1.12]"
              fallbackGradient="radial-gradient(circle at 60% 65%, #e5a34d 0%, #8a5116 62%, #1b1006 100%)"
              rimAngle="135deg"
              floatClass="animate-float-c"
              floatDuration="31s"
              floatDelay="1.2s"
              isDark={isDark}
              depth="far"
              className="opacity-78"
            />
          </div>

          {/* Neptune — deep cobalt azure ice giant in upper-right cosmic space (mobile above-right of Sun, tablet/desktop upper-right sky) */}
          <div className="absolute right-[13%] top-[56%] sm:right-[24%] sm:top-[16%] lg:right-[28%] lg:top-[15%]">
            <FloatingPlanet
              src="/assets/planet-neptune.jpg"
              sizeClass="h-6 w-6 sm:h-10 sm:w-10 lg:h-12 lg:w-12"
              imgScaleClass="scale-[1.18]"
              fallbackGradient="radial-gradient(circle at 30% 65%, #5b8cff 0%, #2445b5 62%, #0a1438 100%)"
              rimAngle="220deg"
              rimColor="rgba(148, 192, 255, 0.45)"
              floatClass="animate-float-b"
              floatDuration="29s"
              floatDelay="0.5s"
              isDark={isDark}
              depth="far"
              className="opacity-90"
            />
          </div>

          {/* Uranus — subtle pale cyan distant sphere on far right mid-horizon (desktop xl+) */}
          <div className="absolute right-[6%] top-[43%] hidden xl:block">
            <FloatingPlanet
              src="/assets/planet-uranus.jpg"
              sizeClass="h-6 w-6"
              imgScaleClass="scale-[1.28]"
              fallbackGradient="radial-gradient(circle at 25% 50%, #c6eef2 0%, #6eaeb8 65%, #162c33 100%)"
              rimAngle="265deg"
              rimColor="rgba(210, 245, 250, 0.4)"
              floatClass="animate-float-d"
              floatDuration="37s"
              floatDelay="2.4s"
              isDark={isDark}
              depth="far"
              className="opacity-76"
            />
          </div>
        </div>

        {/* DEPTH LAYER 2 (MID): Jupiter, Spherical Earth, Mars, Mercury, and Subordinate ISS Satellite */}
        <div
          ref={parallaxMidRef}
          className="absolute inset-0 z-20 transition-transform duration-700 ease-out motion-reduce:transition-none"
        >
          {/* Jupiter — prominent swirling gas giant floating freely in upper-mid space */}
          <div className="absolute left-[34%] top-[14%] hidden md:block lg:left-[35%] lg:top-[13%]">
            <FloatingPlanet
              src="/assets/planet-jupiter.jpg"
              sizeClass="h-14 w-14 lg:h-[72px] lg:w-[72px] xl:h-20 xl:w-20"
              imgScaleClass="scale-[1.36]"
              fallbackGradient="radial-gradient(circle at 60% 65%, #e2c098 0%, #9b6a44 62%, #24160e 100%)"
              rimAngle="140deg"
              floatClass="animate-float-a"
              floatDuration="23s"
              floatDelay="0.4s"
              isDark={isDark}
              depth="mid"
            />
          </div>

          {/* Earth — full spherical Blue Marble floating naturally in mid-orbit with atmospheric rim glow & 3D shadow */}
          <div className="absolute left-[9%] top-[71%] sm:left-[18%] sm:top-[66%] md:left-[24%] md:top-[69%] lg:left-[44%] lg:top-[76%] xl:left-[45%] xl:top-[77%]">
            <FloatingPlanet
              testId="planet-earth-sphere"
              src="/assets/planet-earth.jpg"
              sizeClass="h-10 w-10 sm:h-12 sm:w-12 lg:h-[58px] lg:w-[58px] xl:h-[62px] xl:w-[62px]"
              imgScaleClass="scale-[1.06]"
              fallbackGradient="radial-gradient(circle at 65% 28%, #7ac4ff 0%, #1c5db5 55%, #081530 100%)"
              rimAngle="24deg"
              rimColor="rgba(165, 218, 255, 0.56)"
              atmosphereGlow={
                isDark
                  ? '0 0 20px rgba(84, 162, 255, 0.34), inset 0 0 8px rgba(152, 214, 255, 0.35)'
                  : '0 0 14px rgba(56, 128, 232, 0.24), inset 0 0 6px rgba(132, 198, 255, 0.3)'
              }
              floatClass="animate-float-b"
              floatDuration="21s"
              floatDelay="0.7s"
              isDark={isDark}
              depth="mid"
            />
          </div>

          {/* Mars — warm terracotta planet (upper-right Hero accent on mobile portrait, mid-left orbit on tablet/desktop) */}
          <div className="absolute right-[8%] top-[19%] sm:right-[12%] sm:top-[22%] md:left-[18%] md:right-auto md:top-[52%] lg:left-[34%] lg:top-[65%]">
            <FloatingPlanet
              src="/assets/planet-mars.jpg"
              sizeClass="h-7 w-7 sm:h-8 sm:w-8 lg:h-10 lg:w-10"
              imgScaleClass="scale-[1.38]"
              fallbackGradient="radial-gradient(circle at 68% 35%, #d97848 0%, #8c3d1e 65%, #1d0c08 100%)"
              rimAngle="48deg"
              floatClass="animate-float-d"
              floatDuration="19s"
              floatDelay="1.5s"
              isDark={isDark}
              depth="mid"
            />
          </div>

          {/* Mercury — crisp cratered inner world (upper-left solar arc on mobile portrait, inner right orbit on desktop) */}
          <div className="absolute left-[10%] top-[58%] sm:left-auto sm:right-[26%] sm:top-[57%] lg:left-[60%] lg:right-auto lg:top-[58%]">
            <FloatingPlanet
              src="/assets/planet-mercury.jpg"
              sizeClass="h-6 w-6 sm:h-8 sm:w-8 lg:h-9 lg:w-9"
              imgScaleClass="scale-[1.14]"
              fallbackGradient="radial-gradient(circle at 25% 25%, #b8b1a6 0%, #524d46 58%, #12100e 100%)"
              rimAngle="315deg"
              floatClass="animate-float-c"
              floatDuration="17s"
              floatDelay="0.9s"
              isDark={isDark}
              depth="mid"
            />
          </div>

          {/* Authentic NASA ISS Satellite — restrained upper-right exploration detail (clean transparent cutout in Dark & Light) */}
          <div className="absolute right-[4%] top-[14%] hidden w-24 md:block lg:right-[5%] lg:top-[15%] lg:w-32 xl:w-36">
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

        {/* DEPTH LAYER 3 (NEAR FOREGROUND): Ringed Saturn Floating Free in Lower-Right Open Space */}
        <div
          ref={parallaxNearRef}
          className="absolute inset-0 z-30 transition-transform duration-700 ease-out motion-reduce:transition-none"
        >
          <div className="absolute bottom-[25%] right-[2%] sm:bottom-[24%] sm:right-[6%] md:bottom-[20%] md:right-[9%] lg:bottom-[14%] lg:right-[17%] xl:bottom-[13%] xl:right-[18%]">
            <FloatingSaturn isDark={isDark} />
          </div>
        </div>
      </div>

      {/* FOREGROUND ASYMMETRIC EDITORIAL LAYOUT */}
      <div className="relative z-10 grid flex-1 grid-cols-1 items-start gap-6 pb-48 sm:pb-56 lg:grid-cols-12 lg:items-center lg:pb-0">
        {/* LEFT HERO EDITORIAL COLUMN (ORBIT Identity, Headline, [NAMA LENGKAP], Statement, CTA) */}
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

      {/* BOTTOM HUD TELEMETRY STRIP (Mobile/Tablet: Master Reference 01/06 Solar Map Active progress strip; Desktop: full telemetry) */}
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
