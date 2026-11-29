import React, { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { EditorialReveal } from '../components/EditorialReveal';
import { JourneyOrbitalMap } from '../components/JourneyOrbitalMap';
import { EXPERIENCE_DATA } from '../data/experience';
import { PROFILE_DATA } from '../data/profile';
import { ConstellationAccent, JourneyPhaseStatus, TimelineKind } from '../types/portfolio';

const TIMELINE_FILTERS: Array<'ALL' | TimelineKind> = [
  'ALL',
  'Perjalanan Akademik',
  'Proses Belajar',
  'Eksplorasi',
  'Sedang Berlangsung',
  'Rencana Berikutnya',
];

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

const PHASE_BADGE_TEXT: Record<JourneyPhaseStatus, string> = {
  recorded: 'RIWAYAT DIKETAHUI',
  ongoing: 'SEDANG BERLANGSUNG',
  upcoming: 'ASPIRASI MASA DEPAN',
};

export const ExperienceSection: React.FC = () => {
  const [selectedKind, setSelectedKind] = useState<'ALL' | TimelineKind>('ALL');
  const [selectedId, setSelectedId] = useState<string>(EXPERIENCE_DATA[0].id);

  const entries = useMemo(() => {
    if (selectedKind === 'ALL') return EXPERIENCE_DATA;
    return EXPERIENCE_DATA.filter((entry) => entry.kind === selectedKind);
  }, [selectedKind]);

  const activeEntryId = useMemo(() => {
    if (entries.some((item) => item.id === selectedId)) return selectedId;
    return entries[0]?.id ?? '';
  }, [entries, selectedId]);

  const countForFilter = (kind: 'ALL' | TimelineKind): number => {
    if (kind === 'ALL') return EXPERIENCE_DATA.length;
    return EXPERIENCE_DATA.filter((item) => item.kind === kind).length;
  };

  const handleSelectFilter = (kind: 'ALL' | TimelineKind) => {
    setSelectedKind(kind);
    const nextList =
      kind === 'ALL' ? EXPERIENCE_DATA : EXPERIENCE_DATA.filter((entry) => entry.kind === kind);
    if (nextList.length > 0 && !nextList.some((item) => item.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  };

  const handleResetFilter = () => {
    setSelectedKind('ALL');
  };

  return (
    <section
      aria-label="Perjalanan — Linimasa Orbital"
      className="mx-auto min-h-[100dvh] w-full max-w-7xl px-4 pb-16 pt-[76px] sm:px-8 sm:pt-24 lg:px-14 lg:pt-[92px]"
    >
      {/* A. HERO SECTION — Konsisten dengan identitas ORBIT (Beranda, Tentang Saya, Keahlian) */}
      <EditorialReveal immediate>
        <div className="hairline-b pb-6 sm:pb-7">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end lg:gap-8">
            <div>
              <p className="font-mono-tech flex items-center gap-2.5 text-[10.5px] tracking-[0.24em] text-[var(--solar-gold)] uppercase sm:text-[11px] sm:tracking-[0.26em]">
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--solar-gold)]"
                />
                <span>05 — PERJALANAN · LINIMASA ORBITAL</span>
              </p>

              <h1 className="font-display mt-3 text-[clamp(2.1rem,4.6vw,3.9rem)] leading-[0.98] font-semibold tracking-[-0.03em] text-[var(--text-primary)] uppercase">
                PERJALANAN{' '}
                <span className="font-editorial font-normal italic tracking-[0.01em] text-[var(--solar-gold)]">
                  SAYA.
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
            </div>

            <div className="flex flex-col items-start gap-4 lg:items-end">
              <p className="max-w-md text-[13px] leading-[1.72] text-[var(--text-secondary)] sm:text-sm sm:leading-[1.78] lg:text-right">
                Setiap perjalanan dimulai dari rasa ingin tahu. Inilah proses saya mengenal,
                mempelajari, dan terus mengeksplorasi dunia Informatika, teknologi, dan kreativitas
                digital.
              </p>

              {/* Legenda Status Jujur: Membedakan Riwayat, Proses Belajar, & Aspirasi */}
              <div
                aria-label="Legenda status tahapan perjalanan"
                data-testid="journey-status-legend"
                className="flex flex-wrap items-center gap-x-4 gap-y-2"
              >
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[9.5px] tracking-[0.16em] text-[var(--text-secondary)] uppercase">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[var(--solar-gold)] shadow-[0_0_8px_rgba(245,193,92,0.55)]"
                  />
                  Riwayat Akademik
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[9.5px] tracking-[0.16em] text-[var(--text-secondary)] uppercase">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[var(--accent)] shadow-[0_0_8px_rgba(120,152,255,0.55)]"
                  />
                  Proses Belajar
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[9.5px] tracking-[0.16em] text-[var(--text-secondary)] uppercase">
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 rounded-full border border-dashed border-[var(--solar-gold)]"
                  />
                  Rencana Berikutnya
                </span>
              </div>
            </div>
          </div>

          {/* Filter Tahapan Perjalanan + Counter + Reset */}
          <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="group"
              aria-label="Filter tahapan perjalanan"
              data-testid="journey-filters"
              className="-mx-1 flex items-center gap-1.5 overflow-x-auto px-1 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden"
            >
              {TIMELINE_FILTERS.map((kind) => {
                const active = selectedKind === kind;
                const count = countForFilter(kind);
                return (
                  <button
                    key={kind}
                    type="button"
                    aria-pressed={active}
                    data-journey-filter={kind}
                    onClick={() => handleSelectFilter(kind)}
                    className={`inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[11px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] md:min-h-[34px] ${
                      active
                        ? 'border-[var(--solar-bright)] bg-[var(--solar-bright)] font-medium text-[var(--on-solar)] shadow-[0_0_16px_rgba(245,193,92,0.24)]'
                        : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span>{kind === 'ALL' ? 'Semua' : kind}</span>
                    <span className="font-mono-tech text-[9.5px] opacity-75">({count})</span>
                  </button>
                );
              })}
            </div>

            <div className="flex shrink-0 items-center justify-between gap-3 lg:justify-end">
              <span
                aria-live="polite"
                data-testid="experience-count"
                className="font-mono-tech text-[10px] tracking-[0.2em] text-[var(--text-muted)] uppercase"
              >
                {String(entries.length).padStart(2, '0')} TAHAPAN
              </span>

              {selectedKind !== 'ALL' && (
                <button
                  type="button"
                  onClick={handleResetFilter}
                  data-testid="journey-reset-filter"
                  className="font-mono-tech inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 rounded-full border border-[var(--solar-line)] px-3 py-1 text-[9.5px] tracking-[0.16em] text-[var(--solar-gold)] uppercase transition-colors hover:bg-[var(--solar-soft)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
                >
                  <RotateCcw aria-hidden="true" className="h-3 w-3" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </EditorialReveal>

      {/* B. INTERACTIVE COSMIC ORBITAL TRAJECTORY MAP */}
      {entries.length > 0 && (
        <EditorialReveal immediate delay={0.04} className="mt-6 lg:mt-7">
          <JourneyOrbitalMap
            entries={entries}
            selectedId={activeEntryId}
            isFiltered={selectedKind !== 'ALL'}
            onSelect={setSelectedId}
            onResetFilter={handleResetFilter}
          />
        </EditorialReveal>
      )}

      {/* C. COSMIC JOURNEY TIMELINE LEDGER */}
      {entries.length === 0 ? (
        <div
          role="status"
          data-testid="experience-empty-state"
          className="cosmic-glass mt-10 rounded-xl border border-[var(--border-subtle)] px-6 py-10 sm:px-10 sm:py-12"
        >
          <p className="font-mono-tech text-[10px] tracking-[0.24em] text-[var(--solar-gold)] uppercase">
            00 — BELUM ADA DATA PADA TAHAP INI
          </p>
          <h2 className="font-display mt-3 text-xl font-medium tracking-[-0.02em] text-[var(--text-primary)] sm:text-2xl">
            Belum ada catatan untuk{' '}
            <span className="font-editorial font-normal italic text-[var(--solar-gold)]">
              {selectedKind}.
            </span>
          </h2>
          <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            Pilih kategori lain atau kembali melihat seluruh lintasan perjalanan.
          </p>
          <button
            type="button"
            onClick={handleResetFilter}
            className="font-mono-tech mt-5 inline-flex cursor-pointer items-center rounded-full border border-[var(--border-strong)] px-4 py-2 text-[10px] tracking-[0.2em] text-[var(--text-primary)] uppercase transition-colors hover:border-[var(--solar-gold)] hover:text-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
          >
            TAMPILKAN SEMUA TAHAPAN
          </button>
        </div>
      ) : (
        <div className="relative mt-10 lg:mt-12">
          <ol className="space-y-6 sm:space-y-8">
            {entries.map((entry, idx) => {
              const isSelected = activeEntryId === entry.id;
              const isUpcoming = entry.phase === 'upcoming';
              const isRecorded = entry.phase === 'recorded';
              const nextEntry = entries[idx + 1];
              const nextIsUpcoming = nextEntry?.phase === 'upcoming';

              return (
                <EditorialReveal
                  key={entry.id}
                  immediate={idx < 2}
                  delay={idx < 2 ? idx * 0.04 : 0.02}
                >
                  <li
                    data-journey-card={entry.id}
                    className="relative pl-10 sm:pl-14"
                  >
                    {/* Segment Garis Orbital Vertikal (Solid untuk Riwayat/Berlangsung, Putus-putus menuju Rencana Berikutnya) */}
                    {idx < entries.length - 1 && (
                      <span
                        aria-hidden="true"
                        className={`absolute left-[13px] top-8 -bottom-8 w-px sm:left-[17px] ${
                          nextIsUpcoming
                            ? 'border-l border-dashed border-[var(--solar-line)] bg-transparent'
                            : ''
                        }`}
                        style={
                          nextIsUpcoming
                            ? undefined
                            : {
                                background:
                                  'linear-gradient(to bottom, var(--solar-line) 0%, var(--border-strong) 100%)',
                              }
                        }
                      />
                    )}

                    {/* Titik Planet / Bintang Milestone pada Lintasan */}
                    <span
                      aria-hidden="true"
                      className={`cosmic-glass theme-transition absolute left-0 top-5 flex h-7 w-7 items-center justify-center rounded-full border sm:h-9 sm:w-9 ${
                        isUpcoming
                          ? 'border-dashed border-[var(--solar-line)]'
                          : isSelected
                            ? 'border-[var(--solar-gold)]'
                            : 'border-[var(--border-strong)]'
                      }`}
                    >
                      {isUpcoming ? (
                        <span className="h-2.5 w-2.5 rounded-full border border-dashed border-[var(--solar-gold)]" />
                      ) : (
                        <span
                          className={`rounded-full ${ACCENT_DOT_CLASS[entry.accent]} ${
                            isRecorded ? 'h-3 w-3' : 'h-2.5 w-2.5'
                          }`}
                        />
                      )}
                    </span>

                    {/* Panel Glassmorphism Minimal Tahapan Perjalanan */}
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedId(entry.id)}
                      className={`cosmic-glass theme-transition group block w-full cursor-pointer rounded-xl border p-5 text-left shadow-[var(--shadow-subtle)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] sm:p-6 ${
                        isUpcoming ? 'border-dashed' : ''
                      } ${
                        isSelected
                          ? 'border-[var(--solar-line)] bg-[var(--bg-elevated)]/78'
                          : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-8">
                        {/* Kolom Kiri Metadata: Nomor Orbit, Status Fase, & Periode Jujur */}
                        <div className="lg:col-span-4">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono-tech text-[11px] tracking-[0.22em] text-[var(--solar-gold)]">
                              ORB-{entry.number}
                            </span>
                            <span
                              className={`font-mono-tech rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 px-2.5 py-0.5 text-[9.5px] tracking-[0.16em] uppercase ${ACCENT_TEXT_CLASS[entry.accent]}`}
                            >
                              {entry.kind}
                            </span>
                          </div>

                          <p className="font-display mt-2.5 text-lg font-medium tracking-[-0.01em] text-[var(--text-primary)]">
                            {entry.period}
                          </p>

                          <p className="font-mono-tech mt-1 text-[9.5px] tracking-[0.18em] text-[var(--text-muted)] uppercase">
                            {PHASE_BADGE_TEXT[entry.phase]}
                          </p>

                          {entry.location && (
                            <p className="mt-1.5 text-xs text-[var(--text-muted)]">
                              {entry.location}
                            </p>
                          )}
                        </div>

                        {/* Kolom Kanan Narasi Perjalanan */}
                        <div className="min-w-0 lg:col-span-8">
                          <h2 className="font-display text-lg font-semibold tracking-[-0.015em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--solar-gold)] sm:text-xl">
                            {entry.title}
                          </h2>
                          <p className="mt-1 text-xs font-medium tracking-[0.02em] text-[var(--text-secondary)] sm:text-sm">
                            {entry.organization}
                          </p>

                          <p className="mt-3 max-w-[64ch] text-sm leading-[1.78] text-[var(--text-secondary)]">
                            {entry.summary}
                          </p>

                          <ul className="mt-4 space-y-2">
                            {entry.highlights.map((highlight, hIdx) => (
                              <li
                                key={hIdx}
                                className="flex items-start gap-2.5 text-xs leading-[1.7] text-[var(--text-secondary)] sm:text-[13.5px]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-2.5 h-px w-3 shrink-0 bg-[var(--solar-gold)]/75"
                                />
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>

                          {/* Tag Topik Ringkas */}
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {entry.tags.map((tag) => (
                              <span
                                key={tag}
                                className="font-mono-tech rounded-full border border-[var(--border-subtle)] px-2.5 py-0.5 text-[9.5px] tracking-[0.14em] text-[var(--text-muted)] uppercase"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </button>
                  </li>
                </EditorialReveal>
              );
            })}
          </ol>
        </div>
      )}
    </section>
  );
};
