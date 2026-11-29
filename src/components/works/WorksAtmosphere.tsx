import React, { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { resolveAssetUrl } from '../../utils/assetUrl';

interface WorksStar {
  id: number;
  left: string;
  top: string;
  size: number;
  opacity: number;
  tint: 'gold' | 'violet' | 'blue';
  sparkle?: boolean;
}

const WORKS_BG_STARS: WorksStar[] = [
  { id: 1, left: '6%', top: '14%', size: 1.5, opacity: 0.65, tint: 'gold' },
  { id: 2, left: '19%', top: '9%', size: 1.4, opacity: 0.54, tint: 'violet' },
  { id: 3, left: '34%', top: '13%', size: 2.0, opacity: 0.78, tint: 'gold', sparkle: true },
  { id: 4, left: '51%', top: '7%', size: 1.8, opacity: 0.72, tint: 'violet', sparkle: true },
  { id: 5, left: '64%', top: '11%', size: 1.5, opacity: 0.62, tint: 'blue' },
  { id: 6, left: '82%', top: '10%', size: 2.0, opacity: 0.76, tint: 'gold', sparkle: true },
  { id: 7, left: '93%', top: '24%', size: 1.4, opacity: 0.56, tint: 'blue' },
  { id: 8, left: '8%', top: '64%', size: 1.6, opacity: 0.6, tint: 'violet' },
  { id: 9, left: '25%', top: '78%', size: 1.8, opacity: 0.68, tint: 'violet' },
  { id: 10, left: '72%', top: '68%', size: 1.5, opacity: 0.55, tint: 'blue' },
  { id: 11, left: '89%', top: '54%', size: 1.6, opacity: 0.6, tint: 'gold' },
];

/**
 * Dedicated full-bleed Cosmic Project Exhibition atmosphere exclusively for the Karya (/works) page.
 * Combines deep navy space, sweeping violet & cosmic-blue nebula blooms, subtle stars, and a
 * luminous curved Earth horizon arc at the lower edge—deliberately crafted for both Dark & Light Mode.
 */
export const WorksAtmosphere: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [nebulaFailed, setNebulaFailed] = useState(false);
  const [earthFailed, setEarthFailed] = useState(false);

  return (
    <div
      aria-hidden="true"
      data-testid="works-atmosphere"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* 1. Deep Cosmic Navy / Warm Astronomical Observatory Base */}
      <div
        className="theme-transition absolute inset-0"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 88% 82% at 62% 38%, rgba(22, 28, 68, 0.78) 0%, rgba(9, 13, 30, 0.96) 56%, #040813 100%)'
            : 'radial-gradient(ellipse 88% 82% at 60% 34%, rgba(247, 235, 206, 0.66) 0%, rgba(248, 244, 234, 0.96) 54%, #ebe0ca 100%)',
        }}
      />

      {/* 2. Soft Cosmic Nebula Veil (NASA JWST Carina Nebula — fade-masked cleanly on all aspect ratios) */}
      {!nebulaFailed && (
        <div
          className="absolute inset-0 overflow-hidden"
          style={{
            maskImage:
              'radial-gradient(ellipse 74% 64% at 54% 40%, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.44) 48%, transparent 78%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 74% 64% at 54% 40%, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.44) 48%, transparent 78%)',
          }}
        >
          <img
            src={resolveAssetUrl('/assets/nebula.jpg')}
            alt=""
            loading="eager"
            decoding="async"
            onError={() => setNebulaFailed(true)}
            className={`h-full w-full scale-105 object-cover transition-opacity duration-700 ${
              isDark
                ? 'opacity-[0.3] brightness-[0.88] contrast-[1.16] saturate-[1.18] mix-blend-screen'
                : 'opacity-[0.06] sepia-[0.38] contrast-[0.95] mix-blend-multiply'
            }`}
            style={{
              objectPosition: '56% 36%',
            }}
          />
        </div>
      )}

      {/* 3. Violet & Cosmic-Blue Nebula Blooms + Seamless Readability Scrim */}
      {isDark ? (
        <>
          {/* Upper-center purple nebula plume echoing the exhibition master reference */}
          <div
            className="absolute left-[38%] top-[-6%] h-[360px] w-[480px] rounded-full opacity-30 blur-[125px]"
            style={{
              background:
                'radial-gradient(circle, rgba(164, 92, 255, 0.64) 0%, rgba(110, 62, 224, 0.32) 48%, transparent 76%)',
            }}
          />
          {/* Lower-left deep violet cosmic mist */}
          <div
            className="absolute -left-[6%] bottom-[6%] h-[320px] w-[420px] rounded-full opacity-28 blur-[120px]"
            style={{
              background:
                'radial-gradient(circle, rgba(146, 78, 246, 0.56) 0%, rgba(62, 82, 198, 0.24) 55%, transparent 78%)',
            }}
          />
          {/* Upper-right cosmic blue atmospheric aura */}
          <div
            className="absolute right-[6%] top-[20%] h-[340px] w-[420px] rounded-full opacity-26 blur-[125px]"
            style={{
              background:
                'radial-gradient(circle, rgba(78, 146, 255, 0.5) 0%, rgba(118, 96, 232, 0.22) 56%, transparent 78%)',
            }}
          />
          {/* Seamless full-viewport editorial scrim behind left typography (zero edge seam) */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 48% 58% at 14% 38%, rgba(4, 8, 19, 0.72) 0%, rgba(4, 8, 19, 0.26) 52%, transparent 78%)',
            }}
          />
        </>
      ) : (
        <>
          <div
            className="absolute left-[12%] top-[14%] h-[340px] w-[420px] rounded-full opacity-42 blur-[120px]"
            style={{
              background:
                'radial-gradient(circle, rgba(235, 194, 118, 0.48) 0%, transparent 76%)',
            }}
          />
          <div
            className="absolute left-[44%] top-[6%] h-[320px] w-[420px] rounded-full opacity-24 blur-[120px]"
            style={{
              background:
                'radial-gradient(circle, rgba(150, 124, 214, 0.28) 0%, rgba(92, 134, 212, 0.16) 56%, transparent 78%)',
            }}
          />
        </>
      )}

      {/* 4. Ambient Starfield */}
      <div className="absolute inset-0">
        {WORKS_BG_STARS.map((star) => {
          const color =
            star.tint === 'gold'
              ? isDark
                ? '#f8ce74'
                : '#9a6518'
              : star.tint === 'violet'
                ? isDark
                  ? '#cbb8ff'
                  : '#5c42c4'
                : isDark
                  ? '#a5c8ff'
                  : '#2752bd';

          return (
            <span
              key={star.id}
              className="absolute rounded-full"
              style={{
                left: star.left,
                top: star.top,
                width: `${star.size}px`,
                height: `${star.size}px`,
                opacity: isDark ? star.opacity : star.opacity * 0.34,
                backgroundColor: color,
                boxShadow: star.sparkle && isDark ? `0 0 10px ${color}` : undefined,
              }}
            />
          );
        })}
      </div>

      {/* 5. Sweeping Curved Earth Horizon Arc Along Bottom-Right Edge */}
      <div className="absolute -bottom-[62%] -right-[24%] h-[62vw] max-h-[680px] min-h-[290px] w-[108vw] max-w-[1260px] min-w-[460px] opacity-60 sm:-bottom-[64%] sm:-right-[16%] lg:-bottom-[68%] lg:-right-[8%] lg:opacity-90">
        {/* Atmospheric limb glow */}
        <div
          className="absolute inset-[-14px] rounded-full blur-[26px]"
          style={{
            background: isDark
              ? 'radial-gradient(circle at 50% 18%, rgba(120, 192, 255, 0.55) 0%, rgba(248, 206, 116, 0.24) 24%, rgba(124, 96, 232, 0.16) 44%, transparent 66%)'
              : 'radial-gradient(circle at 50% 18%, rgba(186, 145, 82, 0.24) 0%, rgba(84, 126, 192, 0.14) 32%, transparent 62%)',
          }}
        />
        <div
          className="relative h-full w-full overflow-hidden rounded-full"
          style={{
            background: isDark
              ? 'radial-gradient(circle at 52% 16%, #315fa6 0%, #112142 30%, #070e20 64%, #030610 100%)'
              : 'radial-gradient(circle at 52% 16%, rgba(196, 184, 162, 0.44) 0%, rgba(224, 214, 194, 0.26) 36%, rgba(246, 240, 228, 0.06) 72%)',
            boxShadow: isDark
              ? 'inset 0 3px 26px rgba(156, 216, 255, 0.78), 0 -4px 44px rgba(84, 158, 255, 0.34)'
              : 'inset 0 2px 14px rgba(182, 134, 62, 0.26), 0 -2px 24px rgba(182, 134, 62, 0.12)',
          }}
        >
          {!earthFailed && (
            <img
              src={resolveAssetUrl('/assets/planet-earth.jpg')}
              alt=""
              loading="lazy"
              decoding="async"
              onError={() => setEarthFailed(true)}
              className={`h-full w-full scale-110 object-cover ${
                isDark
                  ? 'opacity-42 contrast-115 mix-blend-screen'
                  : 'opacity-10 sepia-[0.3] mix-blend-multiply'
              }`}
              style={{ objectPosition: '50% 24%' }}
            />
          )}
          {/* Warm horizon sunrise shimmer in Dark Mode */}
          {isDark && (
            <div
              className="pointer-events-none absolute inset-x-[26%] top-[-12px] h-20 rounded-full blur-[22px]"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 45%, rgba(252, 216, 134, 0.48) 0%, rgba(245, 193, 92, 0.14) 55%, transparent 80%)',
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};
