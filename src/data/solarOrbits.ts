export type PlanetId =
  | 'mercury'
  | 'venus'
  | 'earth'
  | 'mars'
  | 'jupiter'
  | 'saturn'
  | 'uranus'
  | 'neptune';

export interface SolarPlanetConfig {
  id: PlanetId;
  name: string;
  order: number;
  src: string;
  isRinged?: boolean;
  testId?: string;
  /** Desktop reference semi-major axis (px on 1440x900) */
  rx: number;
  /** Desktop reference semi-minor axis (px on 1440x900) */
  ry: number;
  /** Subtle perspective orbital inclination (degrees) */
  tiltDeg: number;
  /** Orbital period in seconds (monotonic Kepler-inspired ordering: inner faster, outer slower) */
  periodSeconds: number;
  /** Initial orbital angle in degrees at t=0 (0° = 3 o'clock, 90° = 6 o'clock, 270° = 12 o'clock) */
  initialAngleDeg: number;
  /** Slow axial rotation duration in seconds for planetary surface texture */
  axialSpinDuration: string;
  /** Responsive visual diameter / width classes preserving approved Homepage proportions */
  sizeClass: string;
  imgScaleClass?: string;
  fallbackGradient: string;
  rimColor: string;
  atmosphereGlowDark?: string;
  atmosphereGlowLight?: string;
  trackStrokeVar: '--orbit-track-warm' | '--orbit-track' | '--orbit-track-soft';
  trackStrokeWidth: number;
  trackDashArray?: string;
  depthTier: 'inner' | 'mid' | 'outer';
  baseOpacity: number;
}

/**
 * Unified Heliocentric Solar System Configuration (8 Planets)
 * - Strictly ordered from innermost (Merkurius) to outermost (Neptunus).
 * - All planets revolve counterclockwise around the fixed central Sun.
 * - Initial angles at t=0 preserve the approved Visual Master Reference composition.
 */
