import React, { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { resolveAssetUrl } from '../../utils/assetUrl';

/**
 * Dedicated NASA Real Space Atmosphere for the About (/about — Tentang Saya) page.
 * Primary Photography: James Webb Space Telescope NIRCam "Cosmic Cliffs" in Carina Nebula
 * NASA ID: carina_nebula (NASA, ESA, CSA, STScI, Webb ERO Production Team)
 */
export const AboutAtmosphere: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      aria-hidden="true"
      data-testid="about-atmosphere"
      data-nasa-id="carina_nebula"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* 1. Base Canvas Fallback */}
      <div
        className="theme-transition absolute inset-0"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 80% 74% at 62% 38%, #122042 0%, #080e20 56%, #050914 100%)'
            : 'radial-gradient(ellipse 84% 76% at 62% 36%, #f8f2e4 0%, #f4ecdc 58%, #e9dec8 100%)',
        }}
      />

      {/* 2. Authentic NASA Carina Nebula — Cosmic Cliffs Photography (zero stretch, cover framing) */}
      {!imgFailed && (
        <img
          src={resolveAssetUrl('/assets/bg-about-carina.jpg')}
          alt=""
          loading="eager"
          decoding="async"
          onError={() => setImgFailed(true)}
          data-testid="about-nasa-bg"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            isDark
              ? 'opacity-[0.54] brightness-[0.82] contrast-[1.08] saturate-[1.06]'
              : 'opacity-[0.26] brightness-[1.04] contrast-[1.04] saturate-[0.84]'
          }`}
          style={{ objectPosition: '54% 44%' }}
        />
      )}

      {/* 3. Theme-Calibrated Readability Scrim, Atmospheric Tint & Vignette */}
      {isDark ? (
        <>
          {/* Deep navy directional editorial scrim (left typography sharp, Carina starfield & cliffs clear behind portrait) */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(96deg, rgba(5, 9, 20, 0.88) 0%, rgba(7, 12, 28, 0.64) 44%, rgba(8, 14, 32, 0.36) 72%, rgba(5, 9, 20, 0.62) 100%)',
            }}
          />
          {/* Subtle violet-blue & warm gold atmospheric depth + bottom readability fade */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 52% 48% at 62% 30%, rgba(124, 102, 238, 0.16) 0%, transparent 72%), linear-gradient(180deg, rgba(5, 9, 20, 0.42) 0%, transparent 26%, rgba(5, 9, 20, 0.32) 68%, rgba(5, 9, 20, 0.82) 100%)',
            }}
          />
        </>
      ) : (
        <>
          {/* Warm cream observatory veil preserving Carina Cliffs ridge & dark navy legibility */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(96deg, rgba(248, 243, 233, 0.92) 0%, rgba(247, 242, 232, 0.78) 46%, rgba(244, 236, 219, 0.64) 74%, rgba(246, 240, 228, 0.82) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(248, 243, 233, 0.45) 0%, transparent 32%, rgba(244, 236, 220, 0.72) 100%)',
            }}
          />
        </>
      )}
    </div>
  );
};
