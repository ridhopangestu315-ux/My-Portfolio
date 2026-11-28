import React from 'react';
import { EditorialReveal } from '../components/EditorialReveal';
import { PROFILE_DATA } from '../data/profile';

export const AboutSection: React.FC = () => {
  return (
    <section
      aria-label="About"
      className="mx-auto min-h-[100dvh] w-full max-w-7xl px-5 pb-16 pt-28 sm:px-9 sm:pt-32 lg:px-14"
    >
      {/* Editorial Section Header */}
      <EditorialReveal immediate>
        <div className="hairline-b pb-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono-tech text-[11px] tracking-[0.26em] text-[var(--solar-gold)] uppercase">
              02 — ABOUT / COSMIC STORYTELLING
            </p>
            <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[var(--text-muted)] uppercase">
              {PROFILE_DATA.ownerName} · {PROFILE_DATA.roleLabel}
            </span>
          </div>

          <h1 className="font-display mt-4 max-w-4xl text-[clamp(2.2rem,5vw,4.3rem)] leading-[1.03] font-medium tracking-[-0.03em] text-[var(--text-primary)]">
            A disciplined study of{' '}
            <span className="font-editorial font-normal italic text-[var(--solar-gold)]">
              informatics,
            </span>{' '}
            systems, and digital craft.
          </h1>
        </div>
      </EditorialReveal>

      {/* Main Asymmetric Editorial Spread: Left Narrative / Right Portrait Slot */}
      <div className="mt-12 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-16">
        <EditorialReveal immediate delay={0.05} className="lg:col-span-7">
          <p className="font-editorial text-2xl leading-[1.35] text-[var(--text-primary)] sm:text-3xl lg:text-[2.15rem]">
            “{PROFILE_DATA.aboutLead}”
          </p>

          <div className="mt-9 max-w-[62ch] space-y-6 text-[15px] leading-[1.82] text-[var(--text-secondary)] sm:text-base">
            {PROFILE_DATA.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Education Architectural Block */}
          <div className="hairline-t mt-12 pt-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-mono-tech text-[11px] tracking-[0.24em] text-[var(--text-muted)] uppercase">
                ACADEMIC FOUNDATION
              </span>
              <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[var(--solar-gold)]">
                {PROFILE_DATA.educationSummary.period}
              </span>
            </div>

            <h2 className="font-display mt-3 text-xl font-medium text-[var(--text-primary)] sm:text-2xl">
              {PROFILE_DATA.educationSummary.degree}
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {PROFILE_DATA.educationSummary.institution}
            </p>

            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
              {PROFILE_DATA.educationSummary.focusAreas.map((area) => (
                <span
                  key={area}
                  className="font-mono-tech text-[11px] tracking-[0.06em] text-[var(--text-secondary)]"
                >
                  — {area}
                </span>
              ))}
            </div>
          </div>
        </EditorialReveal>

        {/* Right Column: Honest Portrait Frame (never uses stock astronaut photo) */}
        <EditorialReveal immediate delay={0.1} className="lg:col-span-5">
          <figure className="lg:sticky lg:top-28">
            <div className="cosmic-glass theme-transition relative aspect-[3/4] w-full overflow-hidden border border-[var(--border-strong)]">
              {PROFILE_DATA.portrait.imageUrl ? (
                <img
                  src={PROFILE_DATA.portrait.imageUrl}
                  alt={PROFILE_DATA.portrait.caption}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="relative flex h-full w-full flex-col justify-between p-6 sm:p-8">
                  {/* Fine Celestial Registration Geometry */}
                  <svg
                    viewBox="0 0 300 400"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    <ellipse
                      cx="150"
                      cy="200"
                      rx="116"
                      ry="116"
                      fill="none"
                      stroke="var(--orbit-track)"
                      strokeWidth="1"
                      strokeDasharray="3 7"
                    />
                    <ellipse
                      cx="150"
                      cy="200"
                      rx="132"
                      ry="54"
                      fill="none"
                      stroke="var(--orbit-track-soft)"
                      strokeWidth="1"
                      transform="rotate(-24 150 200)"
                    />
                    <line
                      x1="150"
                      y1="44"
                      x2="150"
                      y2="356"
                      stroke="var(--grid-line)"
                      strokeWidth="1"
                    />
                    <line
                      x1="34"
                      y1="200"
                      x2="266"
                      y2="200"
                      stroke="var(--grid-line)"
                      strokeWidth="1"
                    />
                    {/* Solar gold corner brackets */}
                    <path d="M 18 34 L 18 18 L 34 18" fill="none" stroke="var(--solar-gold)" strokeWidth="1.2" />
                    <path d="M 266 18 L 282 18 L 282 34" fill="none" stroke="var(--solar-gold)" strokeWidth="1.2" />
                    <path d="M 18 366 L 18 382 L 34 382" fill="none" stroke="var(--solar-gold)" strokeWidth="1.2" />
                    <path d="M 266 382 L 282 382 L 282 366" fill="none" stroke="var(--solar-gold)" strokeWidth="1.2" />
                  </svg>

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[var(--solar-gold)] uppercase">
                      {PROFILE_DATA.portrait.placeholderLabel}
                    </span>
                    <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[var(--text-muted)]">
                      FIG. 01
                    </span>
                  </div>

                  <div className="relative z-10 my-auto text-center">
                    <span
                      aria-hidden="true"
                      className="mx-auto mb-4 block h-2.5 w-2.5 rounded-full bg-[var(--solar-gold)] shadow-[0_0_16px_rgba(255,184,77,0.65)]"
                    />
                    <p className="font-display text-sm font-medium tracking-[0.2em] text-[var(--text-primary)] uppercase">
                      VERIFIED PORTRAIT SLOT
                    </p>
                    <p className="font-mono-tech mx-auto mt-2 max-w-[24ch] text-[10px] leading-relaxed tracking-[0.14em] text-[var(--text-muted)]">
                      {PROFILE_DATA.portrait.aspectNote}
                    </p>
                  </div>

                  <div className="relative z-10 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                    <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--text-secondary)] uppercase">
                      {PROFILE_DATA.ownerName}
                    </span>
                    <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
                      {PROFILE_DATA.location}
                    </span>
                  </div>
                </div>
              )}
            </div>
            <figcaption className="font-mono-tech mt-3 flex items-center justify-between text-[10px] tracking-[0.18em] text-[var(--text-muted)] uppercase">
              <span>{PROFILE_DATA.portrait.caption}</span>
              <span>3:4 FRAME</span>
            </figcaption>
          </figure>
        </EditorialReveal>
      </div>

      {/* Technical & Personal Interests Ledger */}
      <EditorialReveal delay={0.1} className="hairline-t mt-20 pt-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="font-mono-tech text-[11px] tracking-[0.24em] text-[var(--solar-gold)] uppercase">
              TECHNICAL INTERESTS
            </h2>
            <ul className="mt-6 divide-y divide-[var(--border-subtle)]">
              {PROFILE_DATA.technicalInterests.map((interest, idx) => (
                <li
                  key={interest}
                  className="flex items-baseline justify-between py-3.5 text-sm text-[var(--text-primary)] sm:text-[15px]"
                >
                  <span>{interest}</span>
                  <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                    0{idx + 1}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono-tech text-[11px] tracking-[0.24em] text-[var(--text-secondary)] uppercase">
              BEYOND THE SCREEN
            </h2>
            <ul className="mt-6 divide-y divide-[var(--border-subtle)]">
              {PROFILE_DATA.personalInterests.map((interest, idx) => (
                <li
                  key={interest}
                  className="flex items-baseline justify-between py-3.5 text-sm text-[var(--text-secondary)] sm:text-[15px]"
                >
                  <span>{interest}</span>
                  <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                    0{idx + 1}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </EditorialReveal>

      {/* Personal Philosophy — Architectural 3-Column Treatise */}
      <EditorialReveal delay={0.12} className="hairline-t mt-20 pt-12">
        <p className="font-mono-tech text-[11px] tracking-[0.24em] text-[var(--solar-gold)] uppercase">
          PERSONAL PERSPECTIVE
        </p>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-0">
          {PROFILE_DATA.philosophy.map((item, idx) => (
            <article
              key={item.roman}
              className={`flex flex-col justify-between ${
                idx > 0
                  ? 'hairline-t pt-8 md:border-t-0 md:pt-0 md:border-l md:border-[var(--border-subtle)] md:pl-8'
                  : ''
              } ${idx < PROFILE_DATA.philosophy.length - 1 ? 'md:pr-8' : ''}`}
            >
              <div>
                <span className="font-editorial text-4xl italic text-[var(--solar-gold)]">
                  {item.roman}.
                </span>
                <h3 className="font-display mt-3 text-lg font-medium tracking-[-0.01em] text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.78] text-[var(--text-secondary)]">
                  {item.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </EditorialReveal>
    </section>
  );
};
