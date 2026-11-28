import React, { useMemo, useState } from 'react';
import { EditorialReveal } from '../components/EditorialReveal';
import { EXPERIENCE_DATA } from '../data/experience';
import { TimelineKind } from '../types/portfolio';

const TIMELINE_FILTERS: Array<'ALL' | TimelineKind> = [
  'ALL',
  'Education',
  'Academic Activity',
  'Organization',
  'Experience',
];

export const ExperienceSection: React.FC = () => {
  const [selectedKind, setSelectedKind] = useState<'ALL' | TimelineKind>('ALL');

  const entries = useMemo(() => {
    if (selectedKind === 'ALL') return EXPERIENCE_DATA;
    return EXPERIENCE_DATA.filter((entry) => entry.kind === selectedKind);
  }, [selectedKind]);

  return (
    <section
      aria-label="Journey — Orbital Timeline"
      className="mx-auto min-h-[100dvh] w-full max-w-7xl px-5 pb-16 pt-28 sm:px-9 sm:pt-32 lg:px-14"
    >
      {/* Editorial Section Header */}
      <EditorialReveal immediate>
        <div className="hairline-b pb-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono-tech text-[11px] tracking-[0.26em] text-[var(--solar-gold)] uppercase">
                05 — JOURNEY / ORBITAL TIMELINE
              </p>
              <h1 className="font-display mt-4 text-[clamp(2.2rem,5vw,4.3rem)] leading-[1.02] font-medium tracking-[-0.03em] text-[var(--text-primary)]">
                Learning path &amp;{' '}
                <span className="font-editorial font-normal italic text-[var(--solar-gold)]">
                  trajectory.
                </span>
              </h1>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
              Chronological milestones structured strictly for verified academic and learning
              records—editable in{' '}
              <span className="font-mono-tech text-xs text-[var(--text-primary)]">
                src/data/experience.ts
              </span>
              .
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Filter journey by category"
              className="flex flex-wrap items-center gap-2"
            >
              {TIMELINE_FILTERS.map((kind) => {
                const active = selectedKind === kind;
                return (
                  <button
                    key={kind}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedKind(kind)}
                    className={`font-mono-tech cursor-pointer border px-4 py-2 text-[11px] tracking-[0.16em] uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] ${
                      active
                        ? 'border-[var(--solar-gold)] bg-[var(--solar-soft)] text-[var(--text-primary)]'
                        : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {kind}
                  </button>
                );
              })}
            </div>

            <span
              aria-live="polite"
              data-testid="experience-count"
              className="font-mono-tech text-[11px] tracking-[0.2em] text-[var(--text-muted)] uppercase"
            >
              {String(entries.length).padStart(2, '0')}{' '}
              {entries.length === 1 ? 'MILESTONE' : 'MILESTONES'}
            </span>
          </div>
        </div>
      </EditorialReveal>

      {/* Orbital Chronological Trajectory */}
      {entries.length === 0 ? (
        <div
          role="status"
          data-testid="experience-empty-state"
          className="cosmic-glass mt-14 border border-[var(--border-subtle)] px-6 py-12 sm:px-10 sm:py-16"
        >
          <p className="font-mono-tech text-[10px] tracking-[0.24em] text-[var(--solar-gold)] uppercase">
            00 — NO MATCHING MILESTONES
          </p>
          <h2 className="font-display mt-3 text-xl font-medium tracking-[-0.02em] text-[var(--text-primary)] sm:text-2xl">
            No records filed under{' '}
            <span className="font-editorial font-normal italic text-[var(--solar-gold)]">
              {selectedKind}.
            </span>
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            There are currently no verified entries in this category. Select another filter or
            return to the full orbital timeline.
          </p>
          {selectedKind !== 'ALL' && (
            <button
              type="button"
              onClick={() => setSelectedKind('ALL')}
              className="font-mono-tech mt-6 inline-flex cursor-pointer items-center border border-[var(--border-strong)] px-4 py-2 text-[10px] tracking-[0.2em] text-[var(--text-primary)] uppercase transition-colors hover:border-[var(--solar-gold)] hover:text-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
            >
              SHOW ALL MILESTONES
            </button>
          )}
        </div>
      ) : (
        <div className="relative mt-14 lg:mt-16">
          {/* Orbital trajectory vertical arc line */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-[13px] top-4 w-px sm:left-[17px]"
            style={{
              background:
                'linear-gradient(to bottom, var(--solar-line) 0%, var(--border-strong) 45%, var(--border-subtle) 100%)',
            }}
          />

          <ol className="space-y-14 lg:space-y-16">
            {entries.map((entry, idx) => (
              <EditorialReveal key={entry.id} immediate={idx < 2} delay={idx < 2 ? idx * 0.05 : 0.03}>
                <li className="relative pl-11 sm:pl-16">
                  {/* Orbital station marker node */}
                  <span
                    aria-hidden="true"
                    className="cosmic-glass theme-transition absolute left-0 top-1 flex h-7 w-7 items-center justify-center rounded-full border border-[var(--solar-line)] sm:h-9 sm:w-9"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--solar-gold)] shadow-[0_0_12px_rgba(255,184,77,0.65)]" />
                  </span>

                  <div
                    className={`grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10 ${
                      idx < entries.length - 1 ? 'hairline-b pb-12' : 'pb-4'
                    }`}
                  >
                    {/* Left metadata column */}
                    <div className="lg:col-span-4">
                      <div className="flex items-center gap-3">
                        <span className="font-mono-tech text-xs tracking-[0.22em] text-[var(--solar-gold)]">
                          ORB-{entry.number}
                        </span>
                        <span className="font-mono-tech border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 px-2.5 py-0.5 text-[10px] tracking-[0.18em] text-[var(--text-secondary)] uppercase">
                          {entry.kind}
                        </span>
                      </div>

                      <p className="font-mono-tech mt-3 text-xs tracking-[0.14em] text-[var(--text-primary)]">
                        {entry.period}
                      </p>
                      <p className="mt-1 text-xs text-[var(--text-muted)]">{entry.location}</p>
                    </div>

                    {/* Right narrative column */}
                    <div className="lg:col-span-8">
                      <h2 className="font-display text-xl font-medium tracking-[-0.02em] text-[var(--text-primary)] sm:text-2xl">
                        {entry.title}
                      </h2>
                      <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                        {entry.organization}
                      </p>

                      <p className="mt-4 max-w-[62ch] text-sm leading-[1.8] text-[var(--text-secondary)] sm:text-[15px]">
                        {entry.summary}
                      </p>

                      <ul className="mt-5 space-y-2.5">
                        {entry.highlights.map((highlight, hIdx) => (
                          <li
                            key={hIdx}
                            className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2.5 h-px w-3 shrink-0 bg-[var(--solar-gold)]"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              </EditorialReveal>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
};
