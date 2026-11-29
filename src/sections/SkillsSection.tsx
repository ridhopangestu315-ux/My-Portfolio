import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, RotateCcw, Sparkles } from 'lucide-react';
import { EditorialReveal } from '../components/EditorialReveal';
import { SkillConstellationCanvas } from '../components/SkillConstellationCanvas';
import { PROFILE_DATA } from '../data/profile';
import { SKILLS_DATA } from '../data/skills';
import { ConstellationAccent, SkillCategoryId } from '../types/portfolio';

const ACCENT_DOT_CLASS: Record<ConstellationAccent, string> = {
  gold: 'bg-[var(--solar-gold)] shadow-[0_0_10px_rgba(245,193,92,0.55)]',
  blue: 'bg-[var(--accent)] shadow-[0_0_10px_rgba(120,152,255,0.55)]',
  violet: 'bg-[var(--accent-violet)] shadow-[0_0_10px_rgba(167,148,255,0.55)]',
};

const ACCENT_TEXT_CLASS: Record<ConstellationAccent, string> = {
  gold: 'text-[var(--solar-gold)]',
  blue: 'text-[var(--accent)]',
  violet: 'text-[var(--accent-violet)]',
};

export const SkillsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'ALL' | SkillCategoryId>('ALL');
  const [selectedSkillId, setSelectedSkillId] = useState<string>(SKILLS_DATA[0].items[0].id);

  const visibleCategories = useMemo(
    () =>
      activeCategory === 'ALL'
        ? SKILLS_DATA
        : SKILLS_DATA.filter((category) => category.id === activeCategory),
    [activeCategory]
  );

  const visibleFlatNodes = useMemo(
    () =>
      visibleCategories.flatMap((category) =>
        category.items.map((skill) => ({ category, skill }))
      ),
    [visibleCategories]
  );

  const totalAllSkills = useMemo(
    () => SKILLS_DATA.reduce((sum, category) => sum + category.items.length, 0),
    []
  );

  const totalVisibleSkills = visibleFlatNodes.length;

  // Ensure selected skill always resolves cleanly to a visible node
  const selectedIndex = useMemo(() => {
    const idx = visibleFlatNodes.findIndex((entry) => entry.skill.id === selectedSkillId);
    return idx >= 0 ? idx : 0;
  }, [visibleFlatNodes, selectedSkillId]);

  const currentSelection = visibleFlatNodes[selectedIndex] ?? visibleFlatNodes[0];

  const handleSelectCategory = (categoryId: 'ALL' | SkillCategoryId) => {
    setActiveCategory(categoryId);
    if (categoryId !== 'ALL') {
      const targetCat = SKILLS_DATA.find((c) => c.id === categoryId);
      if (targetCat && targetCat.items.length > 0) {
        const stillInside = targetCat.items.some((item) => item.id === selectedSkillId);
        if (!stillInside) {
          setSelectedSkillId(targetCat.items[0].id);
        }
      }
    }
  };

  const handleResetFilter = () => {
    setActiveCategory('ALL');
  };

  const handleStepSelection = (direction: -1 | 1) => {
    if (visibleFlatNodes.length === 0) return;
    const nextIdx = (selectedIndex + direction + visibleFlatNodes.length) % visibleFlatNodes.length;
    setSelectedSkillId(visibleFlatNodes[nextIdx].skill.id);
  };

  const currentCategory = currentSelection.category;
  const currentSkill = currentSelection.skill;

  return (
    <section
      aria-label="Keahlian — Konstelasi Teknologi"
      className="mx-auto min-h-[100dvh] w-full max-w-7xl px-4 pb-16 pt-[76px] sm:px-8 sm:pt-24 lg:px-14 lg:pt-[92px]"
    >
      {/* A. HERO SECTION — Konsisten dengan identitas visual Beranda & Tentang Saya */}
      <EditorialReveal immediate>
        <div className="hairline-b pb-5 sm:pb-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end lg:gap-6">
            <div>
              <p className="font-mono-tech flex items-center gap-2.5 text-[10.5px] tracking-[0.24em] text-[var(--solar-gold)] uppercase sm:text-[11px] sm:tracking-[0.26em]">
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--solar-gold)]"
                />
                <span>04 — KEAHLIAN · KONSTELASI TEKNOLOGI</span>
              </p>

              <h1 className="font-display mt-2.5 text-[clamp(2rem,4.4vw,3.6rem)] leading-[0.98] font-semibold tracking-[-0.03em] text-[var(--text-primary)] uppercase sm:mt-3">
                KEAHLIAN{' '}
                <span className="font-editorial font-normal italic tracking-[0.01em] text-[var(--solar-gold)]">
                  TEKNIS.
                </span>
              </h1>

              {/* Identitas Pemilik Konsisten */}
              <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-0.5 border-l border-[var(--solar-line)] pl-3.5">
                <p className="font-editorial text-lg tracking-[0.02em] text-[var(--text-primary)] sm:text-xl">
                  {PROFILE_DATA.ownerName}
                </p>
                <span className="font-mono-tech text-[9.5px] tracking-[0.2em] text-[var(--text-muted)] uppercase sm:text-[10px]">
                  {PROFILE_DATA.roleLabel} · ITATS
                </span>
              </div>
            </div>

            <div className="flex flex-col items-start gap-3 lg:items-end">
              <p className="max-w-md text-[13px] leading-[1.68] text-[var(--text-secondary)] sm:text-sm sm:leading-[1.7] lg:text-right">
                Berbagai teknologi, bahasa pemrograman, tools kreatif, dan kecerdasan buatan yang
                saya pelajari dan manfaatkan untuk mengeksplorasi ide serta mengembangkan solusi
                digital.
              </p>

              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  aria-live="polite"
                  data-testid="skills-count"
                  className="font-mono-tech rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass)] px-3 py-1 text-[10px] tracking-[0.2em] text-[var(--text-secondary)] uppercase"
                >
                  {String(totalVisibleSkills).padStart(2, '0')} TITIK ·{' '}
                  {String(visibleCategories.length).padStart(2, '0')} KLASTER
                </span>

                {activeCategory !== 'ALL' && (
                  <button
                    type="button"
                    onClick={handleResetFilter}
                    data-testid="skills-reset-filter"
                    className="font-mono-tech inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--solar-line)] px-3 py-1 text-[10px] tracking-[0.18em] text-[var(--solar-gold)] uppercase transition-colors hover:bg-[var(--solar-soft)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
                  >
                    <RotateCcw aria-hidden="true" className="h-3 w-3" />
                    <span>RESET</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* B. FILTER KATEGORI (Horizontal scroll nyaman di Mobile, compact wrap di Tablet/Desktop) */}
          <div className="mt-5 w-full max-w-full">
            <div
              role="group"
              aria-label="Filter kategori keahlian"
              data-testid="skills-category-filters"
              className="-mx-1 flex items-center gap-1.5 overflow-x-auto px-1 pb-1.5 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden"
            >
              <button
                type="button"
                aria-pressed={activeCategory === 'ALL'}
                data-filter-category="ALL"
                onClick={() => handleSelectCategory('ALL')}
                className={`font-mono-tech inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-sm border px-3 py-1.5 text-[10px] tracking-[0.12em] uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] md:min-h-[34px] ${
                  activeCategory === 'ALL'
                    ? 'border-[var(--solar-gold)] bg-[var(--solar-soft)] text-[var(--text-primary)]'
                    : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span>Semua</span>
                <span className="text-[9.5px] opacity-75">({totalAllSkills})</span>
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
                    className={`font-mono-tech inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-sm border px-3 py-1.5 text-[10px] tracking-[0.12em] uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] md:min-h-[34px] ${
                      isActive
                        ? 'border-[var(--solar-gold)] bg-[var(--solar-soft)] text-[var(--text-primary)]'
                        : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${ACCENT_DOT_CLASS[category.accent]}`}
                    />
                    <span>{category.title}</span>
                    <span className="text-[9.5px] opacity-75">({category.items.length})</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </EditorialReveal>

      {/* C. TECHNICAL CONSTELLATION STAGE + GLASSMORPHIC DETAIL PANEL */}
      <EditorialReveal immediate delay={0.05} className="mt-5 lg:mt-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left 8 Columns: Interactive Star-Map Constellation */}
          <div className="min-w-0 lg:col-span-8">
            <SkillConstellationCanvas
              activeCategory={activeCategory}
              selectedSkillId={currentSkill.id}
              onSelectSkill={setSelectedSkillId}
              onSelectCategory={handleSelectCategory}
              onResetFilter={handleResetFilter}
            />
          </div>

          {/* Right 4 Columns: Glassmorphic Selected Skill Detail Panel */}
          <aside
            aria-label="Detail keahlian terpilih"
            data-testid="skill-detail-panel"
            className="cosmic-glass theme-transition flex min-w-0 flex-col justify-between rounded-lg border border-[var(--border-strong)]/80 p-5 shadow-[var(--shadow-subtle)] sm:p-6 lg:col-span-4"
          >
            <div className="min-w-0">
              {/* Panel Header & Stepper Controls */}
              <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3.5">
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 shrink-0 rounded-full ${ACCENT_DOT_CLASS[currentCategory.accent]}`}
                  />
                  <span className="font-mono-tech truncate text-[10px] tracking-[0.2em] text-[var(--text-muted)] uppercase">
                    KLASTER {currentCategory.index} · {String(selectedIndex + 1).padStart(2, '0')}/
                    {String(totalVisibleSkills).padStart(2, '0')}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleStepSelection(-1)}
                    aria-label="Titik keahlian sebelumnya"
                    title="Sebelumnya"
                    data-testid="skill-prev-node"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--solar-gold)] hover:text-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
                  >
                    <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStepSelection(1)}
                    aria-label="Titik keahlian berikutnya"
                    title="Berikutnya"
                    data-testid="skill-next-node"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--solar-gold)] hover:text-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
                  >
                    <ChevronRight aria-hidden="true" className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Animated Detail Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSkill.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-5"
                >
                  <p
                    className={`font-mono-tech text-[10px] tracking-[0.22em] uppercase ${ACCENT_TEXT_CLASS[currentCategory.accent]}`}
                  >
                    {currentCategory.title}
                  </p>

                  <h2
                    data-testid="skill-detail-title"
                    className="font-display mt-2 break-words text-2xl leading-tight font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-[26px]"
                  >
                    {currentSkill.name}
                  </h2>

                  <p
                    data-testid="skill-detail-description"
                    className="mt-3.5 text-sm leading-[1.78] text-[var(--text-secondary)]"
                  >
                    {currentSkill.description}
                  </p>

                  {currentSkill.usageNote && (
                    <div className="mt-4 flex items-start gap-2.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55 px-3.5 py-2.5">
                      <Sparkles
                        aria-hidden="true"
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-violet)]"
                      />
                      <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                        {currentSkill.usageNote}
                      </p>
                    </div>
                  )}

                  {/* Konteks Kategori */}
                  <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
                    <p className="font-mono-tech text-[9.5px] tracking-[0.22em] text-[var(--text-muted)] uppercase">
                      TENTANG KATEGORI
                    </p>
                    <p className="mt-1.5 text-xs leading-[1.7] text-[var(--text-secondary)]">
                      {currentCategory.statement}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Related Stars Inside the Same Constellation */}
            <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
              <p className="font-mono-tech text-[9.5px] tracking-[0.22em] text-[var(--text-muted)] uppercase">
                TERHUBUNG DALAM KONSTELASI ({currentCategory.items.length})
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {currentCategory.items.map((item) => {
                  const isCurrent = item.id === currentSkill.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={isCurrent}
                      onClick={() => setSelectedSkillId(item.id)}
                      className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-sm border px-2.5 py-1 text-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] ${
                        isCurrent
                          ? 'border-[var(--solar-gold)] bg-[var(--solar-soft)] font-medium text-[var(--text-primary)]'
                          : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${ACCENT_DOT_CLASS[currentCategory.accent]}`}
                      />
                      <span>{item.shortLabel ?? item.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </EditorialReveal>

      {/* D. INDEKS KONSTELASI EDITORIAL (Ringkasan Terstruktur per Kategori — Bebas Klaim Persentase) */}
      <div className="mt-12 lg:mt-16">
        <div className="hairline-b flex flex-wrap items-end justify-between gap-4 pb-4">
          <div>
            <p className="font-mono-tech text-[10px] tracking-[0.24em] text-[var(--solar-gold)] uppercase">
              DIREKTORI KATEGORI KEAHLIAN
            </p>
            <h2 className="font-display mt-1.5 text-xl font-medium tracking-[-0.02em] text-[var(--text-primary)] sm:text-2xl">
              Peta lengkap{' '}
              <span className="font-editorial font-normal italic text-[var(--solar-gold)]">
                teknologi &amp; kolaborasi.
              </span>
            </h2>
          </div>

          <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[var(--text-muted)] uppercase">
            PILIH ITEM UNTUK MENYOROT TITIK KONSTELASI
          </span>
        </div>

        <div className="divide-y divide-[var(--border-subtle)]">
          {visibleCategories.map((category, catIdx) => (
            <EditorialReveal
              key={category.id}
              immediate={catIdx < 2}
              delay={catIdx < 2 ? catIdx * 0.04 : 0.02}
              className="grid grid-cols-1 gap-5 py-8 lg:grid-cols-12 lg:gap-10 lg:py-10"
            >
              {/* Left 4 columns: Category Index, Title & Factual Statement */}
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

                <p className="mt-2 max-w-sm text-sm leading-[1.7] text-[var(--text-secondary)]">
                  {category.statement}
                </p>
              </div>

              {/* Right 8 columns: Clean Selectable Constellation Nodes (Zero Bars / Zero Percentages) */}
              <div className="lg:col-span-8">
                <ul className="divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)] lg:border-t-0">
                  {category.items.map((skill) => {
                    const isSelected = currentSkill.id === skill.id;
                    return (
                      <li key={skill.id}>
                        <button
                          type="button"
                          aria-pressed={isSelected}
                          data-directory-skill={skill.id}
                          onClick={() => setSelectedSkillId(skill.id)}
                          className={`group flex w-full cursor-pointer flex-col items-start justify-between gap-1.5 rounded-sm px-3 py-3.5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] sm:flex-row sm:items-center sm:gap-6 ${
                            isSelected
                              ? 'bg-[var(--solar-soft)]/70'
                              : 'hover:bg-[var(--bg-elevated)]/65'
                          }`}
                        >
                          <div className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                            <span className="inline-flex shrink-0 items-center gap-2.5">
                              <span
                                aria-hidden="true"
                                className={`h-1.5 w-1.5 rounded-full transition-transform ${ACCENT_DOT_CLASS[category.accent]} ${
                                  isSelected ? 'scale-125' : 'group-hover:scale-125'
                                }`}
                              />
                              <span
                                className={`font-display text-base font-medium transition-colors ${
                                  isSelected
                                    ? 'text-[var(--solar-gold)]'
                                    : 'text-[var(--text-primary)] group-hover:text-[var(--solar-gold)]'
                                }`}
                              >
                                {skill.name}
                              </span>
                            </span>
                            <span className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]">
                              {skill.description}
                            </span>
                          </div>

                          <span
                            className={`font-mono-tech shrink-0 text-[9.5px] tracking-[0.18em] uppercase ${
                              isSelected
                                ? 'text-[var(--solar-gold)]'
                                : 'text-[var(--text-muted)] group-hover:text-[var(--text-primary)]'
                            }`}
                          >
                            {isSelected ? 'TERPILIH' : 'LIHAT DETAIL'}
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
    </section>
  );
};