export const SOLAR_PLANETS: SolarPlanetConfig[] = [
  {
    id: 'mercury',
    name: 'Merkurius',
    order: 1,
    src: '/assets/planet-mercury.jpg',
    testId: 'planet-mercury-orbit',
    rx: 170,
    ry: 84,
    tiltDeg: -4,
    periodSeconds: 42,
    initialAngleDeg: 44,
    axialSpinDuration: '58s',
    sizeClass: 'h-4 w-4 sm:h-7 sm:w-7 lg:h-8 lg:w-8 xl:h-9 xl:w-9',
    imgScaleClass: 'scale-[1.18]',
    fallbackGradient: 'radial-gradient(circle at 25% 25%, #b8b1a6 0%, #524d46 58%, #12100e 100%)',
    rimColor: 'rgba(255, 228, 178, 0.44)',
    trackStrokeVar: '--orbit-track-warm',
    trackStrokeWidth: 1.1,
    depthTier: 'inner',
    baseOpacity: 0.96,
  },
  {
    id: 'venus',
    name: 'Venus',
    order: 2,
    src: '/assets/planet-venus.jpg',
    testId: 'planet-venus-orbit',
    rx: 238,
    ry: 118,
    tiltDeg: -2.5,
    periodSeconds: 66,
    initialAngleDeg: 222,
    axialSpinDuration: '74s',
    sizeClass: 'h-4 w-4 sm:h-6 sm:w-6 lg:h-7 lg:w-7',
    imgScaleClass: 'scale-[1.16]',
    fallbackGradient: 'radial-gradient(circle at 60% 65%, #e5a34d 0%, #8a5116 62%, #1b1006 100%)',
    rimColor: 'rgba(255, 214, 152, 0.45)',
    trackStrokeVar: '--orbit-track-warm',
    trackStrokeWidth: 1.05,
    depthTier: 'inner',
    baseOpacity: 0.9,
  },
  {
    id: 'earth',
    name: 'Bumi',
    order: 3,
    src: '/assets/planet-earth.jpg',
    testId: 'planet-earth-sphere',
    rx: 316,
    ry: 158,
    tiltDeg: -1.5,
    periodSeconds: 94,
    initialAngleDeg: 102,
    axialSpinDuration: '44s',
    sizeClass: 'h-8 w-8 sm:h-11 sm:w-11 lg:h-[54px] lg:w-[54px] xl:h-[60px] xl:w-[60px]',
    imgScaleClass: 'scale-[1.14]',
    fallbackGradient: 'radial-gradient(circle at 65% 28%, #7ac4ff 0%, #1c5db5 55%, #081530 100%)',
    rimColor: 'rgba(165, 218, 255, 0.58)',
    atmosphereGlowDark:
      '0 0 22px rgba(84, 162, 255, 0.36), inset 0 0 8px rgba(152, 214, 255, 0.36)',
    atmosphereGlowLight:
      '0 0 14px rgba(56, 128, 232, 0.24), inset 0 0 6px rgba(132, 198, 255, 0.3)',
    trackStrokeVar: '--orbit-track',
    trackStrokeWidth: 1.2,
    depthTier: 'mid',
    baseOpacity: 1,
  },
  {
    id: 'mars',
    name: 'Mars',
    order: 4,
    src: '/assets/planet-mars.jpg',
    testId: 'planet-mars-orbit',
    rx: 398,
    ry: 198,
    tiltDeg: 1.5,
    periodSeconds: 130,
    initialAngleDeg: 146,
    axialSpinDuration: '52s',
    sizeClass: 'h-5 w-5 sm:h-8 sm:w-8 lg:h-9 lg:w-9 xl:h-10 xl:w-10',
    imgScaleClass: 'scale-[1.36]',
    fallbackGradient: 'radial-gradient(circle at 68% 35%, #d97848 0%, #8c3d1e 65%, #1d0c08 100%)',
    rimColor: 'rgba(255, 198, 152, 0.44)',
    trackStrokeVar: '--orbit-track',
    trackStrokeWidth: 1.15,
    depthTier: 'mid',
    baseOpacity: 0.96,
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    order: 5,
    src: '/assets/planet-jupiter.jpg',
    testId: 'planet-jupiter-orbit',
    rx: 486,
    ry: 242,
    tiltDeg: -2,
    periodSeconds: 185,
    initialAngleDeg: 244,
    axialSpinDuration: '38s',
    sizeClass: 'h-9 w-9 sm:h-14 sm:w-14 lg:h-[68px] lg:w-[68px] xl:h-[78px] xl:w-[78px]',
    imgScaleClass: 'scale-[1.36]',
    fallbackGradient: 'radial-gradient(circle at 60% 65%, #e2c098 0%, #9b6a44 62%, #24160e 100%)',
    rimColor: 'rgba(255, 224, 174, 0.42)',
    trackStrokeVar: '--orbit-track-soft',
    trackStrokeWidth: 1.1,
    depthTier: 'mid',
    baseOpacity: 0.98,
  },
  {
    id: 'saturn',
    name: 'Saturnus',
    order: 6,
    src: '/assets/planet-saturn.png',
    isRinged: true,
    testId: 'planet-saturn-orbit',
    rx: 576,
    ry: 288,
    tiltDeg: 2,
    periodSeconds: 250,
    initialAngleDeg: 46,
    axialSpinDuration: '0s',
    sizeClass: 'w-20 sm:w-32 md:w-40 lg:w-52 xl:w-60',
    fallbackGradient: 'radial-gradient(circle at 32% 32%, #f5dfb0 0%, #b89558 64%, #2e2314 100%)',
    rimColor: 'rgba(255, 226, 168, 0.4)',
    trackStrokeVar: '--orbit-track',
    trackStrokeWidth: 1.1,
    trackDashArray: '8 6',
    depthTier: 'outer',
    baseOpacity: 0.98,
  },
  {
    id: 'uranus',
    name: 'Uranus',
    order: 7,
    src: '/assets/planet-uranus.jpg',
    testId: 'planet-uranus-orbit',
    rx: 656,
    ry: 326,
    tiltDeg: -1.5,
    periodSeconds: 320,
    initialAngleDeg: 355,
    axialSpinDuration: '60s',
    sizeClass: 'h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6',
    imgScaleClass: 'scale-[1.28]',
    fallbackGradient: 'radial-gradient(circle at 25% 50%, #c6eef2 0%, #6eaeb8 65%, #162c33 100%)',
    rimColor: 'rgba(210, 245, 250, 0.44)',
    trackStrokeVar: '--orbit-track-soft',
    trackStrokeWidth: 1,
    trackDashArray: '3 9',
    depthTier: 'outer',
    baseOpacity: 0.85,
  },
  {
    id: 'neptune',
    name: 'Neptunus',
    order: 8,
    src: '/assets/planet-neptune.jpg',
    testId: 'planet-neptune-orbit',
    rx: 724,
    ry: 360,
    tiltDeg: 1,
    periodSeconds: 400,
    initialAngleDeg: 304,
    axialSpinDuration: '56s',
    sizeClass: 'h-5 w-5 sm:h-9 sm:w-9 lg:h-11 lg:w-11 xl:h-12 xl:w-12',
    imgScaleClass: 'scale-[1.18]',
    fallbackGradient: 'radial-gradient(circle at 30% 65%, #5b8cff 0%, #2445b5 62%, #0a1438 100%)',
    rimColor: 'rgba(148, 192, 255, 0.48)',
    trackStrokeVar: '--orbit-track-soft',
    trackStrokeWidth: 0.95,
    trackDashArray: '2 10',
    depthTier: 'outer',
    baseOpacity: 0.92,
  },
];

export interface ViewportOrbitGeometry {
  cx: number;
  cy: number;
  scaleX: number;
  scaleY: number;
  isDesktop: boolean;
  isTablet: boolean;
}

