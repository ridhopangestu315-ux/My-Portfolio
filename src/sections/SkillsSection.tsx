import React, { useMemo, useState } from 'react';
import { Info, RotateCcw } from 'lucide-react';
import { EditorialReveal } from '../components/EditorialReveal';
import { SkillConstellationCanvas } from '../components/SkillConstellationCanvas';
import { SkillsAtmosphere } from '../components/skills/SkillsAtmosphere';
import { PROFILE_DATA } from '../data/profile';
import { SKILLS_DATA } from '../data/skills';
import { ConstellationAccent, SkillCategoryId } from '../types/portfolio';

const ACCENT_DOT_CLASS: Record<ConstellationAccent, string> = {
  gold: 'bg-[var(--solar-gold)] shadow-[0_0_10px_rgba(245,193,92,0.58)]',
  blue: 'bg-[var(--accent)] shadow-[0_0_10px_rgba(120,152,255,0.58)]',
  violet: 'bg-[var(--accent-violet)] shadow-[0_0_10px_rgba(167,148,255,0.58)]',
};

const ACCENT_TEXT_CLASS: Record<ConstellationAccent, string> = {
  gold: 'text-[var(--solar-gold)]',
  blue: 'text-[var(--accent)]',
  violet: 'text-[var(--accent-violet)]',
};

