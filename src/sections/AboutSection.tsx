import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  BookOpen,
  Box,
  Code2,
  Hexagon,
  Layers,
  Mail,
  Rocket,
} from 'lucide-react';
import { AboutAtmosphere } from '../components/about/AboutAtmosphere';
import { ExplorerPortrait } from '../components/about/ExplorerPortrait';
import { ResumeNoticeModal } from '../components/about/ResumeNoticeModal';
import { OrbitalStationsRail } from '../components/OrbitalStationsRail';
import { useTheme } from '../context/ThemeContext';
import { NAV_STATIONS } from '../data/navigation';
import { PROFILE_DATA } from '../data/profile';
import { InterestIconId, NavStation, TraitIconId } from '../types/portfolio';
import { resolveAssetUrl } from '../utils/assetUrl';

interface AboutSectionProps {
  onNavigate?: (station: NavStation) => void;
  onOpenOrbit?: () => void;
}

/**
 * Custom crisp precision icon for the Detail-oriented trait matching the reference's
 * minimalist gold-line aesthetic (1.5px stroke).
 */
const PrecisionTraitIcon: React.FC<{ className?: string }> = ({ className = 'h-[18px] w-[18px]' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <circle cx="9.5" cy="9" r="2.75" />
    <path d="M4.5 18.5c0-2.6 2.2-4.5 5-4.5s5 1.9 5 4.5" />
    <circle cx="17.2" cy="11.2" r="2.6" />
    <path d="M19.1 13.1 21 15" />
  </svg>
);

/**
 * Custom crisp ringed-planet icon for MY INTERESTS matching the Visual Master Reference.
 */
const RingedPlanetIcon: React.FC<{ className?: string }> = ({ className = 'h-[18px] w-[18px]' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <circle cx="12" cy="12" r="5.5" />
    <ellipse cx="12" cy="12" rx="10.2" ry="3.4" transform="rotate(-24 12 12)" />
  </svg>
);

const renderTraitIcon = (icon: TraitIconId) => {
  switch (icon) {
    case 'rocket':
      return <Rocket aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.5} />;
    case 'layers':
      return <Layers aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.5} />;
    case 'precision':
    default:
      return <PrecisionTraitIcon className="h-[18px] w-[18px]" />;
  }
};

const renderInterestIcon = (icon: InterestIconId) => {
  switch (icon) {
    case 'code':
      return <Code2 aria-hidden="true" className="h-5 w-5" strokeWidth={1.5} />;
    case 'hexagon':
      return <Hexagon aria-hidden="true" className="h-5 w-5" strokeWidth={1.5} />;
    case 'cube':
      return <Box aria-hidden="true" className="h-5 w-5" strokeWidth={1.5} />;
    case 'pulse':
    default:
      return <Activity aria-hidden="true" className="h-5 w-5" strokeWidth={1.5} />;
  }
};

