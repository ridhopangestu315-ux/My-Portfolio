import React, { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { resolveAssetUrl } from '../../utils/assetUrl';

/**
 * Dedicated NASA Real Space Atmosphere for the Journey (/journey — Cosmic Journey) page.
 * Primary Photography: Full-Circle Panorama Beside Namib Dune on Mars (Curiosity Mars Rover)
 * NASA ID: PIA20284 (NASA/JPL-Caltech/MSSS)
 */
export const JourneyAtmosphere: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      aria-hidden="true"
      data-testid="journey-atmosphere"
      data-nasa-id="PIA20284"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* 1. Deep Martian Twilight Navy / Warm Desert Observatory Base */}
      <div
        className="theme-transition absolute inset-0"
        style={{
          background: isDark
            ? 'linear-gradient(180deg, #060a18 0%, #0e152c 46%, #080d1d 100%)'
            : 'linear-gradient(180deg, #f7f2e6 0%, #f1e6d2 52%, #e8dac2 100%)',
        }}
      />

      {/* 2. Authentic NASA Mars Namib Dune Panorama (PIA20284) — Landscape Horizon Framing */}
      {!imgFailed && (
        <img
          src={resolveAssetUrl('/assets/bg-journey-mars.jpg')}
          alt=""
          loading="eager"
          decoding="async"
          onError={() => setImgFailed(true)}
          data-testid="journey-nasa-bg"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            isDark
              ? 'opacity-[0.46] brightness-[0.64] contrast-[1.12] saturate-[0.92]'
              : 'opacity-[0.26] brightness-[1.04] contrast-[1.04] saturate-[0.8]'
          }`}
          style={{ objectPosition: '42% 24%' }}
        />
      )}

      {/* 3. Landscape Depth Gradient & Vignette (Keeping Orbital Map & 6 Milestones Ultra-Readable) */}
      {isDark ? (
        <>
          {/* Twilight cosmic navy sky gradient fading smoothly across the Martian dune landscape */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(5, 9, 22, 0.88) 0%, rgba(8, 13, 30, 0.62) 34%, rgba(9, 14, 30, 0.58) 64%, rgba(5, 9, 20, 0.88) 100%)',
            }}
          />
          {/* Subtle golden horizon glow & radial edge vignette */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 64% 40% at 50% 34%, rgba(245, 193, 92, 0.1) 0%, rgba(120, 152, 255, 0.08) 52%, transparent 78%), radial-gradient(ellipse 92% 92% at 50% 50%, transparent 46%, rgba(5, 9, 20, 0.72) 100%)',
            }}
          />
        </>
      ) : (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(248, 243, 233, 0.9) 0%, rgba(245, 238, 224, 0.72) 38%, rgba(244, 235, 218, 0.72) 68%, rgba(247, 242, 231, 0.9) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 88% 88% at 50% 50%, transparent 52%, rgba(235, 224, 204, 0.52) 100%)',
            }}
          />
        </>
      )}
    </div>
  );
};
