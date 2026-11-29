import React, { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { resolveAssetUrl } from '../../utils/assetUrl';

/**
 * Dedicated NASA Real Space Atmosphere for the Karya (/works — Cosmic Digital Exhibition) page.
 * Primary Photography: Whirlpool Galaxy (M51) — NASA Hubble Space Telescope
 * NASA ID: PIA04230 (NASA and The Hubble Heritage Team STScI/AURA)
 */
export const WorksAtmosphere: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      aria-hidden="true"
      data-testid="works-atmosphere"
      data-nasa-id="PIA04230"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* 1. Deep Cosmic Navy / Warm Observatory Base */}
      <div
        className="theme-transition absolute inset-0"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 84% 78% at 60% 44%, #121b3d 0%, #070c1d 58%, #040813 100%)'
            : 'radial-gradient(ellipse 86% 80% at 60% 42%, #f8f3e7 0%, #f3ebda 58%, #e9dec8 100%)',
        }}
      />

      {/* 2. Authentic NASA Whirlpool Galaxy (PIA04230) — Full-Bleed Cover Framing (Zero Distortion) */}
      {!imgFailed && (
        <img
          src={resolveAssetUrl('/assets/bg-works-whirlpool.jpg')}
          alt=""
          loading="eager"
          decoding="async"
          onError={() => setImgFailed(true)}
          data-testid="works-nasa-bg"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            isDark
              ? 'opacity-[0.68] brightness-[0.86] contrast-[1.14] saturate-[1.12]'
              : 'opacity-[0.34] brightness-[1.06] contrast-[1.08] saturate-[0.84]'
          }`}
          style={{ objectPosition: '54% 48%' }}
        />
      )}

      {/* 3. Exhibition Atmospheric Scrims & Violet/Blue Lighting (Spiral Arms Clearly Visible, Cards Crisp) */}
      {isDark ? (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(98deg, rgba(4, 8, 19, 0.82) 0%, rgba(6, 11, 27, 0.5) 40%, rgba(8, 13, 32, 0.44) 74%, rgba(4, 8, 19, 0.72) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 46% 50% at 48% 24%, rgba(139, 92, 246, 0.22) 0%, transparent 72%), radial-gradient(ellipse 44% 48% at 84% 72%, rgba(59, 130, 246, 0.18) 0%, transparent 72%), radial-gradient(ellipse 92% 90% at 50% 50%, transparent 48%, rgba(4, 8, 19, 0.72) 100%)',
            }}
          />
        </>
      ) : (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(98deg, rgba(249, 245, 236, 0.88) 0%, rgba(247, 241, 229, 0.68) 46%, rgba(244, 237, 222, 0.64) 80%, rgba(247, 242, 231, 0.82) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 46% 44% at 48% 24%, rgba(124, 96, 206, 0.08) 0%, transparent 72%), radial-gradient(ellipse 42% 44% at 82% 72%, rgba(44, 92, 196, 0.07) 0%, transparent 72%)',
            }}
          />
        </>
      )}
    </div>
  );
};
