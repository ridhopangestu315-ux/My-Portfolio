import React, { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { resolveAssetUrl } from '../../utils/assetUrl';

interface JourneyStar {
  id: number;
  left: string;
  top: string;
  size: number;
  opacity: number;
  tint: 'gold' | 'blue' | 'violet';
}

const JOURNEY_BG_STARS: JourneyStar[] = [
  { id: 1, left: '7%', top: '12%', size: 1.5, opacity: 0.64, tint: 'gold' },
  { id: 2, left: '21%', top: '8%', size: 1.2, opacity: 0.5, tint: 'blue' },
  { id: 3, left: '38%', top: '11%', size: 1.9, opacity: 0.72, tint: 'gold' },
  { id: 4, left: '54%', top: '7%', size: 1.4, opacity: 0.56, tint: 'violet' },
  { id: 5, left: '69%', top: '13%', size: 1.6, opacity: 0.62, tint: 'blue' },
  { id: 6, left: '84%', top: '9%', size: 2.0, opacity: 0.78, tint: 'gold' },
  { id: 7, left: '94%', top: '22%', size: 1.3, opacity: 0.54, tint: 'violet' },
  { id: 8, left: '6%', top: '56%', size: 1.4, opacity: 0.52, tint: 'blue' },
  { id: 9, left: '26%', top: '84%', size: 1.5, opacity: 0.55, tint: 'gold' },
  { id: 10, left: '88%', top: '62%', size: 1.6, opacity: 0.6, tint: 'violet' },
];

/**
 * Dedicated full-bleed Cosmic Journey atmosphere exclusively for the Journey (/journey) page.
 * Layers NASA Carina Nebula, deep-space starfield, and a soft curved Earth horizon arc in the
 * lower-right corner, tailored deliberately for both Dark Mode and Light Mode.
 */
export const JourneyAtmosphere: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [nebulaFailed, setNebulaFailed] = useState(false);
  const [earthFailed, setEarthFailed] = useState(false);

  return (
    <div
      aria-hidden="true"
      data-testid="journey-atmosphere"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* 1. Deep Cosmic Navy / Warm Astronomical Parchment Base */}
      <div
        className="theme-transition absolute inset-0"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 84% 78% at 58% 36%, rgba(20, 32, 68, 0.72) 0%, rgba(9, 14, 32, 0.96) 56%, #050914 100%)'
            : 'radial-gradient(ellipse 86% 78% at 58% 34%, rgba(246, 232, 200, 0.58) 0%, rgba(247, 243, 233, 0.96) 54%, #e9dec8 100%)',
        }}
      />

      {/* 2. Sweeping Diagonal Nebula Band (NASA JWST Carina Nebula) */}
      {!nebulaFailed && (
        <div
          className="absolute inset-0 overflow-hidden"
          style={{
            maskImage:
              'radial-gradient(ellipse 78% 66% at 54% 40%, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.46) 52%, transparent 84%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 78% 66% at 54% 40%, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.46) 52%, transparent 84%)',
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
                ? 'opacity-[0.3] brightness-[0.88] contrast-[1.15] saturate-[1.15] mix-blend-screen'
                : 'opacity-[0.07] sepia-[0.38] contrast-[0.95] mix-blend-multiply'
            }`}
            style={{
              transform: 'rotate(-18deg) scale(1.18)',
              objectPosition: '54% 42%',
            }}
          />
        </div>
      )}

      {/* 3. Thematic Gold / Blue / Violet Nebula Blooms + Seamless Scrim */}
      {isDark ? (
        <>
          <div
            className="absolute left-[12%] top-[24%] h-[300px] w-[380px] rounded-full opacity-22 blur-[115px]"
            style={{
              background:
                'radial-gradient(circle, rgba(245, 193, 92, 0.44) 0%, transparent 74%)',
            }}
          />
          <div
            className="absolute left-[46%] top-[18%] h-[340px] w-[420px] rounded-full opacity-24 blur-[120px]"
            style={{
              background:
                'radial-gradient(circle, rgba(120, 152, 255, 0.44) 0%, rgba(167, 148, 255, 0.3) 54%, transparent 78%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 46% 52% at 15% 24%, rgba(5, 9, 20, 0.68) 0%, rgba(5, 9, 20, 0.24) 48%, transparent 74%)',
            }}
          />
        </>
      ) : (
        <>
          <div
            className="absolute left-[14%] top-[18%] h-[320px] w-[380px] rounded-full opacity-38 blur-[115px]"
            style={{
              background:
                'radial-gradient(circle, rgba(235, 194, 118, 0.45) 0%, transparent 76%)',
            }}
          />
          <div
            className="absolute right-[14%] top-[26%] h-[340px] w-[420px] rounded-full opacity-30 blur-[115px]"
            style={{
              background:
                'radial-gradient(circle, rgba(164, 144, 198, 0.24) 0%, rgba(102, 134, 196, 0.14) 56%, transparent 78%)',
            }}
          />
        </>
      )}

      {/* 4. Subtle Ambient Starfield */}
      <div className="absolute inset-0">
        {JOURNEY_BG_STARS.map((star) => (
          <span
            key={star.id}
            className="absolute rounded-full"
            style={{
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: isDark ? star.opacity : star.opacity * 0.34,
              backgroundColor:
                star.tint === 'gold'
                  ? isDark
                    ? '#f8ce74'
                    : '#9a6518'
                  : star.tint === 'violet'
                    ? isDark
                      ? '#c4b5ff'
                      : '#5a42c4'
                    : isDark
                      ? '#a9c4ff'
                      : '#2c4ec4',
            }}
          />
        ))}
      </div>

      {/* 5. Soft Curved Earth Atmospheric Horizon Arc in Lower-Right */}
      <div className="absolute -bottom-[56%] -right-[30%] h-[58vw] max-h-[640px] min-h-[280px] w-[92vw] max-w-[1000px] min-w-[440px] opacity-55 sm:-bottom-[58%] sm:-right-[22%] lg:-bottom-[62%] lg:-right-[16%] lg:opacity-85">
        <div
          className="absolute inset-[-12px] rounded-full blur-[24px]"
          style={{
            background: isDark
              ? 'radial-gradient(circle at 46% 24%, rgba(124, 188, 255, 0.46) 0%, rgba(132, 114, 240, 0.18) 30%, transparent 58%)'
              : 'radial-gradient(circle at 46% 24%, rgba(186, 145, 82, 0.2) 0%, rgba(92, 128, 186, 0.12) 30%, transparent 58%)',
          }}
        />
        <div
          className="relative h-full w-full overflow-hidden rounded-full"
          style={{
            background: isDark
              ? 'radial-gradient(circle at 46% 20%, #2b508c 0%, #101e3c 32%, #070d1e 66%, #040712 100%)'
              : 'radial-gradient(circle at 46% 20%, rgba(196, 186, 166, 0.48) 0%, rgba(224, 214, 196, 0.28) 36%, rgba(244, 237, 224, 0.06) 72%)',
            boxShadow: isDark
              ? 'inset 0 3px 24px rgba(145, 206, 255, 0.68), 0 -4px 40px rgba(84, 154, 255, 0.28)'
              : 'inset 0 2px 14px rgba(182, 134, 62, 0.26), 0 -2px 22px rgba(182, 134, 62, 0.1)',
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
                  ? 'opacity-36 contrast-110 mix-blend-screen'
                  : 'opacity-10 sepia-[0.3] mix-blend-multiply'
              }`}
              style={{ objectPosition: '50% 22%' }}
            />
          )}
        </div>
      </div>
    </div>
  );
};
