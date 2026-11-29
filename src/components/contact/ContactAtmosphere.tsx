import React, { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { resolveAssetUrl } from '../../utils/assetUrl';

/**
 * Dedicated NASA Real Space Atmosphere for the Contact (/contact — Cosmic Communication Station) page.
 * Primary Photography: Goldstone 70-m Antenna under a full Moon (Mojave Desert, California)
 * NASA ID: PIA17792 (NASA/JPL-Caltech)
 *
 * Uses natural aspect-ratio `object-cover` framing so neither the 70-m Deep Space Network
 * antenna nor the Moon is ever stretched or distorted.
 */
export const ContactAtmosphere: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      aria-hidden="true"
      data-testid="contact-atmosphere"
      data-nasa-id="PIA17792"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* 1. Deep Night Space Navy / Warm Observatory Parchment Base */}
      <div
        className="theme-transition absolute inset-0"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 84% 78% at 54% 46%, #0c142d 0%, #050a18 58%, #030610 100%)'
            : 'radial-gradient(ellipse 86% 78% at 54% 44%, #f7f2e6 0%, #f3ead8 58%, #e8dcc6 100%)',
        }}
      />

      {/* 2. Authentic NASA Goldstone 70-m Antenna (PIA17792) — Undistorted Cover Framing */}
      {!imgFailed && (
        <img
          src={resolveAssetUrl('/assets/bg-contact-goldstone.jpg')}
          alt=""
          loading="eager"
          decoding="async"
          onError={() => setImgFailed(true)}
          data-testid="contact-nasa-bg"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            isDark
              ? 'opacity-[0.86] brightness-[0.94] contrast-[1.08]'
              : 'opacity-[0.42] brightness-[1.06] contrast-[1.08] saturate-[0.88]'
          }`}
          style={{ objectPosition: '54% 56%' }}
        />
      )}

      {/* 3. Focused Scrim Preserving Visible 70-m Antenna & Full Moon While Keeping Contact Form Primary */}
      {isDark ? (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(96deg, rgba(4, 7, 18, 0.64) 0%, rgba(5, 9, 22, 0.22) 38%, rgba(6, 10, 26, 0.56) 72%, rgba(4, 7, 18, 0.78) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(5, 9, 22, 0.52) 0%, transparent 24%, rgba(4, 7, 18, 0.26) 76%, rgba(4, 7, 18, 0.72) 100%)',
            }}
          />
        </>
      ) : (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(96deg, rgba(248, 243, 233, 0.82) 0%, rgba(246, 239, 226, 0.56) 40%, rgba(247, 242, 232, 0.82) 74%, rgba(248, 244, 235, 0.9) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(248, 243, 233, 0.42) 0%, transparent 28%, rgba(245, 238, 223, 0.72) 100%)',
            }}
          />
        </>
      )}
    </div>
  );
};
