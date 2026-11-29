import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Code2, Eye, Layers, Sparkles } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { ProjectItem } from '../../types/portfolio';
import { resolveAssetUrl } from '../../utils/assetUrl';
import { resolveWorkVisualStyle, WorkVisualStyle } from './workVisualTheme';

interface ProjectExhibitionCardProps {
  project: ProjectItem;
  index: number;
  onInspect: (project: ProjectItem) => void;
}

const renderProjectEmblem = (iconType: WorkVisualStyle['iconType'], className: string) => {
  switch (iconType) {
    case 'layers':
      return <Layers aria-hidden="true" className={className} />;
    case 'check':
      return <CheckCircle2 aria-hidden="true" className={className} />;
    case 'spark':
    default:
      return <Sparkles aria-hidden="true" className={className} />;
  }
};

/**
 * Honest visual showcase stage inside each Cosmic Project Exhibition card.
 * - Renders authentic screenshots when `project.image` is provided.
 * - When `project.image` is null, displays a transparent celestial orbital placeholder
 *   (strictly avoiding fabricated UI mockups or fake app screenshots).
 */
export const ProjectVisualStage: React.FC<{
  project: ProjectItem;
  styleSpec: WorkVisualStyle;
  isDark: boolean;
  compact?: boolean;
}> = ({ project, styleSpec, isDark, compact = false }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.image && !imgFailed) {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl border ${
          isDark
            ? 'border-white/10 bg-[#070d1f]'
            : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]'
        }`}
      >
        <img
          src={resolveAssetUrl(project.image)}
          alt={project.imageAlt}
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
          className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
    );
  }

  const accentColor = isDark ? styleSpec.accentColorDark : styleSpec.accentColorLight;
  const orbitStroke = isDark ? styleSpec.orbitStrokeDark : styleSpec.orbitStrokeLight;

  return (
    <div
      data-testid={`project-placeholder-stage-${project.id}`}
      className={`relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-2xl border px-4 py-3.5 text-center ${
        isDark
          ? 'border-white/10 bg-[#070d20]/82'
          : 'border-[var(--border-subtle)] bg-[#f4eee0]/88'
      }`}
    >
      {/* Ambient Violet / Cosmic Blue Exhibition Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: isDark ? styleSpec.stageAuraDark : styleSpec.stageAuraLight,
        }}
      />

      {/* Architectural Celestial Orbital Blueprint (Unmistakably Placeholder, Never Fake App UI) */}
      <svg
        viewBox="0 0 560 350"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <radialGradient id={`stage-core-${project.id}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={accentColor} stopOpacity={isDark ? '0.42' : '0.24'} />
            <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle technical crosshair */}
        <line
          x1="36"
          y1="175"
          x2="524"
          y2="175"
          stroke={isDark ? 'rgba(255,255,255,0.06)' : 'rgba(18,30,54,0.07)'}
          strokeWidth="1"
        />
        <line
          x1="280"
          y1="28"
          x2="280"
          y2="322"
          stroke={isDark ? 'rgba(255,255,255,0.06)' : 'rgba(18,30,54,0.07)'}
          strokeWidth="1"
        />

        {/* Tilted Outer & Inner Orbital Rings */}
        <ellipse
          cx="280"
          cy="175"
          rx="212"
          ry="92"
          fill="none"
          stroke={orbitStroke}
          strokeWidth="1.15"
          transform={project.number === '01' ? 'rotate(-11 280 175)' : 'rotate(11 280 175)'}
        />
        <ellipse
          cx="280"
          cy="175"
          rx="142"
          ry="62"
          fill="none"
          stroke={isDark ? 'rgba(248,206,116,0.28)' : 'rgba(154,101,24,0.24)'}
          strokeWidth="1"
          strokeDasharray="4 7"
          transform={project.number === '01' ? 'rotate(-11 280 175)' : 'rotate(11 280 175)'}
        />

        {/* Soft center aura & orbital waypoints */}
        <circle cx="280" cy="175" r="78" fill={`url(#stage-core-${project.id})`} />
        <circle
          cx={project.number === '01' ? '456' : '106'}
          cy={project.number === '01' ? '138' : '136'}
          r="4.2"
          fill={accentColor}
        />
        <circle
          cx={project.number === '01' ? '122' : '438'}
          cy={project.number === '01' ? '220' : '222'}
          r="3"
          fill="var(--solar-gold)"
        />
      </svg>

      {/* Top Row: Exhibition Code & Category */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="font-mono-tech shrink-0 text-[9.5px] tracking-[0.2em] text-[var(--text-muted)] uppercase">
          EXH · {project.number}
        </span>
        <span
          className="font-mono-tech truncate text-[9.5px] tracking-[0.16em] uppercase"
          style={{ color: accentColor }}
        >
          {project.category}
        </span>
      </div>

      {/* Central Emblem Medallion + Honest Single-Line Placeholder Notice */}
      <div className="relative z-10 my-auto flex flex-col items-center py-2">
        <span
          className={`flex items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${
            compact ? 'h-11 w-11' : 'h-12 w-12 sm:h-14 sm:w-14'
          }`}
          style={{
            background: isDark ? styleSpec.iconBgDark : styleSpec.iconBgLight,
            borderColor: isDark ? styleSpec.iconBorderDark : styleSpec.iconBorderLight,
            boxShadow: isDark ? styleSpec.iconShadowDark : 'none',
            color: accentColor,
          }}
        >
          {renderProjectEmblem(styleSpec.iconType, compact ? 'h-5 w-5' : 'h-5 w-5 sm:h-6 sm:w-6')}
        </span>

        <span
          className={`font-mono-tech mt-3 inline-flex max-w-full items-center gap-1.5 rounded-full border px-3 py-1 text-[9.5px] tracking-[0.15em] whitespace-nowrap uppercase ${
            isDark
              ? 'border-white/14 bg-[#0a1228]/86 text-[var(--text-secondary)]'
              : 'border-[var(--border-strong)] bg-white/88 text-[var(--text-secondary)]'
          }`}
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full"
            style={{ backgroundColor: styleSpec.statusDotColor }}
          />
          <span>Visual Placeholder</span>
        </span>
      </div>

      {/* Bottom Row: Honest Documentation Hint & Stage */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <span className="font-mono-tech truncate text-[9px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
          BELUM ADA SCREENSHOT
        </span>
        <span className="font-mono-tech shrink-0 text-[9px] tracking-[0.16em] text-[var(--solar-gold)] uppercase">
          {project.year}
        </span>
      </div>
    </div>
  );
};

