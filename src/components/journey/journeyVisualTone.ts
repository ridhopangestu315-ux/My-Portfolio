import { TimelineEntry } from '../../types/portfolio';

export type JourneyVisualTone = 'gold' | 'blue' | 'violet' | 'upcoming';

/**
 * Resolves the cohesive visual theme color per journey milestone without mutating src/data/experience.ts:
 * - Riwayat Akademik (recorded) -> Emas Surya (gold)
 * - Proses Belajar / Sedang Berlangsung -> Biru Kosmik (blue)
 * - Eksplorasi Kreatif / AI -> Violet Nebula (violet)
 * - Rencana Berikutnya (upcoming) -> Aspirasi Emas Putus-Putus (upcoming)
 */
export function resolveJourneyTone(entry: TimelineEntry): JourneyVisualTone {
  if (entry.phase === 'upcoming') return 'upcoming';
  if (entry.phase === 'recorded') return 'gold';
  if (entry.kind === 'Eksplorasi') return 'violet';
  return 'blue';
}

export const JOURNEY_TONE_STYLES: Record<
  JourneyVisualTone,
  {
    colorVar: string;
    textClass: string;
    haloDark: string;
    haloLight: string;
    borderGlowDark: string;
    borderGlowLight: string;
  }
> = {
  gold: {
    colorVar: 'var(--solar-gold)',
    textClass: 'text-[var(--solar-gold)]',
    haloDark: 'rgba(248, 206, 116, 0.56)',
    haloLight: 'rgba(154, 101, 24, 0.34)',
    borderGlowDark: 'rgba(248, 206, 116, 0.45)',
    borderGlowLight: 'rgba(154, 101, 24, 0.42)',
  },
  blue: {
    colorVar: 'var(--accent)',
    textClass: 'text-[var(--accent)]',
    haloDark: 'rgba(120, 152, 255, 0.56)',
    haloLight: 'rgba(44, 78, 196, 0.34)',
    borderGlowDark: 'rgba(120, 152, 255, 0.46)',
    borderGlowLight: 'rgba(44, 78, 196, 0.4)',
  },
  violet: {
    colorVar: 'var(--accent-violet)',
    textClass: 'text-[var(--accent-violet)]',
    haloDark: 'rgba(167, 148, 255, 0.56)',
    haloLight: 'rgba(90, 66, 196, 0.34)',
    borderGlowDark: 'rgba(167, 148, 255, 0.46)',
    borderGlowLight: 'rgba(90, 66, 196, 0.4)',
  },
  upcoming: {
    colorVar: 'var(--solar-gold)',
    textClass: 'text-[var(--solar-gold)]',
    haloDark: 'rgba(248, 206, 116, 0.38)',
    haloLight: 'rgba(154, 101, 24, 0.24)',
    borderGlowDark: 'rgba(248, 206, 116, 0.38)',
    borderGlowLight: 'rgba(154, 101, 24, 0.35)',
  },
};
