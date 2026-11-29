import React, { useState } from 'react';
import { TimelineEntry } from '../../types/portfolio';
import { resolveAssetUrl } from '../../utils/assetUrl';
import { JOURNEY_TONE_STYLES, resolveJourneyTone } from './journeyVisualTone';

const PLANET_ASSET_BY_ID: Record<string, { src: string; fallback: string; rimOverlay: string }> = {
  'journey-01': {
    src: '/assets/sun.jpg',
    fallback: 'radial-gradient(circle at 35% 35%, #fff8dc 0%, #f5c15c 52%, #a66a14 100%)',
    rimOverlay:
      'radial-gradient(circle at 32% 30%, rgba(255, 250, 224, 0.52) 0%, rgba(248, 206, 116, 0.16) 55%, rgba(120, 68, 12, 0.34) 100%)',
  },
  'journey-02': {
    src: '/assets/planet-earth.jpg',
    fallback: 'radial-gradient(circle at 35% 32%, #8cc8ff 0%, #2460bd 58%, #091836 100%)',
    rimOverlay:
      'linear-gradient(125deg, rgba(164, 210, 255, 0.34) 0%, transparent 48%, rgba(6, 12, 28, 0.62) 100%)',
  },
  'journey-03': {
    src: '/assets/planet-venus.jpg',
    fallback: 'radial-gradient(circle at 35% 32%, #d8c6ff 0%, #7d59c9 58%, #1d1238 100%)',
    rimOverlay:
      'linear-gradient(125deg, rgba(206, 184, 255, 0.44) 0%, rgba(132, 92, 224, 0.24) 50%, rgba(16, 10, 34, 0.68) 100%)',
  },
  'journey-04': {
    src: '/assets/planet-neptune.jpg',
    fallback: 'radial-gradient(circle at 35% 32%, #b5a6ff 0%, #5842c8 58%, #110c32 100%)',
    rimOverlay:
      'linear-gradient(125deg, rgba(188, 170, 255, 0.38) 0%, rgba(120, 88, 232, 0.2) 52%, rgba(10, 8, 28, 0.66) 100%)',
  },
  'journey-05': {
    src: '/assets/planet-uranus.jpg',
    fallback: 'radial-gradient(circle at 35% 32%, #b8e4ff 0%, #4d86dc 58%, #0c1d3d 100%)',
    rimOverlay:
      'linear-gradient(125deg, rgba(168, 214, 255, 0.36) 0%, transparent 50%, rgba(8, 16, 36, 0.62) 100%)',
  },
};

interface JourneyPlanetMarkerProps {
  entry: TimelineEntry;
  sizePx: number;
  isSelected: boolean;
  isHovered?: boolean;
  isDark: boolean;
}

/**
 * Miniature planetary milestone beacon rendered along the Cosmic Journey orbital trajectory
 * and vertical timeline rail:
 * - Recorded academic origin: radiant solar-gold sphere with double orbital ring
 * - Ongoing learning & creative exploration: realistic NASA planet spheres with blue/violet halos
 * - Upcoming aspiration: hollow dashed golden orbital horizon beacon (clearly non-completed)
 */
export const JourneyPlanetMarker: React.FC<JourneyPlanetMarkerProps> = ({
  entry,
  sizePx,
  isSelected,
  isHovered = false,
  isDark,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const tone = resolveJourneyTone(entry);
  const style = JOURNEY_TONE_STYLES[tone];
  const halo = isDark ? style.haloDark : style.haloLight;
  const isUpcoming = tone === 'upcoming';
  const isRecorded = tone === 'gold';
  const planetSpec = PLANET_ASSET_BY_ID[entry.id];

  if (isUpcoming) {
    return (
      <span
        aria-hidden="true"
        className={`relative flex items-center justify-center rounded-full border-2 border-dashed transition-transform duration-200 motion-reduce:transition-none ${
          isSelected || isHovered ? 'scale-115' : ''
        }`}
        style={{
          width: `${sizePx}px`,
          height: `${sizePx}px`,
          borderColor: style.colorVar,
          backgroundColor: isDark ? 'rgba(9, 14, 32, 0.72)' : 'rgba(251, 248, 241, 0.84)',
          boxShadow: isSelected ? `0 0 18px ${halo}` : 'none',
        }}
      >
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: style.colorVar, opacity: isSelected ? 0.95 : 0.65 }}
        />
      </span>
    );
  }

  return (
    <span className="relative flex items-center justify-center" aria-hidden="true">
      {/* Outer Orbital Sanctuary Ring on Active / Recorded Origin */}
      {(isSelected || isRecorded || isHovered) && (
        <span
          className="absolute -inset-2 rounded-full border transition-opacity duration-200"
          style={{
            borderColor: style.colorVar,
            opacity: isSelected ? 0.92 : isRecorded ? 0.48 : 0.4,
            boxShadow: isSelected ? `0 0 20px ${halo}` : 'none',
          }}
        />
      )}

      {/* Miniature Astronomical Planet Sphere */}
      <span
        className={`relative block overflow-hidden rounded-full transition-transform duration-200 motion-reduce:transition-none ${
          isSelected || isHovered ? 'scale-115' : ''
        }`}
        style={{
          width: `${sizePx}px`,
          height: `${sizePx}px`,
          background: planetSpec?.fallback ?? style.colorVar,
          boxShadow:
            isSelected || isHovered
              ? `0 0 22px ${halo}, 0 0 8px ${style.colorVar}`
              : `0 0 12px ${halo}`,
        }}
      >
        {planetSpec && !imgFailed && (
          <img
            src={resolveAssetUrl(planetSpec.src)}
            alt=""
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="h-full w-full scale-[1.22] object-cover"
          />
        )}
        {planetSpec && (
          <span
            className="pointer-events-none absolute inset-0 rounded-full"
            style={{ background: planetSpec.rimOverlay }}
          />
        )}
      </span>
    </span>
  );
};
