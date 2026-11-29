import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Layers, RotateCcw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { EditorialReveal } from '../components/EditorialReveal';
import { ProjectInspectorModal } from '../components/ProjectInspectorModal';
import { ProjectExhibitionCard } from '../components/works/ProjectExhibitionCard';
import { WorksAtmosphere } from '../components/works/WorksAtmosphere';
import { useTheme } from '../context/ThemeContext';
import { NAV_STATIONS } from '../data/navigation';
import { PROJECTS_DATA } from '../data/projects';
import { ProjectCategory, ProjectItem } from '../types/portfolio';

type FilterValue = 'ALL' | ProjectCategory;

export const ProjectsSection: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState<FilterValue>('ALL');
  const [inspectedProject, setInspectedProject] = useState<ProjectItem | null>(null);

  // Build filter pills strictly from categories that actually exist in PROJECTS_DATA (no zero-count pills)
  const filterOptions = useMemo(() => {
    const counts = new Map<ProjectCategory, number>();
    for (const item of PROJECTS_DATA) {
      counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
    }

    const categories: Array<{ value: FilterValue; label: string; count: number }> = [
      { value: 'ALL', label: 'Semua', count: PROJECTS_DATA.length },
    ];

    counts.forEach((count, category) => {
      if (count > 0) {
        categories.push({ value: category, label: category, count });
      }
    });

    return categories;
  }, []);

  const visibleProjects = useMemo(() => {
    if (selectedCategory === 'ALL') return PROJECTS_DATA;
    return PROJECTS_DATA.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  const prevStation = NAV_STATIONS.find((s) => s.id === 'about');
  const nextStation = NAV_STATIONS.find((s) => s.id === 'skills');

  return (
    <section
      aria-label="Karya"
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-x-clip px-5 pb-20 pt-24 sm:px-9 sm:pt-28 lg:px-14 lg:pb-24 lg:pt-28"
    >
      {/* Dedicated Cosmic Project Exhibition Background */}
      <WorksAtmosphere />

      {/* Main Two-Area Cosmic Exhibition Stage */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl py-3 lg:py-4">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-12">
          {/* LEFT AREA: Editorial Intro, Luminous Orbital Divider & Data-Driven Category Filters */}
          <EditorialReveal immediate className="lg:col-span-4 lg:pt-3">
            <div>
              {/* Eyebrow */}
              <p className="font-mono-tech flex items-center gap-2 text-[11px] tracking-[0.28em] text-[var(--solar-gold)] uppercase">
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--solar-gold)] shadow-[0_0_8px_var(--solar-gold)]"
                />
                <span>KARYA SAYA</span>
              </p>

              {/* Editorial Display Headline */}
              <h1 className="font-editorial mt-3 text-[clamp(3rem,6.2vw,4.75rem)] leading-[0.96] font-normal italic tracking-[0.01em] text-[var(--text-primary)]">
                KARYA
                <span className="text-[var(--solar-gold)] not-italic">.</span>
              </h1>

              {/* Authentic Intro Copy */}
              <p className="mt-5 max-w-sm text-[15px] leading-[1.78] text-[var(--text-secondary)]">
                Beberapa hasil eksplorasi, latihan, dan proyek yang saya kerjakan selama proses
                belajar.
              </p>

              {/* Decorative Luminous Orbital Divider with Star Flare */}
              <div
                aria-hidden="true"
                className="relative my-7 flex max-w-[290px] items-center"
              >
                <span
                  className="h-px flex-1"
                  style={{
                    background: isDark
                      ? 'linear-gradient(90deg, rgba(248, 206, 116, 0.08) 0%, rgba(248, 206, 116, 0.72) 100%)'
                      : 'linear-gradient(90deg, rgba(154, 101, 24, 0.08) 0%, rgba(154, 101, 24, 0.6) 100%)',
                  }}
                />
                <span className="relative mx-2.5 flex h-3 w-3 items-center justify-center">
                  <span
                    className="absolute inset-0 rounded-full blur-[4px]"
                    style={{ backgroundColor: 'var(--solar-gold)', opacity: isDark ? 0.72 : 0.36 }}
                  />
                  <span className="relative h-2 w-2 rotate-45 bg-[var(--solar-bright)]" />
                </span>
                <span
                  className="h-px flex-1"
                  style={{
                    background: isDark
                      ? 'linear-gradient(90deg, rgba(248, 206, 116, 0.72) 0%, rgba(248, 206, 116, 0.08) 100%)'
                      : 'linear-gradient(90deg, rgba(154, 101, 24, 0.6) 0%, rgba(154, 101, 24, 0.08) 100%)',
                  }}
                />
              </div>

              {/* Category Filter Header + Live Result Counter */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Layers aria-hidden="true" className="h-4 w-4 text-[var(--solar-gold)]" />
                  <h2 className="font-display text-sm font-semibold tracking-[0.02em] text-[var(--text-primary)]">
                    Kategori
                  </h2>
                </div>

                <span
                  aria-live="polite"
                  data-testid="projects-count"
                  className="font-mono-tech text-[10.5px] tracking-[0.2em] text-[var(--text-muted)] uppercase"
                >
                  {String(visibleProjects.length).padStart(2, '0')} KARYA
                </span>
              </div>

              {/* Rounded Glass Pill Filters (Strictly Actual Data Categories) */}
              <div
                role="group"
                aria-label="Filter proyek berdasarkan kategori"
                className="mt-4 flex flex-wrap items-center gap-2.5"
              >
                {filterOptions.map((option) => {
                  const isActive = selectedCategory === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={isActive}
                      data-works-filter={option.value}
                      onClick={() => setSelectedCategory(option.value)}
                      className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] ${
                        isActive
                          ? 'border-[var(--solar-bright)] bg-[var(--solar-bright)] font-semibold text-[var(--on-solar)] shadow-[0_0_24px_rgba(245,193,92,0.34)]'
                          : isDark
                            ? 'border-white/14 bg-[#0d1633]/72 text-[var(--text-secondary)] backdrop-blur-md hover:border-[var(--solar-line)] hover:text-[var(--text-primary)]'
                            : 'border-[var(--border-strong)] bg-white/76 text-[var(--text-secondary)] backdrop-blur-md hover:border-[var(--solar-gold)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <span>{option.label}</span>
                      <span
                        className={`font-mono-tech text-[10.5px] ${
                          isActive ? 'text-[var(--on-solar)]/80' : 'text-[var(--text-muted)]'
                        }`}
                      >
                        ({option.count})
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Quick Reset Pill when a specific category is active */}
              {selectedCategory !== 'ALL' && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory('ALL')}
                  data-testid="works-reset-filter"
                  className="font-mono-tech mt-3.5 inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full px-2.5 text-[10.5px] tracking-[0.18em] text-[var(--solar-gold)] uppercase transition-opacity hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
                >
                  <RotateCcw aria-hidden="true" className="h-3 w-3" />
                  <span>Reset Filter</span>
                </button>
              )}
            </div>
          </EditorialReveal>

          {/* RIGHT AREA: Large Cosmic Exhibition Project Cards */}
          <div className="lg:col-span-8">
            {visibleProjects.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                role="status"
                data-testid="projects-empty-state"
                className={`rounded-[24px] border px-6 py-12 backdrop-blur-xl sm:px-10 sm:py-16 ${
                  isDark
                    ? 'border-white/14 bg-[#0b132b]/78'
                    : 'border-[var(--border-strong)] bg-[#fdfaf3]/88'
                }`}
              >
                <p className="font-mono-tech text-[10.5px] tracking-[0.24em] text-[var(--solar-gold)] uppercase">
                  00 — TIDAK ADA KARYA YANG COCOK
                </p>
                <h2 className="font-display mt-3 text-xl font-medium tracking-[-0.02em] text-[var(--text-primary)] sm:text-2xl">
                  Belum ada proyek pada kategori{' '}
                  <span className="font-editorial font-normal italic text-[var(--solar-gold)]">
                    {selectedCategory}.
                  </span>
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
                  Saat ini belum ada karya yang sesuai dengan filter tersebut. Pilih kategori lain
                  atau tampilkan seluruh proyek yang tersedia.
                </p>
                {selectedCategory !== 'ALL' && (
                  <button
                    type="button"
                    onClick={() => setSelectedCategory('ALL')}
                    className="font-mono-tech mt-6 inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border border-[var(--solar-line)] bg-[var(--solar-soft)] px-5 py-2 text-[11px] tracking-[0.18em] text-[var(--text-primary)] uppercase transition-colors hover:border-[var(--solar-gold)] hover:text-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
                  >
                    <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>Tampilkan Semua Karya</span>
                  </button>
                )}
              </motion.div>
            ) : (
              <div
                data-testid="projects-showcase-grid"
                className={`grid grid-cols-1 gap-6 xl:gap-7 ${
                  visibleProjects.length === 1 ? 'md:max-w-xl' : 'md:grid-cols-2'
                }`}
              >
                <AnimatePresence mode="popLayout">
                  {visibleProjects.map((project, idx) => (
                    <ProjectExhibitionCard
                      key={project.id}
                      project={project}
                      index={idx}
                      onInspect={setInspectedProject}
                    />
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Orbital Station Pager Matching Visual Master Reference (Prev / Position Dots / Next) */}
      <nav
        aria-label="Navigasi stasiun Karya"
        data-testid="works-bottom-nav"
        className={`relative z-10 mx-auto mt-10 flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 border-t pt-5 ${
          isDark ? 'border-white/12' : 'border-[var(--border-subtle)]'
        }`}
      >
        {prevStation && (
          <button
            type="button"
            onClick={() => navigate(prevStation.path)}
            data-testid="works-nav-prev"
            className="group inline-flex min-h-[40px] cursor-pointer items-center gap-2.5 rounded-full px-2 py-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
          >
            <ArrowLeft
              aria-hidden="true"
              className="h-4 w-4 text-[var(--solar-gold)] transition-transform duration-200 group-hover:-translate-x-1"
            />
            <span>Ke Tentang Saya</span>
          </button>
        )}

        {/* Center Orbital Position Indicator Dots (01–06, active 03 Karya) */}
        <div
          aria-label="Posisi stasiun: 03 Karya dari 06 stasiun"
          className="order-3 flex w-full items-center justify-center gap-2.5 sm:order-none sm:w-auto"
        >
          {NAV_STATIONS.map((station) => {
            const isCurrent = station.id === 'works';
            return (
              <button
                key={station.id}
                type="button"
                onClick={() => navigate(station.path)}
                aria-label={`${station.index} ${station.label}`}
                aria-current={isCurrent ? 'page' : undefined}
                title={`${station.index} ${station.label}`}
                className="group flex h-7 w-7 cursor-pointer items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
              >
                <span
                  aria-hidden="true"
                  className={`block rounded-full transition-all duration-200 ${
                    isCurrent
                      ? 'h-2.5 w-2.5 bg-[var(--solar-bright)] shadow-[0_0_12px_var(--solar-gold)]'
                      : isDark
                        ? 'h-1.5 w-1.5 bg-white/30 group-hover:bg-[var(--solar-gold)]'
                        : 'h-1.5 w-1.5 bg-[var(--text-muted)]/45 group-hover:bg-[var(--solar-gold)]'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {nextStation && (
          <button
            type="button"
            onClick={() => navigate(nextStation.path)}
            data-testid="works-nav-next"
            className="group inline-flex min-h-[40px] cursor-pointer items-center gap-2.5 rounded-full px-2 py-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
          >
            <span>Ke Keahlian</span>
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 text-[var(--solar-gold)] transition-transform duration-200 group-hover:translate-x-1"
            />
          </button>
        )}
      </nav>

      {/* Accessible Cosmic Project Inspector Drawer */}
      <ProjectInspectorModal
        project={inspectedProject}
        onClose={() => setInspectedProject(null)}
      />
    </section>
  );
};