/**
 * Computes exact Sun center (cx, cy) and proportional ellipse scaling for any viewport
 * so every orbital track and orbiting planet stays mathematically anchored to the fixed Sun.
 */
export function computeSolarViewportGeometry(width: number, height: number): ViewportOrbitGeometry {
  const isDesktop = width >= 1024;
  const isTablet = width >= 768 && width < 1024;

  if (isDesktop) {
    const scale = Math.max(0.76, Math.min(1.08, Math.min(width / 1440, height / 900)));
    // Account for the MASUK ORBIT pill stacked below the Sun inside OrbitNavigation's centered flex column (~24.5px)
    return {
      cx: width * 0.5,
      cy: height * 0.5 - 24.5,
      scaleX: scale,
      scaleY: scale,
      isDesktop: true,
      isTablet: false,
    };
  }

  // Matches OrbitNavigation fixed Sun sphere center: bottom-[10.5vh] + pill height (~44px) + half sunHomeSize
  const isCompact = width < 520;
  const sunHomeSize = isCompact ? 104 : 124;
  const labelStackHeight = isCompact ? 42 : 48;
  const cy = height * (1 - 0.105) - labelStackHeight - sunHomeSize / 2;

  if (isTablet) {
    return {
      cx: width * 0.5,
      cy,
      scaleX: Math.min(0.64, (width * 0.58) / 724),
      scaleY: Math.min(0.64, (height * 0.24) / 360),
      isDesktop: false,
      isTablet: true,
    };
  }

  // Mobile portrait: compact elliptical system anchored precisely around the lower-center Sun sphere
  return {
    cx: width * 0.5,
    cy,
    scaleX: Math.min(0.46, (width * 0.52) / 724),
    scaleY: Math.min(0.46, (height * 0.2) / 360),
    isDesktop: false,
    isTablet: false,
  };
}

export interface LunarOrbitConfig {
  id: 'moon';
  name: string;
  src: string;
  testId: string;
  /** Local semi-major axis around Earth on Desktop (px) */
  rxDesktop: number;
  /** Local semi-minor axis around Earth on Desktop (px) */
  ryDesktop: number;
  /** Subtle perspective tilt of lunar orbital plane (degrees) */
  tiltDeg: number;
  /** Visual orbital period around Earth in seconds (shorter than Earth's 94s solar orbit) */
  periodSeconds: number;
  /** Initial orbital angle around Earth at t=0 (degrees) */
  initialAngleDeg: number;
  /** Gentle lunar surface axial rotation duration */
  axialSpinDuration: string;
  sizeClass: string;
  fallbackGradient: string;
  rimColor: string;
}

/**
 * Natural satellite of Earth (Bulan) — nested heliocentric-geocentric orbit.
 * Moves strictly around Earth's local center while Earth orbits the Sun.
 */
export const EARTH_MOON_CONFIG: LunarOrbitConfig = {
  id: 'moon',
  name: 'Bulan',
  src: '/assets/moon.jpg',
  testId: 'planet-earth-moon',
  rxDesktop: 48,
  ryDesktop: 26,
  tiltDeg: -14,
  periodSeconds: 14,
  initialAngleDeg: 38,
  axialSpinDuration: '68s',
  sizeClass: 'h-3 w-3 sm:h-3.5 sm:w-3.5 lg:h-4 lg:w-4 xl:h-[17px] xl:w-[17px]',
  fallbackGradient:
    'radial-gradient(circle at 38% 36%, #e3e4e8 0%, #b1b4bc 42%, #747882 76%, #31343b 100%)',
  rimColor: 'rgba(238, 240, 246, 0.42)',
};

export function computeLunarOrbitRadii(width: number): { rx: number; ry: number } {
  if (width >= 1280) {
    return { rx: EARTH_MOON_CONFIG.rxDesktop, ry: EARTH_MOON_CONFIG.ryDesktop };
  }
  if (width >= 1024) {
    return { rx: 43, ry: 23 };
  }
  if (width >= 768) {
    return { rx: 36, ry: 20 };
  }
  return { rx: 28, ry: 16 };
}

/**
 * Computes exact 2D point on a tilted ellipse around (cx, cy) for angle in radians.
 */
export function computeOrbitPoint(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  tiltDeg: number,
  angleRad: number
): { x: number; y: number; depthFactor: number } {
  const ex = Math.cos(angleRad) * rx;
  const ey = Math.sin(angleRad) * ry;
  const tiltRad = (tiltDeg * Math.PI) / 180;
  const cosT = Math.cos(tiltRad);
  const sinT = Math.sin(tiltRad);

  const x = cx + ex * cosT - ey * sinT;
  const y = cy + ex * sinT + ey * cosT;
  // depthFactor: -1 on far top arc (behind Sun), +1 on near bottom arc (foreground)
  const depthFactor = Math.sin(angleRad);

  return { x, y, depthFactor };
}
