import React, { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { resolveAssetUrl } from '../../utils/assetUrl';

interface AmbientStar {
  id: number;
  left: string;
  top: string;
  size: number;
  opacity: number;
  tint: 'gold' | 'blue' | 'violet';
}

const SKILLS_COSMOS_STARS: AmbientStar[] = [
  { id: 1, left: '7%', top: '13%', size: 1.5, opacity: 0.65, tint: 'gold' },
  { id: 2, left: '18%', top: '8%', size: 1.2, opacity: 0.5, tint: 'blue' },
  { id: 3, left: '31%', top: '12%', size: 1.8, opacity: 0.72, tint: 'gold' },
  { id: 4, left: '46%', top: '7%', size: 1.3, opacity: 0.52, tint: 'violet' },
  { id: 5, left: '66%', top: '10%', size: 1.5, opacity: 0.6, tint: 'blue' },
  { id: 6, left: '84%', top: '8%', size: 1.9, opacity: 0.75, tint: 'gold' },
  { id: 7, left: '93%', top: '20%', size: 1.4, opacity: 0.56, tint: 'violet' },
  { id: 8, left: '6%', top: '58%', size: 1.4, opacity: 0.52, tint: 'blue' },
  { id: 9, left: '24%', top: '84%', size: 1.6, opacity: 0.58, tint: 'gold' },
  { id: 10, left: '89%', top: '74%', size: 1.5, opacity: 0.58, tint: 'blue' },
];

/**
 * Dedicated NASA Real Space Atmosphere for the Skills (/skills — Technical Exploration) page.
 * Primary Photography: Cassini Jupiter Portrait (Full-Disk Planet)
 * NASA ID: PIA04866 (NASA/JPL/Space Science Institute)
 * Source: https://science.nasa.gov/resource/cassini-jupiter-portrait/
 *
 * Renders Jupiter as a complete, undistorted full-disk planet floating naturally in deep space
 * behind the Technical Constellation (`object-contain`, preserved 4:5 natural aspect ratio)
 * with feathered alpha masking and zero rectangular bounding box seams in both Dark & Light Mode.
 */
export const SkillsAtmosphere: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [imgFailed, setImgFailed] = useState(false);

  // Soft elliptical mask aligned precisely to Jupiter's planetary silhouette inside the 4:5 portrait
  // so outer black corners dissolve smoothly to 0% alpha well before the container edge on every theme.
  const jupiterMaskStyle: React.CSSProperties = {
    maskImage:
      'radial-gradient(ellipse 46% 47% at 53% 50%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.96) 66%, rgba(0,0,0,0.4) 84%, rgba(0,0,0,0) 98%)',
    WebkitMaskImage:
      'radial-gradient(ellipse 46% 47% at 53% 50%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.96) 66%, rgba(0,0,0,0.4) 84%, rgba(0,0,0,0) 98%)',
  };

  return (
    <div
      aria-hidden="true"
      data-testid="skills-atmosphere"
      data-nasa-id="PIA04866"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* 1. Deep Cosmic Navy / Warm Observatory Parchment Base */}
      <div
        className="theme-transition absolute inset-0"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 84% 78% at 54% 48%, #121d3b 0%, #080d20 56%, #040814 100%)'
            : 'radial-gradient(ellipse 86% 78% at 54% 46%, #f8f3e7 0%, #f3ead8 58%, #e9dec8 100%)',
        }}
      />

      {/* 2. Subtle Deep-Space Starfield Behind Jupiter */}
      <div className="absolute inset-0">
        {SKILLS_COSMOS_STARS.map((star) => (
          <span
            key={star.id}
            className="absolute rounded-full"
            style={{
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: isDark ? star.opacity : star.opacity * 0.3,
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

      {/* 3. Authentic Full-Disk Cassini Jupiter Portrait (PIA04866) Floating Naturally in Space */}
      {/* Uses flexbox positioning (no CSS transform isolation) so mix-blend-screen blends directly with deep navy cosmos */}
      {!imgFailed && (
        <div
          className={`absolute inset-0 flex items-center justify-center px-4 lg:justify-start lg:pl-[25%] xl:pl-[27%] ${
            isDark ? 'mix-blend-screen' : ''
          }`}
        >
          <div
            data-testid="skills-jupiter-planet-frame"
            className="relative flex aspect-[4/5] w-[min(78vw,340px)] items-center justify-center sm:w-[min(64vw,460px)] lg:h-[min(86vh,760px)] lg:w-auto"
          >
            {/* Soft Planetary Limb Atmosphere Halo */}
            <div
              className="absolute inset-[-8%] rounded-full blur-[68px]"
              style={{
                background: isDark
                  ? 'radial-gradient(circle at 38% 50%, rgba(245, 193, 92, 0.28) 0%, rgba(120, 152, 255, 0.14) 48%, transparent 74%)'
                  : 'radial-gradient(circle at 40% 50%, rgba(212, 166, 94, 0.24) 0%, rgba(140, 128, 108, 0.08) 48%, transparent 74%)',
              }}
            />

            <img
              src={resolveAssetUrl('/assets/bg-skills-jupiter.jpg')}
              alt=""
              loading="eager"
              decoding="async"
              onError={() => setImgFailed(true)}
              data-testid="skills-nasa-bg"
              className={`relative h-full w-full object-contain transition-opacity duration-700 ${
                isDark
                  ? 'opacity-[0.82] brightness-[0.94] contrast-[1.08]'
                  : 'opacity-[0.34] brightness-[1.06] contrast-[1.04] sepia-[0.14]'
              }`}
              style={jupiterMaskStyle}
            />
          </div>
        </div>
      )}

      {/* 4. Deep Navy / Warm Observatory Readability Scrim (Zero Interference With Text & Skill Nodes) */}
      {isDark ? (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(96deg, rgba(4, 8, 20, 0.84) 0%, rgba(6, 11, 26, 0.48) 32%, rgba(8, 13, 30, 0.24) 64%, rgba(4, 8, 20, 0.54) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(4, 8, 20, 0.42) 0%, transparent 22%, rgba(4, 8, 20, 0.24) 76%, rgba(4, 8, 20, 0.74) 100%)',
            }}
          />
        </>
      ) : (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(96deg, rgba(248, 243, 233, 0.86) 0%, rgba(247, 242, 232, 0.56) 36%, rgba(245, 238, 224, 0.34) 68%, rgba(247, 242, 231, 0.72) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(248, 243, 233, 0.38) 0%, transparent 24%, rgba(245, 238, 223, 0.66) 100%)',
            }}
          />
        </>
      )}
    </div>
  );
};
