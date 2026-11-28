import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Code2, Eye } from 'lucide-react';
import { EditorialReveal } from '../components/EditorialReveal';
import { ProjectInspectorModal } from '../components/ProjectInspectorModal';
import { PROJECTS_DATA } from '../data/projects';
import { ProjectCategory, ProjectItem } from '../types/portfolio';
import { resolveAssetUrl } from '../utils/assetUrl';

const FILTER_OPTIONS: Array<'ALL' | ProjectCategory> = [
  'ALL',
  'Web Application',
  'Productivity & Interface',
];

/**
 * Honest editorial orbital plate rendered when an authentic project screenshot
 * has not yet been provided (avoids fabricated mock UI screenshots).
 */
const ProjectVisualFrame: React.FC<{
  project: ProjectItem;
  aspectClass: string;
}> = ({ project, aspectClass }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.image && !imgFailed) {
    return (
      <img
        src={resolveAssetUrl(project.image)}
        alt={project.imageAlt}
        loading="lazy"
        decoding="async"
        onError={() => setImgFailed(true)}
        className={`${aspectClass} w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
      />
    );
  }

  return (
    <div
      className={`${aspectClass} cosmic-glass relative flex w-full flex-col justify-between overflow-hidden p-6 sm:p-9`}
    >
      {/* Architectural orbital blueprint backdrop */}
      <svg
        viewBox="0 0 640 400"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
      >
        <ellipse
          cx="320"
          cy="200"
          rx="250"
          ry="112"
          fill="none"
          stroke="var(--orbit-track)"
          strokeWidth="1"
          transform={project.number === '01' ? 'rotate(-10 320 200)' : 'rotate(12 320 200)'}
        />
        <ellipse
          cx="320"
          cy="200"
          rx="165"
          ry="74"
          fill="none"
          stroke="var(--orbit-track-soft)"
          strokeWidth="1"
          strokeDasharray="3 7"
          transform={project.number === '01' ? 'rotate(-10 320 200)' : 'rotate(12 320 200)'}
        />
        <line x1="0" y1="200" x2="640" y2="200" stroke="var(--grid-line)" strokeWidth="1" />
        <line x1="320" y1="0" x2="320" y2="400" stroke="var(--grid-line)" strokeWidth="1" />
        <circle cx="320" cy="200" r="6" fill="var(--solar-gold)" />
      </svg>

      <div className="relative z-10 flex items-center justify-between gap-4">
        <span className="font-mono-tech text-[11px] tracking-[0.24em] text-[var(--solar-gold)] uppercase">
          EXHIBIT {project.number}
        </span>
        <span className="font-mono-tech border border-[var(--solar-line)] bg-[var(--solar-soft)] px-2.5 py-1 text-[10px] tracking-[0.18em] text-[var(--text-primary)] uppercase">
          {project.status}
        </span>
      </div>

      <div className="relative z-10 my-auto max-w-md">
        <p className="font-display text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)] sm:text-3xl">
          {project.title}
        </p>
        <p className="font-mono-tech mt-2 text-[11px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
          AUTHENTIC VISUAL CAPTURE PENDING · {project.category}
        </p>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3.5">
        <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[var(--text-muted)] uppercase">
          UPDATE image IN src/data/projects.ts
        </span>
        <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[var(--solar-gold)] uppercase">
          {project.stack.slice(0, 2).join(' · ')}
        </span>
      </div>
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | ProjectCategory>('ALL');
  const [inspectedProject, setInspectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects = useMemo(() => {
    if (selectedCategory === 'ALL') return PROJECTS_DATA;
    return PROJECTS_DATA.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const renderProjectActions = (project: ProjectItem) => (
    <div className="mt-6 flex flex-wrap items-center gap-5">
      <button
        type="button"
        onClick={() => setInspectedProject(project)}
        className="group inline-flex cursor-pointer items-center gap-2 rounded-sm text-xs font-medium tracking-[0.18em] text-[var(--text-primary)] uppercase transition-colors hover:text-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
      >
        <Eye aria-hidden="true" className="h-3.5 w-3.5 text-[var(--solar-gold)]" />
        <span>INSPECT WORK</span>
      </button>

      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-sm text-xs tracking-[0.16em] text-[var(--text-secondary)] uppercase transition-colors hover:text-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
        >
          <span>VIEW PROJECT</span>
          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
        </a>
      )}

      {project.sourceUrl && (
        <a
          href={project.sourceUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-sm text-xs tracking-[0.16em] text-[var(--text-muted)] uppercase transition-colors hover:text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
        >
          <Code2 aria-hidden="true" className="h-3.5 w-3.5" />
          <span>SOURCE</span>
        </a>
      )}
    </div>
  );

  const renderPreviewButton = (project: ProjectItem, aspectClass: string) => (
    <button
      type="button"
      onClick={() => setInspectedProject(project)}
      aria-label={`Inspect ${project.title}`}
      className="relative block w-full cursor-pointer overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-left transition-colors duration-300 group-hover:border-[var(--solar-line)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
    >
      <ProjectVisualFrame project={project} aspectClass={aspectClass} />
      <span
        aria-hidden="true"
        className="cosmic-glass font-mono-tech pointer-events-none absolute bottom-3.5 right-3.5 inline-flex translate-y-1 items-center gap-1.5 border border-[var(--solar-line)] px-3 py-1.5 text-[10px] tracking-[0.2em] text-[var(--text-primary)] uppercase opacity-0 transition-[opacity,transform] duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 motion-reduce:transition-none"
      >
        <Eye className="h-3 w-3 text-[var(--solar-gold)]" />
        <span>INSPECT CASE STUDY</span>
      </span>
    </button>
  );

  const renderExhibitionPlate = (
    project: ProjectItem,
    aspectClass: string,
    layout: 'featured' | 'offset'
  ) => {
    if (layout === 'featured') {
      return (
        <article className="group grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">{renderPreviewButton(project, aspectClass)}</div>

          <div className="flex flex-col justify-between lg:col-span-4">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tech text-xs tracking-[0.24em] text-[var(--solar-gold)]">
                  {project.number} / {project.category.toUpperCase()}
                </span>
                <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                  {project.status}
                </span>
              </div>

              <h2 className="font-display mt-4 text-2xl leading-[1.15] font-medium tracking-[-0.02em] text-[var(--text-primary)] sm:text-3xl">
                {project.title}
              </h2>

              <p className="mt-4 text-sm leading-[1.78] text-[var(--text-secondary)]">
                {project.summary}
              </p>

              <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tech text-[11px] text-[var(--text-muted)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {renderProjectActions(project)}
          </div>
        </article>
      );
    }

    return (
      <article className="group grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="order-2 lg:order-1 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-tech text-xs tracking-[0.24em] text-[var(--solar-gold)]">
              {project.number} / {project.category.toUpperCase()}
            </span>
            <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
              {project.status}
            </span>
          </div>

          <h2 className="font-display mt-4 text-2xl leading-[1.16] font-medium tracking-[-0.02em] text-[var(--text-primary)] sm:text-[1.85rem]">
            {project.title}
          </h2>

          <p className="mt-4 max-w-md text-sm leading-[1.78] text-[var(--text-secondary)]">
            {project.summary}
          </p>

          <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono-tech text-[11px] text-[var(--text-muted)]"
              >
                {tech}
              </span>
            ))}
          </div>

          {renderProjectActions(project)}
        </div>

        <div className="order-1 lg:order-2 lg:col-span-7">
          {renderPreviewButton(project, aspectClass)}
        </div>
      </article>
    );
  };

  return (
    <section
      aria-label="Works"
      className="mx-auto min-h-[100dvh] w-full max-w-7xl px-5 pb-16 pt-28 sm:px-9 sm:pt-32 lg:px-14"
    >
      {/* Exhibition Header */}
      <EditorialReveal immediate>
        <div className="hairline-b pb-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono-tech text-[11px] tracking-[0.26em] text-[var(--solar-gold)] uppercase">
                03 — WORKS / DIGITAL PROJECT EXHIBITION
              </p>
              <h1 className="font-display mt-4 text-[clamp(2.2rem,5vw,4.3rem)] leading-[1.02] font-medium tracking-[-0.03em] text-[var(--text-primary)]">
                Selected{' '}
                <span className="font-editorial font-normal italic text-[var(--solar-gold)]">
                  works
                </span>{' '}
                &amp; active builds.
              </h1>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
              An honest exhibition of active software builds. Update verified screenshots,
              architecture notes, and repository links inside{' '}
              <span className="font-mono-tech text-xs text-[var(--text-primary)]">
                src/data/projects.ts
              </span>
              .
            </p>
          </div>

          {/* Minimalist Category Filter + Exhibit Counter */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Filter works by category"
              className="flex flex-wrap items-center gap-2"
            >
              {FILTER_OPTIONS.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`font-mono-tech cursor-pointer border px-4 py-2 text-[11px] tracking-[0.18em] uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] ${
                      active
                        ? 'border-[var(--solar-gold)] bg-[var(--solar-soft)] text-[var(--text-primary)]'
                        : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <span
              aria-live="polite"
              data-testid="projects-count"
              className="font-mono-tech text-[11px] tracking-[0.2em] text-[var(--text-muted)] uppercase"
            >
              {String(visibleProjects.length).padStart(2, '0')}{' '}
              {visibleProjects.length === 1 ? 'EXHIBIT' : 'EXHIBITS'}
            </span>
          </div>
        </div>
      </EditorialReveal>

      {/* Asymmetric Digital Exhibition */}
      {visibleProjects.length === 0 ? (
        <div
          role="status"
          data-testid="projects-empty-state"
          className="cosmic-glass mt-14 border border-[var(--border-subtle)] px-6 py-12 sm:px-10 sm:py-16"
        >
          <p className="font-mono-tech text-[10px] tracking-[0.24em] text-[var(--solar-gold)] uppercase">
            00 — NO MATCHING EXHIBITS
          </p>
          <h2 className="font-display mt-3 text-xl font-medium tracking-[-0.02em] text-[var(--text-primary)] sm:text-2xl">
            No works recorded under{' '}
            <span className="font-editorial font-normal italic text-[var(--solar-gold)]">
              {selectedCategory}.
            </span>
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            There are currently no projects matching this filter. Select another category or return
            to the full exhibition.
          </p>
          {selectedCategory !== 'ALL' && (
            <button
              type="button"
              onClick={() => setSelectedCategory('ALL')}
              className="font-mono-tech mt-6 inline-flex cursor-pointer items-center border border-[var(--border-strong)] px-4 py-2 text-[10px] tracking-[0.2em] text-[var(--text-primary)] uppercase transition-colors hover:border-[var(--solar-gold)] hover:text-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
            >
              SHOW ALL WORKS
            </button>
          )}
        </div>
      ) : (
        <div className="mt-14 space-y-24 lg:mt-20 lg:space-y-28">
          {visibleProjects.map((project, idx) => (
            <EditorialReveal
              key={project.id}
              immediate={idx === 0}
              delay={idx === 0 ? 0.05 : 0.08}
              className={idx > 0 ? 'hairline-t pt-20' : ''}
            >
              {renderExhibitionPlate(
                project,
                idx === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]',
                idx % 2 === 0 ? 'featured' : 'offset'
              )}
            </EditorialReveal>
          ))}
        </div>
      )}

      {/* Case Study Inspector Drawer */}
      <ProjectInspectorModal
        project={inspectedProject}
        onClose={() => setInspectedProject(null)}
      />
    </section>
  );
};