export const ProjectExhibitionCard: React.FC<ProjectExhibitionCardProps> = ({
  project,
  index,
  onInspect,
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const styleSpec = resolveWorkVisualStyle(project);
  const accentColor = isDark ? styleSpec.accentColorDark : styleSpec.accentColorLight;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{
        opacity: 1,
        y: 0,
        transition: { duration: 0.36, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] },
      }}
      exit={{
        opacity: 0,
        scale: 0.98,
        transition: { duration: 0.16, ease: 'easeOut' },
      }}
      data-testid={`project-card-${project.id}`}
      data-project-card={project.id}
      className={`group theme-transition relative flex h-full flex-col overflow-hidden rounded-[24px] border p-5 backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-6 ${
        isDark ? 'bg-[#0b132b]/74' : 'bg-[#fdfaf3]/88'
      }`}
      style={{
        borderColor: isDark ? styleSpec.cardBorderDark : styleSpec.cardBorderLight,
        boxShadow: isDark ? styleSpec.cardGlowDark : styleSpec.cardGlowLight,
      }}
    >
      {/* Subtle Top Corner Luminous Halo on Card */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full opacity-25 blur-[56px] transition-opacity duration-300 group-hover:opacity-45"
        style={{
          background: isDark
            ? `radial-gradient(circle, ${accentColor} 0%, transparent 72%)`
            : `radial-gradient(circle, ${accentColor} 0%, transparent 76%)`,
        }}
      />

      {/* 1. Card Top Row: Status Badge + Exhibit Index */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-medium tracking-[0.02em] ${
            isDark
              ? 'border-white/14 bg-[#0c1530]/82 text-[var(--text-primary)]'
              : 'border-[var(--border-strong)] bg-white/82 text-[var(--text-primary)]'
          }`}
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full"
            style={{
              backgroundColor: styleSpec.statusDotColor,
              boxShadow: isDark ? `0 0 8px ${styleSpec.statusDotColor}` : 'none',
            }}
          />
          <span>{project.status}</span>
        </span>

        <span className="font-mono-tech text-[11px] tracking-[0.22em] text-[var(--solar-gold)] uppercase">
          EXH · {project.number}
        </span>
      </div>

      {/* 2. Clickable Visual Preview Stage */}
      <button
        type="button"
        onClick={() => onInspect(project)}
        aria-label={`Lihat detail proyek ${project.title}`}
        className="relative z-10 mt-5 block w-full cursor-pointer rounded-2xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]"
      >
        <ProjectVisualStage project={project} styleSpec={styleSpec} isDark={isDark} />
      </button>

      {/* 3. Project Identity & Description */}
      <div className="relative z-10 mt-5 flex items-start gap-3.5">
        <span
          className="mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border"
          style={{
            background: isDark ? styleSpec.iconBgDark : styleSpec.iconBgLight,
            borderColor: isDark ? styleSpec.iconBorderDark : styleSpec.iconBorderLight,
            boxShadow: isDark ? styleSpec.iconShadowDark : 'none',
            color: accentColor,
          }}
        >
          {renderProjectEmblem(styleSpec.iconType, 'h-5 w-5')}
        </span>

        <div className="min-w-0 flex-1">
          <h2 className="font-display text-xl leading-snug font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-[22px]">
            {project.title}
          </h2>
          <p className="font-mono-tech mt-0.5 text-[10.5px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
            {project.category}
          </p>
        </div>
      </div>

      <p className="relative z-10 mt-3.5 text-[13.5px] leading-[1.72] text-[var(--text-secondary)]">
        {project.summary}
      </p>

      {/* 4. Stack Tags & Inspector Action Footer */}
      <div className="relative z-10 mt-auto pt-5">
        <div className="flex flex-wrap items-center gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className={`rounded-full border px-3 py-1 text-[11px] font-medium ${
                isDark
                  ? 'border-white/12 bg-white/[0.04] text-[var(--text-secondary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]/85 text-[var(--text-secondary)]'
              }`}
            >
              {tech}
            </span>
          ))}
        </div>

        <div
          className={`mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4 ${
            isDark ? 'border-white/10' : 'border-[var(--border-subtle)]'
          }`}
        >
          <button
            type="button"
            onClick={() => onInspect(project)}
            data-testid={`inspect-project-${project.id}`}
            className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] ${
              isDark
                ? 'border-[var(--solar-line)] bg-[var(--solar-soft)]/70 text-[var(--text-primary)] hover:border-[var(--solar-gold)] hover:bg-[var(--solar-soft)] hover:text-[var(--solar-gold)]'
                : 'border-[var(--solar-line)] bg-[var(--solar-soft)] text-[var(--text-primary)] hover:border-[var(--solar-gold)] hover:text-[var(--solar-gold)]'
            }`}
          >
            <Eye aria-hidden="true" className="h-3.5 w-3.5 text-[var(--solar-gold)]" />
            <span>Detail Proyek</span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-3.5 w-3.5 text-[var(--solar-gold)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </button>

          {/* External links render strictly when authentic URLs are provided */}
          {(project.liveUrl || project.sourceUrl) && (
            <div className="flex items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-2 text-xs tracking-[0.12em] text-[var(--text-secondary)] uppercase transition-colors hover:text-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
                >
                  <span>Demo</span>
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              )}
              {project.sourceUrl && (
                <a
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-2 text-xs tracking-[0.12em] text-[var(--text-secondary)] uppercase transition-colors hover:text-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
                >
                  <Code2 aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Kode</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
};