export const SkillsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'ALL' | SkillCategoryId>('ALL');
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);

  const visibleCategories = useMemo(
    () =>
      activeCategory === 'ALL'
        ? SKILLS_DATA
        : SKILLS_DATA.filter((category) => category.id === activeCategory),
    [activeCategory]
  );

  const totalAllSkills = useMemo(
    () => SKILLS_DATA.reduce((sum, category) => sum + category.items.length, 0),
    []
  );

  const totalVisibleSkills = useMemo(
    () => visibleCategories.reduce((sum, category) => sum + category.items.length, 0),
    [visibleCategories]
  );

  const handleSelectCategory = (categoryId: 'ALL' | SkillCategoryId) => {
    setActiveCategory(categoryId);
    if (categoryId !== 'ALL' && selectedSkillId) {
      const targetCat = SKILLS_DATA.find((c) => c.id === categoryId);
      const stillVisible = targetCat?.items.some((item) => item.id === selectedSkillId);
      if (!stillVisible) {
        setSelectedSkillId(null);
      }
    }
  };

  const handleResetFilter = () => {
    setActiveCategory('ALL');
    setSelectedSkillId(null);
  };

  return (
    <section
      aria-label="Keahlian — Konstelasi Teknologi"
      className="relative min-h-[100dvh] w-full overflow-x-clip px-4 pb-20 pt-[76px] sm:px-8 sm:pt-24 lg:px-14 lg:pt-[94px]"
    >
      {/* Dedicated Cosmic Observatory Atmosphere for /skills */}
      <SkillsAtmosphere />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        {/* A. HERO + FULL TECHNICAL CONSTELLATION OBSERVATORY (Tanpa Panel Detail Samping) */}
        <EditorialReveal immediate>
          <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12 lg:items-center lg:gap-10">
            {/* Left 4 Columns: Editorial Intro + Subtle Learning Note */}
            <div className="flex flex-col items-start lg:col-span-4">
              <p className="font-mono-tech flex items-center gap-2.5 text-[10.5px] tracking-[0.24em] text-[var(--solar-gold)] uppercase sm:text-[11px] sm:tracking-[0.26em]">
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--solar-gold)]"
                />
                <span>KEAHLIAN TEKNIS · KONSTELASI TEKNOLOGI</span>
              </p>

              <h1 className="font-display mt-3 text-[clamp(2.2rem,4.4vw,3.65rem)] leading-[0.97] font-semibold tracking-[-0.03em] text-[var(--text-primary)] uppercase">
                <span className="block">KEAHLIAN</span>
                <span className="font-editorial block font-normal italic tracking-[0.01em] text-[var(--solar-gold)]">
                  TEKNIS.
                </span>
              </h1>

              {/* Identitas Pemilik Konsisten */}
              <div className="mt-3.5 flex flex-wrap items-baseline gap-x-3 gap-y-0.5 border-l border-[var(--solar-line)] pl-3.5">
                <p className="font-editorial text-xl tracking-[0.02em] text-[var(--text-primary)] sm:text-2xl">
                  {PROFILE_DATA.ownerName}
                </p>
                <span className="font-mono-tech text-[9.5px] tracking-[0.2em] text-[var(--text-muted)] uppercase sm:text-[10px]">
                  {PROFILE_DATA.roleLabel} · ITATS
                </span>
              </div>

              <p className="mt-3.5 max-w-md text-[13px] leading-[1.72] text-[var(--text-secondary)] sm:text-sm sm:leading-[1.76]">
                Berbagai teknologi, bahasa pemrograman, tools kreatif, dan kecerdasan buatan yang
                saya pelajari dan manfaatkan untuk mengeksplorasi ide serta mengembangkan solusi
                digital.
              </p>

              {/* Subtle Golden Hairline Divider */}
              <span
                aria-hidden="true"
                className="mt-5 block h-[2px] w-12 rounded-full bg-[var(--solar-gold)]/85 shadow-[0_0_12px_rgba(245,193,92,0.45)]"
              />

              {/* Catatan Jujur Proses Belajar — Understated Editorial Glass Card */}
              <div
                data-testid="skills-learning-note"
                className="cosmic-glass mt-5 w-full rounded-xl border border-[var(--border-subtle)] border-l-2 border-l-[var(--solar-gold)]/75 px-4 py-3.5 shadow-[var(--shadow-subtle)]"
              >
                <div className="flex items-center gap-2">
                  <Info
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 text-[var(--solar-gold)]"
                  />
                  <h2 className="font-mono-tech text-[10px] font-medium tracking-[0.2em] text-[var(--solar-gold)] uppercase">
                    MASIH DALAM PROSES BELAJAR
                  </h2>
                </div>
                <p className="mt-2 text-xs leading-[1.72] text-[var(--text-secondary)]">
                  Saya masih berada dalam tahap belajar dan eksplorasi. Teknologi serta tools yang
                  tercantum merupakan hal-hal yang sedang saya pelajari, gunakan, dan terus saya
                  dalami untuk mengembangkan kemampuan di bidang Informatika, desain, dan teknologi.
                </p>
              </div>
            </div>

            {/* Right 8 Columns: Full Technical Constellation Stage Around Central Solar Core */}
            <div className="min-w-0 lg:col-span-8">
              <SkillConstellationCanvas
                activeCategory={activeCategory}
                selectedSkillId={selectedSkillId}
                onSelectSkill={setSelectedSkillId}
                onSelectCategory={handleSelectCategory}
                onResetFilter={handleResetFilter}
              />
            </div>
          </div>
        </EditorialReveal>

        {/* B. BAR FILTER KATEGORI KEAHLIAN + RESET (Rapi di Bawah Visualisasi) */}
        <EditorialReveal immediate delay={0.05} className="mt-6 lg:mt-7">
          <div className="cosmic-glass theme-transition flex flex-col gap-3 rounded-2xl border border-[var(--border-subtle)]/80 px-4 py-3.5 shadow-[var(--shadow-subtle)] lg:flex-row lg:items-center lg:justify-between lg:px-5">
            <div className="flex min-w-0 flex-col gap-2.5 lg:flex-1 lg:flex-row lg:items-center lg:gap-4">
              <div className="flex items-center justify-between gap-3 lg:shrink-0">
                <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[var(--text-muted)] uppercase">
                  KATEGORI KEAHLIAN
                </span>
                <span
                  aria-live="polite"
                  data-testid="skills-count"
                  className="font-mono-tech text-[10px] tracking-[0.18em] text-[var(--text-secondary)] uppercase lg:hidden"
                >
                  {String(totalVisibleSkills).padStart(2, '0')} TITIK ·{' '}
                  {String(visibleCategories.length).padStart(2, '0')} KLASTER
                </span>
              </div>

              <div
                role="group"
                aria-label="Filter kategori keahlian"
                data-testid="skills-category-filters"
                className="-mx-1 flex items-center gap-1.5 overflow-x-auto px-1 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden"
              >
                <button
                  type="button"
                  aria-pressed={activeCategory === 'ALL'}
                  data-filter-category="ALL"
                  onClick={() => handleSelectCategory('ALL')}
                  className={`inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[11px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] ${
                    activeCategory === 'ALL'
                      ? 'border-[var(--solar-bright)] bg-[var(--solar-bright)] text-[var(--on-solar)] shadow-[0_0_20px_rgba(245,193,92,0.3)]'
                      : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${
                      activeCategory === 'ALL' ? 'bg-[var(--on-solar)]' : 'bg-[var(--solar-gold)]'
                    }`}
                  />
                  <span>Semua</span>
                  <span className="font-mono-tech text-[9.5px] opacity-80">({totalAllSkills})</span>
                </button>

                {SKILLS_DATA.map((category) => {
                  const isActive = activeCategory === category.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      aria-pressed={isActive}
                      data-filter-category={category.id}
                      onClick={() => handleSelectCategory(category.id)}
                      className={`inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 text-[11px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] ${
                        isActive
                          ? 'border-[var(--solar-gold)] bg-[var(--solar-soft)] font-medium text-[var(--text-primary)]'
                          : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${ACCENT_DOT_CLASS[category.accent]}`}
                      />
                      <span>{category.title}</span>
                      <span className="font-mono-tech text-[9.5px] opacity-70">
                        ({category.items.length})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex shrink-0 items-center justify-between gap-3 lg:justify-end">
              <span className="font-mono-tech hidden text-[10px] tracking-[0.18em] text-[var(--text-muted)] uppercase lg:inline">
                {String(totalVisibleSkills).padStart(2, '0')} TITIK ·{' '}
                {String(visibleCategories.length).padStart(2, '0')} KLASTER
              </span>

              <button
                type="button"
                onClick={handleResetFilter}
                data-testid="skills-reset-filter"
                disabled={activeCategory === 'ALL' && selectedSkillId === null}
                className="font-mono-tech inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-3 py-1 text-[10px] tracking-[0.16em] text-[var(--text-secondary)] uppercase transition-colors hover:border-[var(--solar-gold)] hover:text-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] disabled:cursor-default disabled:opacity-45"
              >
                <RotateCcw aria-hidden="true" className="h-3 w-3" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </EditorialReveal>

        {/* C. DIREKTORI KATEGORI KEAHLIAN (Editorial Ringkas, Tanpa Panel Detail Samping) */}
        <div className="mt-12 lg:mt-16">
          <div className="hairline-b flex flex-wrap items-end justify-between gap-4 pb-4">
            <div>
              <p className="font-mono-tech text-[10px] tracking-[0.24em] text-[var(--solar-gold)] uppercase">
                DIREKTORI KATEGORI KEAHLIAN
              </p>
              <h2 className="font-display mt-1.5 text-xl font-medium tracking-[-0.02em] text-[var(--text-primary)] sm:text-2xl">
                Teknologi &amp; tools{' '}
                <span className="font-editorial font-normal italic text-[var(--solar-gold)]">
                  dalam proses belajar.
                </span>
              </h2>
            </div>

            <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[var(--text-muted)] uppercase">
              PILIH ITEM UNTUK MENYOROT TITIK PADA KONSTELASI
            </span>
          </div>

          <div className="divide-y divide-[var(--border-subtle)]/80">
            {visibleCategories.map((category, catIdx) => (
              <EditorialReveal
                key={category.id}
                immediate={catIdx < 2}
                delay={catIdx < 2 ? catIdx * 0.04 : 0.02}
                className="grid grid-cols-1 gap-5 py-8 lg:grid-cols-12 lg:gap-10 lg:py-10"
              >
                {/* Left 4 columns: Judul & Deskripsi Kategori */}
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full ${ACCENT_DOT_CLASS[category.accent]}`}
                    />
                    <span
                      className={`font-mono-tech text-[10.5px] tracking-[0.22em] uppercase ${ACCENT_TEXT_CLASS[category.accent]}`}
                    >
                      KLASTER {category.index} · {category.items.length} TITIK
                    </span>
                  </div>

                  <h3 className="font-display mt-2.5 text-lg font-medium tracking-[-0.015em] text-[var(--text-primary)] sm:text-xl">
                    {category.title}
                  </h3>

                  <p className="mt-2 max-w-sm text-sm leading-[1.72] text-[var(--text-secondary)]">
                    {category.statement}
                  </p>
                </div>

                {/* Right 8 columns: Daftar Rapi Nama Teknologi & Deskripsi Singkat */}
                <div className="lg:col-span-8">
                  <ul className="divide-y divide-[var(--border-subtle)]/75 border-t border-[var(--border-subtle)]/75 lg:border-t-0">
                    {category.items.map((skill) => {
                      const isHighlighted = selectedSkillId === skill.id;
                      return (
                        <li key={skill.id}>
                          <button
                            type="button"
                            aria-pressed={isHighlighted}
                            data-directory-skill={skill.id}
                            onClick={() =>
                              setSelectedSkillId(isHighlighted ? null : skill.id)
                            }
                            className={`group flex w-full cursor-pointer flex-col items-start gap-1.5 rounded-lg px-3.5 py-3.5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] sm:flex-row sm:items-baseline sm:gap-5 ${
                              isHighlighted
                                ? 'bg-[var(--solar-soft)]/75'
                                : 'hover:bg-[var(--bg-elevated)]/55'
                            }`}
                          >
                            <span className="inline-flex shrink-0 items-center gap-2.5 sm:min-w-[195px]">
                              <span
                                aria-hidden="true"
                                className={`h-1.5 w-1.5 rounded-full transition-transform ${ACCENT_DOT_CLASS[category.accent]} ${
                                  isHighlighted ? 'scale-125' : 'group-hover:scale-125'
                                }`}
                              />
                              <span
                                className={`font-display text-base font-medium transition-colors ${
                                  isHighlighted
                                    ? 'text-[var(--solar-gold)]'
                                    : 'text-[var(--text-primary)] group-hover:text-[var(--solar-gold)]'
                                }`}
                              >
                                {skill.name}
                              </span>
                            </span>
                            <span className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13.5px]">
                              {skill.description}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
