import React, { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { resolveAssetUrl } from '../../utils/assetUrl';

interface AmbientStar {
  id: number;
  left: string;
  top: string;
  size: number;
  opacity: number;
  tint: 'warm' | 'blue' | 'violet';
}

const SKILLS_BG_STARS: AmbientStar[] = [
  { id: 1, left: '8%', top: '14%', size: 1.5, opacity: 0.62, tint: 'warm' },
  { id: 2, left: '19%', top: '8%', size: 1.2, opacity: 0.48, tint: 'blue' },
  { id: 3, left: '34%', top: '12%', size: 1.8, opacity: 0.72, tint: 'warm' },
  { id: 4, left: '49%', top: '7%', size: 1.3, opacity: 0.54, tint: 'violet' },
  { id: 5, left: '64%', top: '11%', size: 1.6, opacity: 0.65, tint: 'blue' },
  { id: 6, left: '81%', top: '9%', size: 2.0, opacity: 0.76, tint: 'warm' },
  { id: 7, left: '93%', top: '18%', size: 1.4, opacity: 0.56, tint: 'violet' },
  { id: 8, left: '5%', top: '52%', size: 1.4, opacity: 0.5, tint: 'blue' },
  { id: 9, left: '29%', top: '78%', size: 1.6, opacity: 0.58, tint: 'warm' },
  { id: 10, left: '72%', top: '84%', size: 1.5, opacity: 0.56, tint: 'violet' },
  { id: 11, left: '92%', top: '68%', size: 1.7, opacity: 0.64, tint: 'blue' },
];

/**
 * Dedicated full-bleed cosmic observatory atmosphere exclusively for the Skills (/skills) page.
 * Layers NASA Carina Nebula depth, subtle celestial rings, and balanced Dark/Light illumination
 * without obscuring editorial typography or the 7-cluster Technical Constellation.
 */
export const SkillsAtmosphere: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [nebulaFailed, setNebulaFailed] = useState(false);

  return (
    <div
      aria-hidden="true"
      data-testid="skills-atmosphere"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* 1. Deep Navy / Warm Celestial Parchment Base */}
      <div
        className="theme-transition absolute inset-0"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 84% 78% at 64% 40%, rgba(20, 32, 68, 0.74) 0%, rgba(9, 14, 32, 0.96) 56%, #050914 100%)'
            : 'radial-gradient(ellipse 86% 78% at 64% 38%, rgba(246, 232, 200, 0.56) 0%, rgba(247, 243, 233, 0.96) 54%, #e9dec8 100%)',
        }}
      />

      {/* 2. Sweeping Blue-Violet Nebula Field (NASA JWST Carina Nebula) */}
      {!nebulaFailed && (
        <div
          className="absolute inset-0 overflow-hidden"
          style={{
            maskImage:
              'radial-gradient(ellipse 76% 68% at 62% 44%, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.48) 54%, transparent 86%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 76% 68% at 62% 44%, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.48) 54%, transparent 86%)',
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
                ? 'opacity-[0.28] brightness-[0.86] contrast-[1.16] saturate-[1.15] mix-blend-screen'
                : 'opacity-[0.07] sepia-[0.4] contrast-[0.95] mix-blend-multiply'
            }`}
            style={{
              transform: 'rotate(-12deg) scale(1.16)',
              objectPosition: '60% 44%',
            }}
          />
        </div>
      )}

      {/* 3. Balanced Gold / Blue / Violet Nebula Blooms & Seamless Left Legibility Scrim */}
      {isDark ? (
        <>
          <div
            className="absolute right-[10%] top-[14%] h-[360px] w-[460px] rounded-full opacity-26 blur-[120px]"
            style={{
              background:
                'radial-gradient(circle, rgba(120, 152, 255, 0.48) 0%, rgba(167, 148, 255, 0.28) 52%, transparent 78%)',
            }}
          />
          <div
            className="absolute left-[46%] bottom-[12%] h-[320px] w-[420px] rounded-full opacity-24 blur-[120px]"
            style={{
              background:
                'radial-gradient(circle, rgba(245, 193, 92, 0.38) 0%, rgba(167, 148, 255, 0.24) 54%, transparent 78%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 46% 58% at 14% 34%, rgba(5, 9, 20, 0.72) 0%, rgba(5, 9, 20, 0.28) 48%, transparent 76%)',
            }}
          />
        </>
      ) : (
        <>
          <div
            className="absolute right-[12%] top-[12%] h-[360px] w-[460px] rounded-full opacity-40 blur-[115px]"
            style={{
              background:
                'radial-gradient(circle, rgba(235, 194, 118, 0.46) 0%, rgba(164, 144, 198, 0.14) 58%, transparent 80%)',
            }}
          />
          <div
            className="absolute left-[18%] bottom-[16%] h-[320px] w-[380px] rounded-full opacity-32 blur-[110px]"
            style={{
              background:
                'radial-gradient(circle, rgba(196, 152, 82, 0.28) 0%, rgba(96, 126, 184, 0.12) 56%, transparent 78%)',
            }}
          />
        </>
      )}

      {/* 4. Subtle Celestial Starfield & Sweeping Fine Orbital Arc */}
      <div className="absolute inset-0">
        {SKILLS_BG_STARS.map((star) => (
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
                star.tint === 'warm'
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
    </div>
  );
};
