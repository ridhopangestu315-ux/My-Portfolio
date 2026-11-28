import React, { useMemo, useState } from 'react';
import { EditorialReveal } from '../components/EditorialReveal';
import { SKILLS_DATA } from '../data/skills';
import { SkillFocusLevel } from '../types/portfolio';

const FOCUS_FILTERS: Array<'ALL' | SkillFocusLevel> = [
  'ALL',
  'Comfortable With',
  'Currently Learning',
  'Exploring',
];

/**
 * Connected 3-node constellation glyph representing honest familiarity tier
 * (Comfortable With = 3 lit nodes, Currently Learning = 2, Exploring = 1).
 */
const ConstellationIndicator: React.FC<{ focus: SkillFocusLevel }> = ({ focus }) => {
  const litCount =
    focus === 'Comfortable With' ? 3 : focus === 'Currently Learning' ? 2 : 1;

  return (
    <span className="inline-flex items-center gap-3">
      <svg
        viewBox="0 0 42 12"
        aria-hidden="true"
        className="h-3 w-10 shrink-0"
      >
        <line
          x1="6"
          y1="6"
          x2="21"
          y2="6"
          stroke={litCount >= 2 ? 'var(--solar-line)' : 'var(--border-subtle)'}
          strokeWidth="1"
        />
        <line
          x1="21"
          y1="6"
          x2="36"
          y2="6"
          stroke={litCount >= 3 ? 'var(--solar-line)' : 'var(--border-subtle)'}
          strokeWidth="1"
        />
        {[6, 21, 36].map((cx, idx) => {
          const isLit = idx < litCount;
          return (
            <circle
              key={cx}
              cx={cx}
              cy="6"
              r={isLit ? 2.6 : 2.1}
              fill={isLit ? 'var(--solar-gold)' : 'transparent'}
              stroke={isLit ? 'var(--solar-gold)' : 'var(--border-strong)'}
              strokeWidth="1"
            />
          );
        })}
      </svg>
      <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
        {focus}
      </span>
    </span>
  );
};

