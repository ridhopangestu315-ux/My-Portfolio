import { ProjectItem } from '../../types/portfolio';

export type WorkVisualAccent = 'violet' | 'blue' | 'gold';

export interface WorkVisualStyle {
  accent: WorkVisualAccent;
  iconType: 'layers' | 'check' | 'spark';
  statusDotColor: string;
  accentColorDark: string;
  accentColorLight: string;
  cardBorderDark: string;
  cardBorderLight: string;
  cardGlowDark: string;
  cardGlowLight: string;
  stageAuraDark: string;
  stageAuraLight: string;
  iconBgDark: string;
  iconBgLight: string;
  iconBorderDark: string;
  iconBorderLight: string;
  iconShadowDark: string;
  orbitStrokeDark: string;
  orbitStrokeLight: string;
}

const WORK_VISUAL_STYLES: Record<WorkVisualAccent, WorkVisualStyle> = {
  violet: {
    accent: 'violet',
    iconType: 'layers',
    statusDotColor: '#f5c15c',
    accentColorDark: '#c4b5fd',
    accentColorLight: '#5b3fc4',
    cardBorderDark: 'rgba(248, 206, 116, 0.34)',
    cardBorderLight: 'rgba(134, 96, 204, 0.28)',
    cardGlowDark:
      '0 24px 68px rgba(4, 8, 22, 0.62), 0 0 42px rgba(139, 92, 246, 0.14), inset 0 1px 0 rgba(248, 206, 116, 0.32)',
    cardGlowLight:
      '0 20px 54px rgba(24, 34, 62, 0.09), 0 0 28px rgba(108, 76, 196, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.85)',
    stageAuraDark:
      'radial-gradient(ellipse 68% 66% at 50% 48%, rgba(147, 92, 255, 0.34) 0%, rgba(91, 54, 198, 0.14) 52%, transparent 80%)',
    stageAuraLight:
      'radial-gradient(ellipse 68% 66% at 50% 48%, rgba(130, 96, 220, 0.18) 0%, rgba(186, 152, 88, 0.08) 54%, transparent 80%)',
    iconBgDark: 'linear-gradient(145deg, rgba(138, 92, 246, 0.36) 0%, rgba(58, 34, 128, 0.68) 100%)',
    iconBgLight: 'linear-gradient(145deg, rgba(114, 78, 212, 0.18) 0%, rgba(114, 78, 212, 0.08) 100%)',
    iconBorderDark: 'rgba(184, 154, 255, 0.45)',
    iconBorderLight: 'rgba(91, 63, 196, 0.34)',
    iconShadowDark: '0 8px 24px rgba(124, 72, 240, 0.34)',
    orbitStrokeDark: 'rgba(184, 156, 255, 0.42)',
    orbitStrokeLight: 'rgba(91, 63, 196, 0.28)',
  },
  blue: {
    accent: 'blue',
    iconType: 'check',
    statusDotColor: '#60a5fa',
    accentColorDark: '#93c5fd',
    accentColorLight: '#2352b8',
    cardBorderDark: 'rgba(147, 197, 253, 0.28)',
    cardBorderLight: 'rgba(44, 88, 184, 0.28)',
    cardGlowDark:
      '0 24px 68px rgba(4, 8, 22, 0.62), 0 0 42px rgba(59, 130, 246, 0.14), inset 0 1px 0 rgba(147, 197, 253, 0.24)',
    cardGlowLight:
      '0 20px 54px rgba(24, 34, 62, 0.09), 0 0 28px rgba(44, 88, 184, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.85)',
    stageAuraDark:
      'radial-gradient(ellipse 68% 66% at 50% 48%, rgba(56, 132, 255, 0.32) 0%, rgba(30, 74, 178, 0.14) 52%, transparent 80%)',
    stageAuraLight:
      'radial-gradient(ellipse 68% 66% at 50% 48%, rgba(56, 114, 214, 0.16) 0%, rgba(186, 152, 88, 0.08) 54%, transparent 80%)',
    iconBgDark: 'linear-gradient(145deg, rgba(59, 130, 246, 0.38) 0%, rgba(22, 56, 130, 0.68) 100%)',
    iconBgLight: 'linear-gradient(145deg, rgba(44, 88, 184, 0.18) 0%, rgba(44, 88, 184, 0.08) 100%)',
    iconBorderDark: 'rgba(125, 186, 255, 0.45)',
    iconBorderLight: 'rgba(35, 82, 184, 0.34)',
    iconShadowDark: '0 8px 24px rgba(59, 130, 246, 0.34)',
    orbitStrokeDark: 'rgba(130, 186, 255, 0.42)',
    orbitStrokeLight: 'rgba(35, 82, 184, 0.28)',
  },
  gold: {
    accent: 'gold',
    iconType: 'spark',
    statusDotColor: '#f5c15c',
    accentColorDark: '#f8ce74',
    accentColorLight: '#9a6518',
    cardBorderDark: 'rgba(248, 206, 116, 0.32)',
    cardBorderLight: 'rgba(154, 101, 24, 0.3)',
    cardGlowDark:
      '0 24px 68px rgba(4, 8, 22, 0.62), 0 0 38px rgba(245, 193, 92, 0.12), inset 0 1px 0 rgba(248, 206, 116, 0.28)',
    cardGlowLight:
      '0 20px 54px rgba(24, 34, 62, 0.09), inset 0 1px 0 rgba(255, 255, 255, 0.85)',
    stageAuraDark:
      'radial-gradient(ellipse 68% 66% at 50% 48%, rgba(245, 193, 92, 0.26) 0%, rgba(168, 110, 24, 0.12) 52%, transparent 80%)',
    stageAuraLight:
      'radial-gradient(ellipse 68% 66% at 50% 48%, rgba(196, 146, 68, 0.18) 0%, transparent 78%)',
    iconBgDark: 'linear-gradient(145deg, rgba(245, 193, 92, 0.32) 0%, rgba(124, 78, 18, 0.62) 100%)',
    iconBgLight: 'linear-gradient(145deg, rgba(182, 132, 48, 0.18) 0%, rgba(182, 132, 48, 0.08) 100%)',
    iconBorderDark: 'rgba(248, 206, 116, 0.45)',
    iconBorderLight: 'rgba(154, 101, 24, 0.34)',
    iconShadowDark: '0 8px 24px rgba(245, 193, 92, 0.28)',
    orbitStrokeDark: 'rgba(248, 206, 116, 0.42)',
    orbitStrokeLight: 'rgba(154, 101, 24, 0.3)',
  },
};

/**
 * Resolves the cohesive visual theme per project without mutating src/data/projects.ts:
 * - Planify -> Violet accent (layers emblem)
 * - To-Do Dashboard -> Cosmic Blue accent (check emblem)
 * - Future entries -> Alternating violet / blue / gold gracefully
 */
export function resolveWorkVisualStyle(project: ProjectItem): WorkVisualStyle {
  if (project.id === 'planify') return WORK_VISUAL_STYLES.violet;
  if (project.id === 'todo-dashboard') return WORK_VISUAL_STYLES.blue;
  if (project.category === 'Web Application') return WORK_VISUAL_STYLES.violet;
  if (project.category === 'Productivity & Interface') return WORK_VISUAL_STYLES.blue;
  return WORK_VISUAL_STYLES.gold;
}
