import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { resolveAssetUrl } from '../utils/assetUrl';

interface CosmicBackdropProps {
  isHome: boolean;
}

interface StarSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  opacity: number;
  duration: string;
  delay: string;
  tint: 'warm' | 'cool' | 'white';
}

// Deterministic starfield (no random values in render) for deep-space atmospheric depth
const STARS: StarSpec[] = [
  { id: 1, left: '6%', top: '11%', size: 1.5, opacity: 0.75, duration: '5.2s', delay: '0.2s', tint: 'white' },
  { id: 2, left: '14%', top: '24%', size: 1, opacity: 0.5, duration: '6.8s', delay: '1.1s', tint: 'cool' },
  { id: 3, left: '21%', top: '8%', size: 2, opacity: 0.85, duration: '4.6s', delay: '0.7s', tint: 'warm' },
  { id: 4, left: '29%', top: '18%', size: 1, opacity: 0.45, duration: '7.4s', delay: '2.3s', tint: 'white' },
  { id: 5, left: '36%', top: '9%', size: 1.5, opacity: 0.65, duration: '5.9s', delay: '1.6s', tint: 'cool' },
  { id: 6, left: '44%', top: '15%', size: 1, opacity: 0.4, duration: '6.3s', delay: '0.4s', tint: 'white' },
  { id: 7, left: '53%', top: '7%', size: 1.5, opacity: 0.7, duration: '5.5s', delay: '2.8s', tint: 'warm' },
  { id: 8, left: '61%', top: '14%', size: 1, opacity: 0.5, duration: '7.1s', delay: '0.9s', tint: 'cool' },
  { id: 9, left: '68%', top: '9%', size: 2, opacity: 0.8, duration: '4.9s', delay: '1.9s', tint: 'white' },
  { id: 10, left: '76%', top: '19%', size: 1, opacity: 0.45, duration: '6.5s', delay: '0.3s', tint: 'cool' },
  { id: 11, left: '84%', top: '11%', size: 1.5, opacity: 0.72, duration: '5.4s', delay: '2.1s', tint: 'warm' },
  { id: 12, left: '92%', top: '16%', size: 1.5, opacity: 0.65, duration: '6.1s', delay: '1.4s', tint: 'white' },
  { id: 13, left: '9%', top: '38%', size: 1, opacity: 0.4, duration: '7.6s', delay: '0.8s', tint: 'cool' },
  { id: 14, left: '18%', top: '44%', size: 1.5, opacity: 0.55, duration: '5.8s', delay: '2.5s', tint: 'white' },
  { id: 15, left: '81%', top: '34%', size: 1.5, opacity: 0.6, duration: '6.2s', delay: '1.2s', tint: 'warm' },
  { id: 16, left: '91%', top: '41%', size: 1, opacity: 0.45, duration: '7.0s', delay: '0.6s', tint: 'cool' },
  { id: 17, left: '7%', top: '66%', size: 1.5, opacity: 0.5, duration: '5.7s', delay: '1.8s', tint: 'white' },
  { id: 18, left: '24%', top: '72%', size: 1, opacity: 0.42, duration: '6.9s', delay: '0.5s', tint: 'cool' },
  { id: 19, left: '73%', top: '68%', size: 1.5, opacity: 0.55, duration: '5.3s', delay: '2.2s', tint: 'warm' },
  { id: 20, left: '88%', top: '63%', size: 1.5, opacity: 0.6, duration: '6.4s', delay: '1.0s', tint: 'white' },
  { id: 21, left: '4%', top: '28%', size: 1, opacity: 0.38, duration: '7.8s', delay: '3.0s', tint: 'white' },
  { id: 22, left: '32%', top: '31%', size: 1, opacity: 0.35, duration: '6.6s', delay: '1.5s', tint: 'cool' },
  { id: 23, left: '66%', top: '26%', size: 1, opacity: 0.42, duration: '5.6s', delay: '2.7s', tint: 'white' },
  { id: 24, left: '95%', top: '28%', size: 1.5, opacity: 0.6, duration: '4.8s', delay: '0.4s', tint: 'warm' },
  { id: 25, left: '49%', top: '23%', size: 1, opacity: 0.35, duration: '7.2s', delay: '2.0s', tint: 'cool' },
  { id: 26, left: '12%', top: '83%', size: 1, opacity: 0.4, duration: '6.0s', delay: '1.3s', tint: 'white' },
  { id: 27, left: '85%', top: '79%', size: 1, opacity: 0.45, duration: '5.9s', delay: '2.6s', tint: 'cool' },
  { id: 28, left: '58%', top: '84%', size: 1, opacity: 0.36, duration: '7.5s', delay: '0.9s', tint: 'white' },
];