export const SkillsSection: React.FC = () => {
  const [focusFilter, setFocusFilter] = useState<'ALL' | SkillFocusLevel>('ALL');

  const filteredCategories = useMemo(() => {
    return SKILLS_DATA.map((category) => ({
      ...category,
      items:
        focusFilter === 'ALL'
          ? category.items
          : category.items.filter((item) => item.focus === focusFilter),
    })).filter((category) => category.items.length > 0);
  }, [focusFilter]);

  const totalVisibleSkills = useMemo(
    () => filteredCategories.reduce((sum, category) => sum + category.items.length, 0),
    [filteredCategories]
  );

  return (
    <section
      aria-label="Skills — Technical Constellation"
      className="mx-auto min-h-[100dvh] w-full max-w-7xl px-5 pb-16 pt-28 sm:px-9 sm:pt-32 lg:px-14"
    >
      {/* Editorial Section Header */}
      <EditorialReveal immediate>
        <div className="hairline-b pb-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono-tech text-[11px] tracking-[0.26em] text-[var(--solar-gold)] uppercase">
                04 — SKILLS / TECHNICAL CONSTELLATION
              </p>
              <h1 className="font-display mt-4 text-[clamp(2.2rem,5vw,4.3rem)] leading-[1.02] font-medium tracking-[-0.03em] text-[var(--text-primary)]">
                Disciplines &amp;{' '}
                <span className="font-editorial font-normal italic text-[var(--solar-gold)]">
                  constellations.
                </span>
              </h1>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
              Mapped honestly by working familiarity rather than arbitrary percentages. Update
              categories and tiers inside{' '}
              <span className="font-mono-tech text-xs text-[var(--text-primary)]">
                src/data/skills.ts
              </span>
              .
            </p>
          </div>

          {/* Constellation Tier Filter + Counter */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Filter skills by familiarity tier"
              className="flex flex-wrap items-center gap-2"
            >
              {FOCUS_FILTERS.map((filter) => {
                const active = focusFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFocusFilter(filter)}
                    className={`font-mono-tech cursor-pointer border px-4 py-2 text-[11px] tracking-[0.16em] uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] ${
                      active
                        ? 'border-[var(--solar-gold)] bg-[var(--solar-soft)] text-[var(--text-primary)]'
                        : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>

            <span
              aria-live="polite"
              data-testid="skills-count"
              className="font-mono-tech text-[11px] tracking-[0.2em] text-[var(--text-muted)] uppercase"
            >
              {String(totalVisibleSkills).padStart(2, '0')}{' '}
              {totalVisibleSkills === 1 ? 'NODE' : 'NODES'}
            </span>
          </div>
        </div>
      </EditorialReveal>

      {/* Technical Constellation Ledger */}
      {filteredCategories.length === 0 ? (
        <div
          role="status"
          data-testid="skills-empty-state"
          className="cosmic-glass mt-14 border border-[var(--border-subtle)] px-6 py-12 sm:px-10 sm:py-16"
        >
          <p className="font-mono-tech text-[10px] tracking-[0.24em] text-[var(--solar-gold)] uppercase">
            00 — NO MATCHING NODES
          </p>
          <h2 className="font-display mt-3 text-xl font-medium tracking-[-0.02em] text-[var(--text-primary)] sm:text-2xl">
            No skills mapped under{' '}
            <span className="font-editorial font-normal italic text-[var(--solar-gold)]">
              {focusFilter}.
            </span>
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            No entries match the selected familiarity tier. Switch tiers or reset to inspect the
            full technical constellation.
          </p>
          {focusFilter !== 'ALL' && (
            <button
              type="button"
              onClick={() => setFocusFilter('ALL')}
              className="font-mono-tech mt-6 inline-flex cursor-pointer items-center border border-[var(--border-strong)] px-4 py-2 text-[10px] tracking-[0.2em] text-[var(--text-primary)] uppercase transition-colors hover:border-[var(--solar-gold)] hover:text-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
            >
              SHOW ALL SKILLS
            </button>
          )}
        </div>
      ) : (
        <div className="divide-y divide-[var(--border-subtle)]">
          {filteredCategories.map((category, catIdx) => (
            <EditorialReveal
              key={category.id}
              immediate={catIdx < 2}
              delay={catIdx < 2 ? catIdx * 0.05 : 0.03}
              className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:gap-12 lg:py-16"
            >
              {/* Left 4 columns: Constellation Cluster Index & Statement */}
              <div className="lg:col-span-4">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[var(--solar-gold)] shadow-[0_0_12px_rgba(255,184,77,0.6)]"
                  />
                  <span className="font-mono-tech text-xs tracking-[0.24em] text-[var(--solar-gold)]">
                    CLUSTER {category.index}
                  </span>
                </div>
                <h2 className="font-display mt-3 text-xl font-medium tracking-[-0.02em] text-[var(--text-primary)] sm:text-2xl">
                  {category.title}
                </h2>
                <p className="mt-3 max-w-xs text-sm leading-[1.75] text-[var(--text-secondary)]">
                  {category.statement}
                </p>
              </div>

              {/* Right 8 columns: Connected Hairline Constellation Nodes */}
              <div className="lg:col-span-8">
                <ul className="divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)] lg:border-t-0">
                  {category.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="group -mx-3 flex flex-col justify-between gap-2 rounded-sm px-3 py-4 transition-colors duration-150 hover:bg-[var(--bg-elevated)]/70 sm:flex-row sm:items-center sm:gap-6"
                    >
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                        <span className="font-display text-base font-medium text-[var(--text-primary)] transition-colors group-hover:text-[var(--solar-gold)]">
                          {skill.name}
                        </span>
                        <span className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]">
                          {skill.context}
                        </span>
                      </div>

                      <div className="shrink-0 pt-1 sm:pt-0">
                        <ConstellationIndicator focus={skill.focus} />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </EditorialReveal>
          ))}
        </div>
      )}
    </section>
  );
};
