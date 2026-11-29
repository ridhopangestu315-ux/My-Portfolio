import React, { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { resolveAssetUrl } from '../../utils/assetUrl';

interface StarDot {
  id: number;
  left: string;
  top: string;
  size: number;
  opacity: number;
  warm?: boolean;
}

const CONTACT_STARS: StarDot[] = [
  { id: 1, left: '14%', top: '14%', size: 1.5, opacity: 0.65 },
  { id: 2, left: '26%', top: '9%', size: 1.2, opacity: 0.5 },
  { id: 3, left: '38%', top: '16%', size: 2.2, opacity: 0.85, warm: true },
  { id: 4, left: '46%', top: '8%', size: 1.4, opacity: 0.58 },
  { id: 5, left: '58%', top: '12%', size: 1.6, opacity: 0.62 },
  { id: 6, left: '72%', top: '7%', size: 1.8, opacity: 0.72, warm: true },
  { id: 7, left: '86%', top: '13%', size: 1.4, opacity: 0.56 },
  { id: 8, left: '93%', top: '24%', size: 1.8, opacity: 0.68 },
  { id: 9, left: '33%', top: '36%', size: 1.2, opacity: 0.48 },
  { id: 10, left: '44%', top: '42%', size: 1.5, opacity: 0.54, warm: true },
  { id: 11, left: '8%', top: '48%', size: 1.3, opacity: 0.52 },
  { id: 12, left: '48%', top: '78%', size: 1.4, opacity: 0.55 },
  { id: 13, left: '76%', top: '86%', size: 1.6, opacity: 0.62, warm: true },
  { id: 14, left: '92%', top: '74%', size: 1.4, opacity: 0.52 },
];

/**
 * Cosmic Communication Station Atmosphere for the Contact page (/contact).
 * Follows the Visual Master Reference using authentic local NASA imagery:
 * - Deep navy / warm cosmic backdrop + diagonal blue-violet nebula (`nebula.jpg`)
 * - Sunlit golden-rim cratered planet in lower-left (`moon.jpg`)
 * - Sweeping Earth atmospheric horizon arc (`planet-earth.jpg`)
 * - Deep-space radio telescope dish silhouette on rocky foreground ridge
 * - Delicate golden orbital signal arcs & luminous beacon points
 */
export const ContactAtmosphere: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [nebulaFailed, setNebulaFailed] = useState(false);
  const [planetFailed, setPlanetFailed] = useState(false);
  const [earthFailed, setEarthFailed] = useState(false);

  return (
    <div
      aria-hidden="true"
      data-testid="contact-atmosphere"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* 1. Primary Deep Space Navy / Warm Cosmic Parchment Base */}
      <div
        className="theme-transition absolute inset-0"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 82% 76% at 54% 38%, rgba(22, 34, 72, 0.72) 0%, rgba(10, 15, 34, 0.95) 56%, #050914 100%)'
            : 'radial-gradient(ellipse 84% 76% at 56% 36%, rgba(246, 232, 200, 0.58) 0%, rgba(247, 243, 233, 0.96) 54%, #e9dec8 100%)',
        }}
      />

      {/* 2. Diagonal Blue-Violet Cosmic Nebula Band (NASA JWST Carina Nebula) */}
      {!nebulaFailed && (
        <div
          className="absolute inset-0 overflow-hidden"
          style={{
            maskImage:
              'radial-gradient(ellipse 78% 68% at 58% 46%, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.5) 52%, transparent 86%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 78% 68% at 58% 46%, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.5) 52%, transparent 86%)',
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
                ? 'opacity-[0.34] brightness-[0.88] contrast-[1.16] saturate-[1.15] mix-blend-screen'
                : 'opacity-[0.08] sepia-[0.38] contrast-[0.95] mix-blend-multiply'
            }`}
            style={{
              transform: 'rotate(-16deg) scale(1.18)',
              objectPosition: '56% 42%',
            }}
          />
        </div>
      )}

      {/* 3. Violet-Blue & Warm Solar Atmospheric Light Blooms */}
      {isDark ? (
        <>
          <div
            className="absolute left-[26%] top-[14%] h-[360px] w-[520px] -rotate-[22deg] rounded-full opacity-28 blur-[120px]"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(102, 134, 255, 0.52) 0%, rgba(148, 114, 255, 0.32) 48%, transparent 78%)',
            }}
          />
          <div
            className="absolute right-[4%] bottom-[16%] h-[380px] w-[420px] rounded-full opacity-28 blur-[125px]"
            style={{
              background:
                'radial-gradient(circle, rgba(132, 102, 255, 0.52) 0%, rgba(74, 108, 232, 0.24) 52%, transparent 78%)',
            }}
          />
          {/* Seamless readability scrim on upper-left editorial area (inset-0 prevents any box edge seam) */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 46% 52% at 16% 28%, rgba(6, 10, 22, 0.7) 0%, rgba(6, 10, 22, 0.28) 46%, transparent 74%)',
            }}
          />
        </>
      ) : (
        <>
          <div
            className="absolute right-[10%] top-[12%] h-[360px] w-[460px] rounded-full opacity-40 blur-[115px]"
            style={{
              background:
                'radial-gradient(circle, rgba(235, 194, 118, 0.48) 0%, rgba(182, 148, 96, 0.16) 58%, transparent 80%)',
            }}
          />
          <div
            className="absolute left-[10%] bottom-[18%] h-[300px] w-[360px] rounded-full opacity-35 blur-[110px]"
            style={{
              background:
                'radial-gradient(circle, rgba(196, 152, 82, 0.36) 0%, rgba(96, 126, 184, 0.16) 56%, transparent 78%)',
            }}
          />
        </>
      )}

      {/* 4. Crisp Ambient Starfield */}
      <div className="absolute inset-0">
        {CONTACT_STARS.map((star) => (
          <span
            key={star.id}
            className="absolute rounded-full"
            style={{
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: isDark ? star.opacity : star.opacity * 0.36,
              backgroundColor: star.warm
                ? isDark
                  ? '#f8d282'
                  : '#9a6518'
                : isDark
                  ? '#dbe6ff'
                  : '#5a6b8a',
              boxShadow:
                isDark && star.size >= 1.8
                  ? `0 0 12px ${star.warm ? 'rgba(248, 210, 130, 0.75)' : 'rgba(180, 210, 255, 0.7)'}`
                  : undefined,
            }}
          />
        ))}
      </div>

      {/* 5. Golden-Lit Cratered Planet in Lower-Left (Matches Master Reference Behind Contact Cards) */}
      <div className="absolute bottom-[18%] left-[12%] hidden h-[170px] w-[170px] md:block lg:bottom-[21%] lg:left-[13%] lg:h-[206px] lg:w-[206px]">
        {/* Warm golden solar-rim bloom */}
        <div
          className="absolute -inset-6 rounded-full blur-[24px]"
          style={{
            background: isDark
              ? 'radial-gradient(circle at 34% 34%, rgba(248, 206, 116, 0.45) 0%, rgba(245, 193, 92, 0.14) 44%, transparent 72%)'
              : 'radial-gradient(circle at 34% 34%, rgba(210, 162, 74, 0.28) 0%, rgba(182, 134, 62, 0.08) 46%, transparent 74%)',
          }}
        />
        <div
          className="relative h-full w-full overflow-hidden rounded-full"
          style={{
            background: isDark
              ? 'radial-gradient(circle at 28% 28%, #f4d38d 0%, #8f7248 40%, #1a2138 78%, #070b18 100%)'
              : 'radial-gradient(circle at 28% 28%, #ebd5a6 0%, #c6aa78 46%, #8e8372 82%, #625b52 100%)',
            boxShadow: isDark
              ? 'inset 10px 10px 28px rgba(255, 224, 150, 0.56), inset -28px -24px 44px rgba(5, 9, 22, 0.92), 0 0 38px rgba(245, 193, 92, 0.2)'
              : 'inset 8px 8px 22px rgba(255, 240, 200, 0.55), inset -22px -18px 34px rgba(34, 42, 64, 0.34)',
          }}
        >
          {!planetFailed && (
            <img
              src={resolveAssetUrl('/assets/moon.jpg')}
              alt=""
              loading="lazy"
              decoding="async"
              onError={() => setPlanetFailed(true)}
              className={`h-full w-full scale-[1.16] object-cover ${
                isDark ? 'opacity-82 contrast-115 saturate-90' : 'opacity-45 sepia-[0.25]'
              }`}
            />
          )}
          {/* Directional golden sunlit crescent + deep cosmic night terminator */}
          <span
            className="absolute inset-0 rounded-full"
            style={{
              background: isDark
                ? 'radial-gradient(circle at 24% 26%, rgba(255, 218, 132, 0.42) 0%, transparent 42%, rgba(7, 11, 25, 0.78) 72%, rgba(5, 8, 18, 0.94) 100%)'
                : 'radial-gradient(circle at 24% 26%, rgba(245, 206, 122, 0.32) 0%, transparent 48%, rgba(28, 38, 62, 0.28) 84%)',
            }}
          />
        </div>
      </div>

      {/* 6. Sweeping Curved Earth Atmospheric Horizon in Lower-Left */}
      <div className="absolute -bottom-[54%] -left-[28%] h-[62vw] max-h-[680px] min-h-[300px] w-[98vw] max-w-[1060px] min-w-[480px] opacity-65 sm:-bottom-[56%] sm:-left-[22%] lg:-bottom-[60%] lg:-left-[16%] lg:opacity-95">
        <div
          className="absolute inset-[-12px] rounded-full blur-[24px]"
          style={{
            background: isDark
              ? 'radial-gradient(circle at 54% 22%, rgba(124, 188, 255, 0.54) 0%, rgba(76, 138, 240, 0.22) 28%, transparent 58%)'
              : 'radial-gradient(circle at 54% 22%, rgba(186, 145, 82, 0.22) 0%, rgba(92, 128, 186, 0.14) 30%, transparent 58%)',
          }}
        />
        <div
          className="relative h-full w-full overflow-hidden rounded-full"
          style={{
            background: isDark
              ? 'radial-gradient(circle at 52% 18%, #3460a2 0%, #112142 30%, #070d1e 66%, #040712 100%)'
              : 'radial-gradient(circle at 52% 18%, rgba(196, 186, 166, 0.52) 0%, rgba(224, 214, 196, 0.32) 34%, rgba(244, 237, 224, 0.08) 72%)',
            boxShadow: isDark
              ? 'inset 0 4px 28px rgba(154, 212, 255, 0.78), 0 -4px 46px rgba(84, 154, 255, 0.34)'
              : 'inset 0 2px 16px rgba(182, 134, 62, 0.3), 0 -2px 24px rgba(182, 134, 62, 0.12)',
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
                  ? 'opacity-42 contrast-110 mix-blend-screen'
                  : 'opacity-12 sepia-[0.3] mix-blend-multiply'
              }`}
              style={{ objectPosition: '50% 20%' }}
            />
          )}
        </div>
      </div>

      {/* 7. Fine Golden Orbital Signal Arcs & Deep-Space Radio Telescope Silhouette (Lower-Left) */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="contact-orbit-gold" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={isDark ? '#f8ce74' : '#9a6518'} stopOpacity="0.1" />
            <stop offset="48%" stopColor={isDark ? '#f8ce74' : '#9a6518'} stopOpacity="0.62" />
            <stop offset="100%" stopColor={isDark ? '#7898ff' : '#2c4ec4'} stopOpacity="0.12" />
          </linearGradient>
          <linearGradient id="contact-ridge-fill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={isDark ? '#18223d' : '#c9bba3'} stopOpacity={isDark ? '0.92' : '0.42'} />
            <stop offset="100%" stopColor={isDark ? '#050914' : '#e5d8c0'} stopOpacity={isDark ? '0.98' : '0.68'} />
          </linearGradient>
          <linearGradient id="dish-rim-gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={isDark ? '#fde09e' : '#9a6518'} stopOpacity="0.88" />
            <stop offset="100%" stopColor={isDark ? '#4a5a82' : '#6c6458'} stopOpacity="0.4" />
          </linearGradient>
        </defs>

        {/* Sweeping Golden Signal Arcs Around Lower-Left Planet & Contact Cards (Desktop/Tablet) */}
        <g opacity={isDark ? '0.9' : '0.55'}>
          <ellipse
            cx="370"
            cy="590"
            rx="275"
            ry="152"
            fill="none"
            stroke="url(#contact-orbit-gold)"
            strokeWidth="1.1"
            transform="rotate(-18 370 590)"
          />
          <ellipse
            cx="345"
            cy="610"
            rx="208"
            ry="108"
            fill="none"
            stroke={isDark ? 'rgba(245, 193, 92, 0.34)' : 'rgba(154, 101, 24, 0.3)'}
            strokeWidth="0.9"
            strokeDasharray="4 6"
            transform="rotate(-24 345 610)"
          />
          {/* Subtle golden orbital arc accent behind upper-right form corner */}
          <path
            d="M 1110 175 A 210 175 0 0 1 1390 365"
            fill="none"
            stroke="url(#contact-orbit-gold)"
            strokeWidth="1"
          />
          {/* Glowing orbital beacon nodes along arcs */}
          <circle cx="572" cy="436" r="3" fill={isDark ? '#f8ce74' : '#9a6518'} opacity="0.88" />
          <circle cx="332" cy="596" r="3.4" fill={isDark ? '#f8ce74' : '#9a6518'} opacity="0.92" />
          <circle cx="476" cy="708" r="2.6" fill={isDark ? '#f8ce74' : '#9a6518'} opacity="0.78" />
          <circle cx="1335" cy="202" r="2.8" fill={isDark ? '#f8ce74' : '#9a6518'} opacity="0.85" />
        </g>

        {/* Rocky Foreground Horizon Ridge + Deep-Space Radio Telescope Dish (Bottom-Left) */}
        <g opacity={isDark ? '0.96' : '0.32'}>
          {/* Subtle foreground rocky terrain silhouette */}
          <path
            d="M 0 740 L 90 765 L 175 790 L 290 822 L 420 854 L 545 838 L 620 808 L 710 834 L 835 876 L 940 900 L 0 900 Z"
            fill="url(#contact-ridge-fill)"
          />
          <path
            d="M 0 740 L 90 765 L 175 790 L 290 822 L 420 854 L 545 838 L 620 808 L 710 834 L 835 876"
            fill="none"
            stroke={isDark ? 'rgba(245, 193, 92, 0.24)' : 'rgba(154, 101, 24, 0.25)'}
            strokeWidth="1"
          />

          {/* Architectural Deep-Space Parabolic Radio Antenna Dish (Left Foreground) */}
          <g transform="translate(105, 620)">
            {/* Pedestal truss tower */}
            <path
              d="M 52 152 L 66 96 L 92 96 L 106 152 Z"
              fill={isDark ? '#0b1226' : '#857865'}
              stroke={isDark ? 'rgba(248, 206, 116, 0.34)' : 'rgba(138, 106, 66, 0.4)'}
              strokeWidth="1.2"
            />
            <line x1="60" y1="126" x2="98" y2="126" stroke={isDark ? 'rgba(248, 206, 116, 0.26)' : 'rgba(138, 106, 66, 0.3)'} strokeWidth="1" />
            <line x1="66" y1="96" x2="96" y2="148" stroke={isDark ? 'rgba(248, 206, 116, 0.22)' : 'rgba(138, 106, 66, 0.26)'} strokeWidth="1" />
            <line x1="92" y1="96" x2="62" y2="148" stroke={isDark ? 'rgba(248, 206, 116, 0.22)' : 'rgba(138, 106, 66, 0.26)'} strokeWidth="1" />

            {/* Tilted parabolic reflector dish aiming toward deep space */}
            <g transform="rotate(-18 79 84)">
              <path
                d="M 6 66 Q 79 116 152 66 Q 79 86 6 66 Z"
                fill={isDark ? '#121c38' : '#7b6e5c'}
                stroke="url(#dish-rim-gold)"
                strokeWidth="1.8"
              />
              <ellipse
                cx="79"
                cy="66"
                rx="73"
                ry="16"
                fill={isDark ? '#0e1730' : '#968773'}
                fillOpacity="0.88"
                stroke="url(#dish-rim-gold)"
                strokeWidth="1.5"
              />
              {/* Dish structural rib rings */}
              <ellipse
                cx="79"
                cy="68"
                rx="48"
                ry="10"
                fill="none"
                stroke={isDark ? 'rgba(248, 206, 116, 0.24)' : 'rgba(154, 101, 24, 0.26)'}
                strokeWidth="0.9"
              />
              {/* Tripod feed horn & signal beacon tip */}
              <line x1="36" y1="68" x2="79" y2="18" stroke={isDark ? '#d9c59a' : '#7a684d'} strokeWidth="1.2" opacity="0.72" />
              <line x1="122" y1="68" x2="79" y2="18" stroke={isDark ? '#d9c59a' : '#7a684d'} strokeWidth="1.2" opacity="0.72" />
              <line x1="79" y1="74" x2="79" y2="18" stroke={isDark ? '#d9c59a' : '#7a684d'} strokeWidth="1.3" opacity="0.82" />
              <circle cx="79" cy="17" r="3.2" fill={isDark ? '#f8ce74' : '#9a6518'} />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
};
