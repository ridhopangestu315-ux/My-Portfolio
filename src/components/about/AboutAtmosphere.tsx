import React, { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { resolveAssetUrl } from '../../utils/assetUrl';

interface StarPin {
  id: number;
  left: string;
  top: string;
  size: number;
  opacity: number;
  warm?: boolean;
}

const ABOUT_STARS: StarPin[] = [
  { id: 1, left: '34%', top: '12%', size: 1.5, opacity: 0.72 },
  { id: 2, left: '39%', top: '20%', size: 1, opacity: 0.45 },
  { id: 3, left: '43%', top: '8%', size: 2, opacity: 0.8, warm: true },
  { id: 4, left: '48%', top: '14%', size: 1, opacity: 0.5 },
  { id: 5, left: '54%', top: '6%', size: 1.5, opacity: 0.68 },
  { id: 6, left: '67%', top: '9%', size: 1.5, opacity: 0.65, warm: true },
  { id: 7, left: '72%', top: '16%', size: 1, opacity: 0.48 },
  { id: 8, left: '79%', top: '11%', size: 2, opacity: 0.78 },
  { id: 9, left: '84%', top: '21%', size: 1.2, opacity: 0.52 },
  { id: 10, left: '36%', top: '34%', size: 1.4, opacity: 0.58, warm: true },
  { id: 11, left: '41%', top: '42%', size: 1, opacity: 0.42 },
  { id: 12, left: '77%', top: '33%', size: 1.4, opacity: 0.55 },
  { id: 13, left: '88%', top: '29%', size: 1.5, opacity: 0.62 },
  { id: 14, left: '28%', top: '16%', size: 1, opacity: 0.4 },
  { id: 15, left: '16%', top: '28%', size: 1.2, opacity: 0.42 },
  { id: 16, left: '63%', top: '18%', size: 1.2, opacity: 0.46, warm: true },
];

/**
 * Dedicated cinematic cosmic atmosphere for the About (The Explorer) stage.
 * Layers a diagonal Milky Way nebula band behind the portrait, a curved Earth Horizon
 * in the lower-right, subtle starfield depth, and tailored Dark/Light ambient lighting.
 */
export const AboutAtmosphere: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [nebulaFailed, setNebulaFailed] = useState(false);
  const [earthFailed, setEarthFailed] = useState(false);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* 1. Primary Editorial Deep Space / Warm Ivory Backdrop */}
      <div
        className="theme-transition absolute inset-0"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 75% 70% at 62% 38%, rgba(20, 32, 66, 0.72) 0%, rgba(10, 16, 34, 0.94) 54%, #060a16 100%)'
            : 'radial-gradient(ellipse 80% 72% at 62% 36%, rgba(247, 232, 198, 0.55) 0%, rgba(247, 243, 233, 0.96) 52%, #ebe0cc 100%)',
        }}
      />

      {/* 2. Diagonal Nebula Band Sweeping Behind Portrait (Bottom-Left to Upper-Right) */}
      {!nebulaFailed && (
        <div
          className="absolute inset-0 overflow-hidden"
          style={{
            maskImage:
              'radial-gradient(ellipse 68% 58% at 56% 40%, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.48) 46%, transparent 82%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 68% 58% at 56% 40%, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.48) 46%, transparent 82%)',
          }}
        >
          <img
            src={resolveAssetUrl('/assets/nebula.jpg')}
            alt=""
            loading="eager"
            decoding="async"
            onError={() => setNebulaFailed(true)}
            className={`h-full w-full scale-110 object-cover transition-opacity duration-700 ${
              isDark
                ? 'opacity-[0.34] brightness-[0.92] contrast-[1.15] mix-blend-screen'
                : 'opacity-[0.09] sepia-[0.42] contrast-[0.95] mix-blend-multiply'
            }`}
            style={{
              transform: 'rotate(-22deg) scale(1.22)',
              objectPosition: '58% 42%',
            }}
          />
        </div>
      )}

      {/* 3. Atmospheric Nebula Warm-Gold & Violet-Blue Ambient Light Bleed */}
      {isDark ? (
        <>
          <div
            className="absolute left-[36%] top-[16%] h-[360px] w-[520px] -rotate-[28deg] rounded-full opacity-30 blur-[110px]"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(245, 193, 92, 0.45) 0%, rgba(120, 152, 255, 0.24) 55%, transparent 80%)',
            }}
          />
          <div
            className="absolute left-[22%] top-[34%] h-[300px] w-[360px] rounded-full opacity-22 blur-[120px]"
            style={{
              background: 'radial-gradient(circle, rgba(139, 114, 255, 0.48) 0%, transparent 72%)',
            }}
          />
          {/* Left editorial legibility scrim to keep typography razor sharp */}
          <div
            className="absolute inset-y-0 left-0 w-[56%] max-w-[780px]"
            style={{
              background:
                'linear-gradient(90deg, rgba(6, 10, 22, 0.82) 0%, rgba(6, 10, 22, 0.48) 65%, transparent 100%)',
            }}
          />
        </>
      ) : (
        <>
          <div
            className="absolute left-[44%] top-[14%] h-[420px] w-[460px] rounded-full opacity-45 blur-[115px]"
            style={{
              background:
                'radial-gradient(circle, rgba(236, 195, 118, 0.52) 0%, rgba(212, 175, 112, 0.2) 55%, transparent 78%)',
            }}
          />
          <div
            className="absolute right-[8%] bottom-[12%] h-[340px] w-[420px] rounded-full opacity-35 blur-[110px]"
            style={{
              background:
                'radial-gradient(circle, rgba(164, 134, 92, 0.3) 0%, rgba(122, 148, 196, 0.16) 55%, transparent 78%)',
            }}
          />
        </>
      )}

      {/* 4. Decorative Earth Horizon Arc in Lower-Right Quadrant */}
      <div className="pointer-events-none absolute -bottom-[48%] -right-[38%] h-[64vw] max-h-[720px] min-h-[340px] w-[96vw] max-w-[1140px] min-w-[520px] opacity-60 sm:-bottom-[50%] sm:-right-[28%] lg:-bottom-[56%] lg:-right-[20%] lg:opacity-100">
        {/* Atmospheric outer limb bloom */}
        <div
          className="absolute inset-[-10px] rounded-full blur-[22px] transition-opacity duration-700"
          style={{
            background: isDark
              ? 'radial-gradient(circle at 46% 36%, rgba(120, 186, 255, 0.52) 0%, rgba(76, 140, 240, 0.24) 24%, transparent 56%)'
              : 'radial-gradient(circle at 46% 36%, rgba(186, 145, 82, 0.24) 0%, rgba(92, 128, 186, 0.14) 28%, transparent 56%)',
          }}
        />

        {/* Curved Planetary Body */}
        <div
          className="relative h-full w-full overflow-hidden rounded-full"
          style={{
            background: isDark
              ? 'radial-gradient(circle at 38% 22%, #294c84 0%, #101e3c 28%, #070d1d 64%, #040712 100%)'
              : 'radial-gradient(circle at 38% 22%, rgba(212, 194, 162, 0.55) 0%, rgba(232, 220, 198, 0.34) 32%, rgba(244, 237, 224, 0.08) 70%)',
            boxShadow: isDark
              ? 'inset 0 3px 26px rgba(145, 206, 255, 0.72), 0 -4px 44px rgba(84, 154, 255, 0.34)'
              : 'inset 0 2px 18px rgba(182, 134, 62, 0.34), 0 -2px 28px rgba(182, 134, 62, 0.14)',
          }}
        >
          {!earthFailed && (
            <img
              src={resolveAssetUrl('/assets/planet-earth.jpg')}
              alt=""
              loading="lazy"
              decoding="async"
              onError={() => setEarthFailed(true)}
              className={`h-full w-full scale-[1.18] object-cover transition-opacity duration-700 ${
                isDark
                  ? 'opacity-[0.42] brightness-[0.62] contrast-[1.25] saturate-[1.15]'
                  : 'opacity-[0.14] sepia-[0.35] brightness-[1.1]'
              }`}
              style={{ objectPosition: '50% 24%' }}
            />
          )}

          {/* Warm golden city-light glow clusters on Earth's night side (Dark theme) */}
          {isDark && (
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 20% 10% at 54% 19%, rgba(248, 202, 108, 0.55) 0%, rgba(245, 168, 68, 0.16) 45%, transparent 78%), radial-gradient(ellipse 14% 7% at 44% 25%, rgba(248, 206, 116, 0.38) 0%, transparent 72%), radial-gradient(ellipse 16% 8% at 64% 24%, rgba(245, 186, 86, 0.32) 0%, transparent 74%)',
              }}
            />
          )}

          {/* Atmospheric limb crescent highlight */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: isDark
                ? 'radial-gradient(circle at 46% 32%, transparent 44%, rgba(5, 9, 20, 0.85) 86%)'
                : 'radial-gradient(circle at 46% 32%, transparent 40%, rgba(247, 243, 233, 0.72) 84%)',
            }}
          />
        </div>
      </div>

      {/* 5. Delicate Starfield Accents */}
      <div className={isDark ? 'opacity-90' : 'opacity-35'}>
        {ABOUT_STARS.map((star) => (
          <span
            key={star.id}
            className="absolute rounded-full"
            style={{
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
              backgroundColor: isDark
                ? star.warm
                  ? '#F8CE74'
                  : '#E8ECF8'
                : star.warm
                  ? '#9A6518'
                  : '#4A5B7A',
            }}
          />
        ))}
      </div>
    </div>
  );
};
