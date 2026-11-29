import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { resolveAssetUrl } from '../../utils/assetUrl';

interface ExplorerPortraitProps {
  imageUrl: string | null;
  alt: string;
  ownerName: string;
}

/**
 * Explorer Portrait Stage with luminous gold orbital halo, subtle astrolabe tick marks,
 * ambient rim lighting, and single-source asset swap.
 *
 * When `imageUrl` is null, displays a bespoke, studio-lit half-body formal suit silhouette
 * (navy/charcoal suit, white dress shirt, clean faceless head contour — zero AI face)
 * designed so dropping in a verified personal photo via `PROFILE_DATA.portrait.imageUrl`
 * immediately replaces the placeholder seamlessly.
 */
export const ExplorerPortrait: React.FC<ExplorerPortraitProps> = ({
  imageUrl,
  alt,
  ownerName,
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [imgError, setImgError] = useState(false);

  const showPhoto = Boolean(imageUrl && !imgError);

  // 72 precision astrolabe ticks around the golden orbital ring
  const ringTicks = Array.from({ length: 72 }, (_, idx) => {
    const angle = idx * 5;
    const isMajor = angle % 30 === 0;
    return { angle, isMajor };
  });

  return (
    <motion.figure
      initial={{ opacity: 0, y: 18, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto flex w-full max-w-[310px] flex-col items-center sm:max-w-[375px] lg:max-w-[430px] xl:max-w-[490px]"
    >
      <div className="relative aspect-[4/4.2] w-full select-none">
        {/* 1. Ambient Radial Backlight Glow Behind Portrait & Orbital Ring */}
        <div
          aria-hidden="true"
          className="animate-halo-breathe pointer-events-none absolute left-1/2 top-[44%] h-[84%] w-[94%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[48px]"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(245, 193, 92, 0.24) 0%, rgba(120, 152, 255, 0.14) 48%, transparent 74%)'
              : 'radial-gradient(circle, rgba(226, 178, 92, 0.36) 0%, rgba(196, 156, 98, 0.16) 50%, transparent 74%)',
          }}
        />

        {/* 2. Luminous Gold Orbital Halo Ring (SVG Precision Astrolabe + Crescent Flares) */}
        <svg
          viewBox="0 0 500 500"
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[43%] w-[98%] -translate-x-1/2 -translate-y-1/2 overflow-visible"
        >
          <defs>
            <linearGradient id="orbitRingGold" x1="12%" y1="18%" x2="88%" y2="82%">
              <stop offset="0%" stopColor={isDark ? '#FFF2C6' : '#E5B458'} stopOpacity="0.95" />
              <stop offset="32%" stopColor={isDark ? '#F5C15C' : '#B57B24'} stopOpacity="0.72" />
              <stop offset="68%" stopColor={isDark ? '#D49A3E' : '#9A6518'} stopOpacity="0.5" />
              <stop offset="100%" stopColor={isDark ? '#FFE6A3' : '#C9974B'} stopOpacity="0.92" />
            </linearGradient>

            <linearGradient id="orbitFlareLeft" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF7DC" stopOpacity="0" />
              <stop offset="45%" stopColor={isDark ? '#FFF3CA' : '#F3C15F'} stopOpacity="1" />
              <stop offset="100%" stopColor="#F5C15C" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="orbitFlareRight" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFF7DC" stopOpacity="0" />
              <stop offset="50%" stopColor={isDark ? '#FFF1C2' : '#E8B354'} stopOpacity="0.95" />
              <stop offset="100%" stopColor="#F5C15C" stopOpacity="0" />
            </linearGradient>

            <radialGradient id="lightSanctuary" cx="50%" cy="46%" r="54%">
              <stop offset="0%" stopColor="#E4D4B8" stopOpacity="0.48" />
              <stop offset="68%" stopColor="#EFE4CF" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#F7F3E9" stopOpacity="0" />
            </radialGradient>

            <filter id="orbitGlowSoft" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="5.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle inner sanctuary disc tint for Light-mode depth & contrast */}
          {!isDark && (
            <circle cx="250" cy="250" r="202" fill="url(#lightSanctuary)" opacity="0.72" />
          )}

          {/* Slowly rotating outer graduated tick marks */}
          <g className="animate-orbit-halo-slow origin-center" style={{ transformOrigin: '250px 250px' }}>
            <circle
              cx="250"
              cy="250"
              r="206"
              fill="none"
              stroke={isDark ? 'rgba(245, 193, 92, 0.24)' : 'rgba(154, 101, 24, 0.24)'}
              strokeWidth="0.9"
              strokeDasharray="2 7"
            />
            {ringTicks.map(({ angle, isMajor }) => (
              <line
                key={angle}
                x1="250"
                y1={isMajor ? 39 : 43}
                x2="250"
                y2={47}
                stroke={isDark ? '#F5C15C' : '#9A6518'}
                strokeWidth={isMajor ? 1.25 : 0.7}
                strokeOpacity={isMajor ? (isDark ? 0.65 : 0.55) : isDark ? 0.28 : 0.24}
                transform={`rotate(${angle} 250 250)`}
              />
            ))}
          </g>

          {/* Primary sharp gold orbital ring */}
          <circle
            cx="250"
            cy="250"
            r="200"
            fill="none"
            stroke="url(#orbitRingGold)"
            strokeWidth={isDark ? '1.65' : '1.75'}
          />

          {/* Glowing upper-left golden flare arc (matching Master Reference ~9:30–11:00) */}
          <path
            d="M 60 190 A 200 200 0 0 1 135 86"
            fill="none"
            stroke="url(#orbitFlareLeft)"
            strokeWidth="4.2"
            strokeLinecap="round"
            filter="url(#orbitGlowSoft)"
            opacity={isDark ? 0.96 : 0.78}
          />

          {/* Glowing lower-right golden flare arc (matching Master Reference ~4:00–5:30) */}
          <path
            d="M 438 318 A 200 200 0 0 1 360 418"
            fill="none"
            stroke="url(#orbitFlareRight)"
            strokeWidth="3.8"
            strokeLinecap="round"
            filter="url(#orbitGlowSoft)"
            opacity={isDark ? 0.92 : 0.72}
          />

          {/* Subtle celestial 4-point star sparkle near 11:30 & 2:00 */}
          <g transform="translate(174 64)" opacity={isDark ? 0.95 : 0.72}>
            <circle cx="0" cy="0" r="2.2" fill={isDark ? '#FFF8DF' : '#C9974B'} />
            <path
              d="M 0 -13 L 1.2 -1.2 L 13 0 L 1.2 1.2 L 0 13 L -1.2 1.2 L -13 0 L -1.2 -1.2 Z"
              fill={isDark ? '#FFE7A8' : '#B57B24'}
            />
          </g>
          <g transform="translate(402 120)" opacity={isDark ? 0.75 : 0.55}>
            <circle cx="0" cy="0" r="1.6" fill={isDark ? '#FFF5D1' : '#C9974B'} />
            <path
              d="M 0 -7 L 0.8 -0.8 L 7 0 L 0.8 0.8 L 0 7 L -0.8 0.8 L -7 0 L -0.8 -0.8 Z"
              fill={isDark ? '#F5C15C' : '#9A6518'}
            />
          </g>
        </svg>

        {/* 3. Foreground Half-Body Portrait Stage (Transparent PNG OR Bespoke Faceless Formal Placeholder) */}
        <div
          className="relative z-10 flex h-full w-full items-end justify-center overflow-hidden bg-transparent"
          style={{
            maskImage: showPhoto
              ? 'linear-gradient(to bottom, black 0%, black 93%, rgba(0,0,0,0.78) 97%, transparent 100%)'
              : 'linear-gradient(to bottom, black 0%, black 88%, rgba(0,0,0,0.72) 95%, transparent 100%)',
            WebkitMaskImage: showPhoto
              ? 'linear-gradient(to bottom, black 0%, black 93%, rgba(0,0,0,0.78) 97%, transparent 100%)'
              : 'linear-gradient(to bottom, black 0%, black 88%, rgba(0,0,0,0.72) 95%, transparent 100%)',
          }}
        >
          {showPhoto ? (
            <img
              src={resolveAssetUrl(imageUrl!)}
              alt={alt}
              width={1024}
              height={973}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              data-testid="explorer-portrait-image"
              onError={() => setImgError(true)}
              className={`h-[95%] w-full bg-transparent object-contain object-bottom transition-[filter] duration-500 ${
                isDark
                  ? 'drop-shadow-[0_18px_36px_rgba(2,5,16,0.72)]'
                  : 'drop-shadow-[0_14px_26px_rgba(14,27,45,0.18)]'
              }`}
            />
          ) : (
            <FormalSuitPlaceholder isDark={isDark} ownerName={ownerName} />
          )}
        </div>
      </div>

      {/* Screen-reader & developer-friendly caption */}
      <figcaption className="sr-only">
        {showPhoto
          ? alt
          : `${ownerName} — Area placeholder potret personal setengah badan berjas formal. Ganti PROFILE_DATA.portrait.imageUrl di src/data/profile.ts saat foto asli tersedia.`}
      </figcaption>
    </motion.figure>
  );
};