export const AboutSection: React.FC<AboutSectionProps> = ({ onNavigate, onOpenOrbit }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const about = PROFILE_DATA.aboutExplorer;
  const contactStation = NAV_STATIONS.find((s) => s.id === 'contact')!;

  const handleGoToContact = () => {
    if (onNavigate) {
      onNavigate(contactStation);
    }
  };

  // Theme-calibrated glass panel & tile surfaces (distinct Dark Space vs Warm Ivory Gallery craft)
  const panelSurfaceClass = isDark
    ? 'border-[rgba(245,193,92,0.22)] bg-[rgba(9,15,31,0.78)] shadow-[0_20px_56px_rgba(2,5,16,0.68)]'
    : 'border-[rgba(14,27,45,0.14)] bg-[rgba(251,248,241,0.88)] shadow-[0_14px_38px_rgba(14,27,45,0.08)]';

  const interestCardClass = isDark
    ? 'border-[rgba(232,230,223,0.12)] bg-[rgba(16,25,48,0.56)] hover:border-[var(--solar-line)] hover:bg-[rgba(24,36,68,0.72)]'
    : 'border-[rgba(14,27,45,0.12)] bg-[rgba(233,220,197,0.42)] hover:border-[var(--solar-line)] hover:bg-[rgba(233,220,197,0.74)]';

  return (
    <section
      aria-label="Tentang Saya — Sang Penjelajah"
      className="relative min-h-[100dvh] w-full overflow-x-clip"
    >
      {/* Dedicated Cosmic Nebula, Earth Horizon & Ambient Lighting Stage */}
      <AboutAtmosphere />

      {/* Primary Foreground Editorial Container */}
      <div className="relative z-10 mx-auto flex min-h-[100dvh] w-full max-w-[1440px] flex-col justify-between px-5 pb-8 pt-[84px] sm:px-9 sm:pt-24 lg:px-12 lg:pb-7 lg:pt-[76px] xl:pt-[84px]">
        {/* UPPER STAGE: Responsive Grid uniting Hero Copy, Orbital Portrait, Traits, and Right Stations Rail */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-0">
          {/* 1. LEFT HERO EDITORIAL COLUMN */}
          <div className="flex flex-col items-start lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:pt-1 xl:col-span-5 xl:pt-2">
            {/* Eyebrow Label */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-2.5"
            >
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--solar-gold)]"
              />
              <span className="font-mono-tech text-[11px] tracking-[0.26em] text-[var(--solar-gold)] uppercase">
                {about.eyebrow}
              </span>
            </motion.div>

            {/* Cinematic Editorial Display Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 uppercase"
            >
              <span className="font-display block text-[clamp(2.2rem,4.3vw,3.95rem)] leading-[0.94] font-bold italic tracking-[-0.02em] text-[var(--text-primary)]">
                {about.headlinePrimary}
              </span>
              <span className="font-editorial mt-0.5 block text-[clamp(2.2rem,4.45vw,4.15rem)] leading-[0.96] font-normal italic tracking-[0.01em] text-[var(--text-primary)] sm:whitespace-nowrap">
                {about.headlineSecondaryPrefix}{' '}
                <span className="text-[var(--solar-gold)]">{about.headlineSecondaryAccent}</span>
              </span>
            </motion.h1>

            {/* Full Name & Academic Identity Bar */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-l-2 border-[var(--solar-gold)] pl-3.5"
            >
              <span className="font-display text-[15px] font-semibold tracking-[0.03em] text-[var(--text-primary)] sm:text-base">
                {PROFILE_DATA.ownerName}
              </span>
              <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[var(--text-muted)] uppercase sm:text-[11px]">
                {PROFILE_DATA.roleLabel}
              </span>
            </motion.div>

            {/* Short Personal Bio */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              data-placeholder={about.isBioPlaceholder ? 'true' : undefined}
              className="mt-4 max-w-[44ch] text-[14px] leading-[1.72] text-[var(--text-secondary)] sm:text-[15px]"
            >
              {about.bio}
            </motion.p>

            {/* Primary & Secondary Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 flex w-full flex-wrap items-center gap-3 sm:w-auto sm:gap-3.5"
            >
              {about.resumeUrl ? (
                <a
                  href={resolveAssetUrl(about.resumeUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Buka Curriculum Vitae ${PROFILE_DATA.ownerName}`}
                  title="Buka Curriculum Vitae"
                  data-testid="about-view-resume"
                  className="font-mono-tech group inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-[3px] border border-[var(--solar-bright)] bg-[var(--solar-bright)] px-4 py-2.5 text-[11px] font-semibold tracking-[0.16em] text-[var(--on-solar)] uppercase shadow-[0_0_24px_rgba(245,193,92,0.28)] transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] sm:flex-none sm:px-5 sm:tracking-[0.18em]"
                >
                  <span>{about.resumeLabel}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
                  />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setResumeModalOpen(true)}
                  aria-label={`Lihat status Curriculum Vitae ${PROFILE_DATA.ownerName}`}
                  title="Curriculum Vitae"
                  data-testid="about-view-resume"
                  className="font-mono-tech group inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[3px] border border-[var(--solar-bright)] bg-[var(--solar-bright)] px-4 py-2.5 text-[11px] font-semibold tracking-[0.16em] text-[var(--on-solar)] uppercase shadow-[0_0_24px_rgba(245,193,92,0.28)] transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] sm:flex-none sm:px-5 sm:tracking-[0.18em]"
                >
                  <span>{about.resumeLabel}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
                  />
                </button>
              )}

              <button
                type="button"
                onClick={handleGoToContact}
                aria-label={`Hubungi ${PROFILE_DATA.ownerName} melalui halaman Kontak`}
                title="Buka halaman Kontak"
                data-testid="about-get-in-touch"
                className="cosmic-glass font-mono-tech theme-transition inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[3px] border border-[var(--border-strong)] px-4 py-2.5 text-[11px] tracking-[0.16em] text-[var(--text-primary)] uppercase transition-colors hover:border-[var(--solar-gold)] hover:text-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] sm:flex-none sm:px-5 sm:tracking-[0.18em]"
              >
                <Mail aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[var(--text-secondary)]" />
                <span>{about.contactLabel}</span>
              </button>
            </motion.div>
          </div>

          {/* 2. CENTER-RIGHT PORTRAIT STAGE (Rises seamlessly behind bottom panels on Desktop; centered below CTA on Mobile) */}
          <div className="relative z-10 flex items-end justify-center pt-2 lg:col-span-4 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:-mb-4 lg:self-end lg:pt-0 xl:col-span-5 xl:col-start-6 xl:-mb-5">
            <ExplorerPortrait
              imageUrl={PROFILE_DATA.portrait.imageUrl}
              alt={PROFILE_DATA.portrait.caption}
              ownerName={PROFILE_DATA.ownerName}
            />
          </div>

          {/* 3. PERSONAL TRAITS ROW (Below Hero CTAs on Desktop; clean responsive list below Portrait on Mobile) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Karakter Personal"
            className="relative z-20 lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:mt-5 lg:self-end lg:pb-4 xl:col-span-5 xl:mt-7 xl:pb-6"
          >
            <ul className="grid grid-cols-1 divide-y divide-[var(--border-subtle)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {about.traits.map((trait, idx) => (
                <li
                  key={trait.id}
                  data-placeholder={trait.isPlaceholder ? 'true' : undefined}
                  className={`flex items-center gap-3.5 py-3.5 sm:flex-col sm:items-start sm:gap-2.5 sm:py-0 ${
                    idx === 0
                      ? 'pt-0 sm:pr-5'
                      : idx === about.traits.length - 1
                        ? 'pb-0 sm:pl-5'
                        : 'sm:px-5'
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-[var(--solar-gold)] ${
                      isDark
                        ? 'border-[rgba(245,193,92,0.36)] bg-[rgba(245,193,92,0.06)] shadow-[0_0_16px_rgba(245,193,92,0.12)]'
                        : 'border-[rgba(154,101,24,0.34)] bg-[rgba(201,151,75,0.1)]'
                    }`}
                  >
                    {renderTraitIcon(trait.icon)}
                  </span>

                  <div className="min-w-0">
                    <h2 className="font-display text-[15px] font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
                      {trait.title}
                    </h2>
                    <p className="mt-0.5 text-xs leading-[1.55] text-[var(--text-muted)]">
                      {trait.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* 4. DESKTOP RIGHT-SIDE 06 ORBITAL STATIONS RAIL */}
          {onNavigate && (
            <div className="hidden lg:col-span-2 lg:col-start-11 lg:row-span-2 lg:row-start-1 lg:flex lg:items-start lg:justify-end lg:pt-12">
              <OrbitalStationsRail activeSection="about" onNavigate={onNavigate} />
            </div>
          )}
        </div>

        {/* LOWER STAGE: TWO EDITORIAL PANELS (MY BACKGROUND & MY INTERESTS) */}
        <div className="relative z-20 mt-8 lg:mt-0">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
            {/* LEFT PANEL: MY BACKGROUND */}
            <motion.article
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              aria-labelledby="about-background-heading"
              className={`theme-transition rounded-2xl border p-5 backdrop-blur-md lg:col-span-6 lg:px-5 lg:py-4 xl:p-6 ${panelSurfaceClass}`}
            >
              <div className="flex items-center gap-2.5">
                <BookOpen
                  aria-hidden="true"
                  className="h-[18px] w-[18px] shrink-0 text-[var(--solar-gold)]"
                  strokeWidth={1.5}
                />
                <h2
                  id="about-background-heading"
                  className="font-mono-tech text-[11px] font-medium tracking-[0.24em] text-[var(--solar-gold)] uppercase"
                >
                  {about.background.heading}
                </h2>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-center sm:gap-0">
                <div className="sm:col-span-5 sm:pr-5">
                  <p className="font-display text-lg font-semibold leading-snug text-[var(--text-primary)]">
                    {about.background.status}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)] sm:text-[13px]">
                    {about.background.institution}
                  </p>
                </div>

                <div className="border-t border-[var(--border-subtle)] pt-4 sm:col-span-7 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
                  <p
                    data-placeholder={about.background.isFocusPlaceholder ? 'true' : undefined}
                    className="text-[13px] leading-[1.68] text-[var(--text-secondary)] sm:text-[13.5px]"
                  >
                    {about.background.focusDescription}
                  </p>
                </div>
              </div>
            </motion.article>

            {/* RIGHT PANEL: MY INTERESTS */}
            <motion.article
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.29, ease: [0.22, 1, 0.36, 1] }}
              aria-labelledby="about-interests-heading"
              className={`theme-transition rounded-2xl border p-5 backdrop-blur-md lg:col-span-6 lg:px-5 lg:py-4 xl:p-6 ${panelSurfaceClass}`}
            >
              <div className="flex items-center gap-2.5">
                <RingedPlanetIcon className="h-[18px] w-[18px] shrink-0 text-[var(--solar-gold)]" />
                <h2
                  id="about-interests-heading"
                  className="font-mono-tech text-[11px] font-medium tracking-[0.24em] text-[var(--solar-gold)] uppercase"
                >
                  {about.interests.heading}
                </h2>
              </div>

              <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
                {about.interests.items.map((item) => (
                  <li
                    key={item.id}
                    data-placeholder={item.isPlaceholder ? 'true' : undefined}
                    className={`theme-transition group flex flex-col items-center justify-center rounded-xl border px-2.5 py-3.5 text-center transition-colors duration-200 ${interestCardClass}`}
                  >
                    <span className="text-[var(--solar-gold)] transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transform-none">
                      {renderInterestIcon(item.icon)}
                    </span>
                    <span className="mt-2 text-[11.5px] font-medium leading-[1.35] text-[var(--text-primary)]">
                      {item.label}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.article>
          </div>

          {/* BOTTOM TELEMETRY BAR (Consistent with ORBIT Solar Navigation HUD) */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)]/70 pt-3">
            <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[var(--text-muted)] uppercase">
              NAVIGASI ORBIT · TENTANG SAYA
            </span>

            {onOpenOrbit ? (
              <button
                type="button"
                onClick={onOpenOrbit}
                aria-label="Buka Navigasi Radial Orbit (Pintasan: O)"
                title="Buka Orbit (O)"
                className="font-mono-tech cursor-pointer text-[10px] tracking-[0.18em] text-[var(--text-muted)] uppercase transition-colors hover:text-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
              >
                GESER ATAU GULIR UNTUK MENJELAJAH · TEKAN [O] UNTUK ORBIT
              </button>
            ) : (
              <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[var(--text-muted)] uppercase">
                GESER ATAU GULIR UNTUK MENJELAJAH · TEKAN [O] UNTUK ORBIT
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Honest Resume Slot Dialog (shown only while PROFILE_DATA.aboutExplorer.resumeUrl is null) */}
      <ResumeNoticeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
        onGoToContact={handleGoToContact}
        ownerName={PROFILE_DATA.ownerName}
      />
    </section>
  );
};