export const CosmicBackdrop: React.FC<CosmicBackdropProps> = ({ isHome }) => {
  const { theme } = useTheme();
  const [nebulaError, setNebulaError] = useState(false);

  const isDark = theme === 'dark';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* 1. Primary Cosmic / Warm Champagne Observatory Radial Atmosphere */}
      <div
        className="theme-transition absolute inset-0"
        style={{
          background: isDark
            ? isHome
              ? 'radial-gradient(ellipse 80% 72% at 50% 50%, rgba(26, 40, 82, 0.72) 0%, rgba(15, 23, 48, 0.94) 50%, #0b1020 100%)'
              : 'radial-gradient(ellipse 90% 60% at 50% 0%, rgba(25, 38, 78, 0.5) 0%, rgba(14, 21, 44, 0.94) 55%, #0b1020 100%)'
            : isHome
              ? 'radial-gradient(ellipse 76% 68% at 50% 52%, rgba(248, 214, 146, 0.36) 0%, rgba(247, 243, 233, 0.9) 46%, rgba(235, 223, 200, 0.96) 82%, #e6d8be 100%)'
              : 'radial-gradient(ellipse 90% 60% at 50% 0%, rgba(245, 208, 138, 0.2) 0%, rgba(247, 243, 233, 0.96) 55%, #efe5d3 100%)',
        }}
      />

      {/* 2. Authentic NASA JWST Carina Nebula Atmospheric Layer (restrained cosmic depth in Dark & Warm Light) */}
      {!nebulaError && (
        <img
          src={resolveAssetUrl('/assets/nebula.jpg')}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => setNebulaError(true)}
          className={`theme-bg-transition absolute inset-0 h-full w-full object-cover ${
            isDark
              ? isHome
                ? 'opacity-[0.17] mix-blend-screen'
                : 'opacity-[0.08] mix-blend-screen'
              : isHome
                ? 'opacity-[0.065] sepia-[0.35] mix-blend-multiply'
                : 'opacity-[0.04] sepia-[0.3] mix-blend-multiply'
          }`}
          style={{
            maskImage:
              'radial-gradient(ellipse 92% 76% at 62% 32%, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.22) 60%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 92% 76% at 62% 32%, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.22) 60%, transparent 100%)',
          }}
        />
      )}

      {/* 3. Subtle Ambient Atmospheric Light Bleed (Violet-Blue in Dark, Warm Champagne-Bronze in Light) */}
      {isDark ? (
        <>
          <div
            className="absolute -left-32 top-1/4 h-[340px] w-[340px] rounded-full opacity-22 blur-[64px] md:h-[420px] md:w-[420px] md:blur-[120px]"
            style={{ background: 'radial-gradient(circle, #547BFF 0%, transparent 70%)' }}
          />
          <div
            className="absolute -right-24 top-1/3 h-[300px] w-[300px] rounded-full opacity-20 blur-[64px] md:h-[380px] md:w-[380px] md:blur-[120px]"
            style={{ background: 'radial-gradient(circle, #8B72FF 0%, transparent 70%)' }}
          />
        </>
      ) : (
        <>
          <div
            className="absolute -right-24 top-1/4 h-[320px] w-[320px] rounded-full opacity-35 blur-[64px] md:h-[400px] md:w-[400px] md:blur-[110px]"
            style={{ background: 'radial-gradient(circle, #E6C78E 0%, transparent 72%)' }}
          />
          <div
            className="absolute -left-24 bottom-1/4 h-[300px] w-[300px] rounded-full opacity-30 blur-[64px] md:h-[360px] md:w-[360px] md:blur-[110px]"
            style={{ background: 'radial-gradient(circle, #DFC8A2 0%, transparent 72%)' }}
          />
        </>
      )}

      {/* 4. Starfield Layer (Pinpoint stars with slow CSS twinkle) */}
      <div className={`absolute inset-0 ${isDark ? 'opacity-100' : 'opacity-38'}`}>
        {STARS.map((star) => (
          <span
            key={star.id}
            className="animate-star-twinkle absolute rounded-full"
            style={
              {
                left: star.left,
                top: star.top,
                width: `${star.size}px`,
                height: `${star.size}px`,
                opacity: star.opacity,
                backgroundColor: isDark
                  ? star.tint === 'warm'
                    ? '#F5C15C'
                    : star.tint === 'cool'
                      ? '#9AB4FF'
                      : '#E8E6DF'
                  : star.tint === 'warm'
                    ? '#C9974B'
                    : '#5A6782',
                '--twinkle-duration': star.duration,
                '--twinkle-delay': star.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* 5. Subtle Architectural Orbital Reference Arcs on Interior Pages */}
      {!isHome && (
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full opacity-55"
        >
          <ellipse
            cx="1240"
            cy="120"
            rx="560"
            ry="240"
            fill="none"
            stroke="var(--orbit-track)"
            strokeWidth="1"
            transform="rotate(-14 1240 120)"
          />
          <ellipse
            cx="1240"
            cy="120"
            rx="780"
            ry="340"
            fill="none"
            stroke="var(--orbit-track-soft)"
            strokeWidth="1"
            strokeDasharray="3 8"
            transform="rotate(-14 1240 120)"
          />
        </svg>
      )}
    </div>
  );
};