/**
 * Editorial Half-Body Formal Suit Placeholder Silhouette
 * - Tailored dark navy/charcoal suit jacket, crisp white dress shirt, pocket square, crossed arms
 * - Sculpted natural hair contour + smooth neutral faceless silhouette (strictly zero AI face)
 * - Solar gold studio rim lighting matching the ORBIT Visual Master Reference
 */
const FormalSuitPlaceholder: React.FC<{ isDark: boolean; ownerName: string }> = ({
  isDark,
  ownerName,
}) => {
  return (
    <svg
      viewBox="0 0 420 470"
      role="img"
      aria-label={`Placeholder potret personal ${ownerName} mengenakan jas formal biru gelap dan kemeja putih`}
      data-testid="explorer-portrait-placeholder"
      className={`h-[97%] w-full overflow-visible ${
        isDark
          ? 'drop-shadow-[0_24px_38px_rgba(2,5,14,0.82)]'
          : 'drop-shadow-[0_20px_32px_rgba(14,27,45,0.22)]'
      }`}
    >
      <defs>
        {/* Tailored Midnight Navy / Charcoal Suit */}
        <linearGradient id="suitMain" x1="14%" y1="10%" x2="86%" y2="94%">
          <stop offset="0%" stopColor="#24314E" />
          <stop offset="40%" stopColor="#141D32" />
          <stop offset="100%" stopColor="#090F1D" />
        </linearGradient>

        <linearGradient id="suitLapel" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#314164" />
          <stop offset="52%" stopColor="#1A253D" />
          <stop offset="100%" stopColor="#0D1424" />
        </linearGradient>

        <linearGradient id="suitArmFront" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1A243B" />
          <stop offset="55%" stopColor="#10182B" />
          <stop offset="100%" stopColor="#080D1A" />
        </linearGradient>

        {/* Crisp White Dress Shirt */}
        <linearGradient id="shirtWhite" x1="18%" y1="0%" x2="84%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#EFF3F9" />
          <stop offset="100%" stopColor="#CFD8E6" />
        </linearGradient>

        {/* Neutral Smooth Faceless Silhouette (matches reference cleanly without facial features) */}
        <linearGradient id="facelessMask" x1="22%" y1="8%" x2="84%" y2="95%">
          <stop offset="0%" stopColor={isDark ? '#E1E5EE' : '#D9DDE6'} />
          <stop offset="56%" stopColor={isDark ? '#C8CFDC' : '#C3CAD7'} />
          <stop offset="100%" stopColor={isDark ? '#A8B1C2' : '#A6B0C1'} />
        </linearGradient>

        {/* Subtle Neutral Neck Shading */}
        <linearGradient id="neckShade" x1="0%" y1="0%" x2="100%" y2="85%">
          <stop offset="0%" stopColor={isDark ? '#C6B9AF' : '#B7ACA3'} />
          <stop offset="55%" stopColor={isDark ? '#9B8D84' : '#94867E'} />
          <stop offset="100%" stopColor={isDark ? '#685D57' : '#685E59'} />
        </linearGradient>

        {/* Sculpted Natural Dark Hair Silhouette */}
        <linearGradient id="hairContour" x1="18%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#2B3244" />
          <stop offset="48%" stopColor="#141927" />
          <stop offset="100%" stopColor="#090C15" />
        </linearGradient>

        {/* Warm Solar-Gold Rim Lighting */}
        <linearGradient id="goldRimLeft" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF2C8" stopOpacity="0.96" />
          <stop offset="48%" stopColor="#F5C15C" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#F5C15C" stopOpacity="0" />
        </linearGradient>

        <linearGradient id="goldRimRight" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFE5A3" stopOpacity="0.68" />
          <stop offset="60%" stopColor="#D89B3C" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#F5C15C" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* === NECK & COLLAR BASE === */}
      <path d="M 192 156 L 245 151 L 249 201 L 194 217 Z" fill="url(#neckShade)" />
      <path
        d="M 193 162 Q 218 184 246 162 L 247 179 Q 218 197 194 177 Z"
        fill="#0D1220"
        opacity="0.34"
      />

      {/* === NATURAL SCULPTED HAIR SILHOUETTE (Side-parted modern wave contour) === */}
      <path
        d="M 178 110 C 171 96 171 78 180 65 C 186 56 194 49 204 45 C 211 40 223 37 235 40 C 244 37 256 41 264 49 C 276 58 283 72 283 89 C 284 106 278 124 267 139 L 259 116 C 254 94 242 82 222 80 C 202 79 188 92 182 112 Z"
        fill="url(#hairContour)"
      />
      {/* Subtle sculpted hair highlight waves */}
      <path
        d="M 186 60 C 201 44 222 39 240 43 C 254 44 268 53 276 68"
        fill="none"
        stroke="url(#goldRimLeft)"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M 196 57 C 214 48 236 47 255 57"
        fill="none"
        stroke="#3A4560"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.65"
      />

      {/* === CLEAN FACELESS SILHOUETTE HEAD (Zero AI facial features, matching Reference) === */}
      <path
        d="M 183 105 C 182 85 196 72 217 72 C 238 72 254 84 257 104 C 258 112 258 116 263 115 C 269 114 273 120 270 128 C 268 135 262 139 256 139 C 251 155 240 169 224 174 C 211 178 197 175 189 164 C 182 153 181 132 183 105 Z"
        fill="url(#facelessMask)"
      />
      {/* Refined sculpted forelock & temple contour */}
      <path
        d="M 178 96 C 185 75 203 65 224 69 C 242 72 255 83 260 100 C 251 87 239 81 224 81 C 211 81 200 84 191 92 C 187 96 184 100 182 104 Z"
        fill="#141927"
      />
      {/* Soft warm rim contour along left cheek edge */}
      <path
        d="M 183 110 C 182 134 184 152 191 164 C 198 174 210 177 222 174"
        fill="none"
        stroke="#FFF0C4"
        strokeWidth="1.4"
        strokeOpacity="0.62"
      />

      {/* === CRISP WHITE DRESS SHIRT & TAILORED COLLAR === */}
      <path
        d="M 184 204 L 250 184 L 258 214 L 216 334 L 180 328 L 178 228 Z"
        fill="url(#shirtWhite)"
      />
      {/* Left shirt collar */}
      <path
        d="M 193 188 L 183 215 L 205 227 L 211 212 Z"
        fill="#F8FAFC"
        stroke="#CBD5E1"
        strokeWidth="0.9"
      />
      {/* Right shirt collar */}
      <path
        d="M 244 176 L 256 202 L 222 221 L 216 208 Z"
        fill="#FFFFFF"
        stroke="#CBD5E1"
        strokeWidth="0.9"
      />
      {/* Center placket & buttons */}
      <line x1="212" y1="224" x2="198" y2="324" stroke="#CBD5E1" strokeWidth="1.2" />
      <circle cx="209" cy="246" r="2.1" fill="#DCE3EE" />
      <circle cx="205" cy="278" r="2.1" fill="#DCE3EE" />

      {/* === TAILORED NAVY / CHARCOAL FORMAL SUIT TORSO === */}
      <path
        d="M 248 188 C 286 196 320 211 334 236 C 348 260 348 320 334 392 L 320 468 L 104 468 L 96 382 C 88 336 94 276 112 246 C 126 222 152 210 184 202 L 194 298 L 216 322 L 244 218 Z"
        fill="url(#suitMain)"
      />

      {/* Right Notch Lapel */}
      <path
        d="M 248 188 L 274 202 L 260 228 L 274 238 L 224 334 L 206 324 L 246 218 Z"
        fill="url(#suitLapel)"
        stroke="rgba(255,255,255,0.06)"
        strokeWidth="1"
      />

      {/* Left Notch Lapel */}
      <path
        d="M 184 202 L 160 214 L 170 242 L 158 250 L 182 328 L 198 320 L 184 224 Z"
        fill="url(#suitLapel)"
        stroke="rgba(255,255,255,0.06)"
        strokeWidth="1"
      />

      {/* Crisp White Pocket Square */}
      <path d="M 245 282 L 275 272 L 276 276 L 246 287 Z" fill="#F4F6FA" opacity="0.92" />
      <line x1="243" y1="286" x2="279" y2="274" stroke="#0A101E" strokeWidth="2.2" />

      {/* === CROSSED ARMS — NATURAL PROFESSIONAL POSTURE === */}
      {/* Back Arm */}
      <path
        d="M 112 246 C 95 274 82 326 84 366 C 86 392 104 406 136 408 L 244 406 C 260 406 272 392 268 376 C 262 356 238 352 214 352 L 150 352 C 142 330 144 294 152 262 Z"
        fill="url(#suitMain)"
        stroke="rgba(255,255,255,0.05)"
        strokeWidth="1"
      />

      {/* Front Crossed Arm */}
      <path
        d="M 332 238 C 348 268 348 326 334 366 C 322 400 294 416 254 416 L 148 410 C 124 408 114 392 120 374 C 126 358 146 354 176 354 L 266 350 C 282 332 288 298 286 258 Z"
        fill="url(#suitArmFront)"
        stroke="rgba(255,255,255,0.06)"
        strokeWidth="1"
      />

      {/* Tailored Sleeve Creases */}
      <path
        d="M 148 354 C 188 356 234 354 274 348"
        fill="none"
        stroke="rgba(255,255,255,0.09)"
        strokeWidth="1.3"
      />
      <path
        d="M 164 384 C 206 382 252 378 292 368"
        fill="none"
        stroke="rgba(6, 10, 20, 0.72)"
        strokeWidth="2.2"
      />

      {/* Sleek Refined White Shirt Cuff & Watch Accent */}
      <path d="M 127 371 L 136 368 L 143 398 L 134 401 Z" fill="#E8EDF5" opacity="0.86" />
      <ellipse
        cx="132"
        cy="386"
        rx="5.5"
        ry="9"
        transform="rotate(-14 132 386)"
        fill="#1E293B"
        stroke="#B8C4D8"
        strokeWidth="1.4"
      />
      <ellipse
        cx="132"
        cy="386"
        rx="3"
        ry="5.2"
        transform="rotate(-14 132 386)"
        fill="#0B1020"
      />

      {/* === CINEMATIC SOLAR-GOLD RIM LIGHTING ON SHOULDERS & SUIT === */}
      <path
        d="M 183 203 C 152 211 126 223 112 246 C 98 270 86 314 85 352"
        fill="none"
        stroke="url(#goldRimLeft)"
        strokeWidth="3"
        strokeLinecap="round"
        opacity={isDark ? 0.92 : 0.62}
      />
      <path
        d="M 262 192 C 296 202 324 216 336 244 C 344 264 345 294 342 324"
        fill="none"
        stroke="url(#goldRimRight)"
        strokeWidth="1.9"
        strokeLinecap="round"
        opacity={isDark ? 0.7 : 0.42}
      />
      <path
        d="M 182 204 L 161 215 L 170 241"
        fill="none"
        stroke="#FFE5A3"
        strokeWidth="1.2"
        strokeOpacity={isDark ? 0.48 : 0.28}
      />
    </svg>
  );
};
