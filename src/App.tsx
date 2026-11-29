import React, { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { BrowserRouter, useLocation, useNavigate } from 'react-router-dom';
import { CosmicBackdrop } from './components/CosmicBackdrop';
import { OrbitNavigation } from './components/OrbitNavigation';
import { SectionFooterNav } from './components/SectionFooterNav';
import { StudioChrome } from './components/StudioChrome';
import { ThemeProvider } from './context/ThemeContext';
import { findStationByPath } from './data/navigation';
import { AboutSection } from './sections/AboutSection';
import { ContactSection } from './sections/ContactSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { HomeSection } from './sections/HomeSection';
import { NotFoundSection } from './sections/NotFoundSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';
import { NavStation, SectionId } from './types/portfolio';

const LEGACY_REDIRECTS: Record<string, string> = {
  '/projects': '/works',
  '/experience': '/journey',
};

const PortfolioShell: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isOrbitOpen, setIsOrbitOpen] = useState(false);

  const cleanPath = location.pathname.replace(/\/+$/, '') || '/';
  const redirectTarget = LEGACY_REDIRECTS[cleanPath] ?? null;

  // Preserve legacy URLs by redirecting /projects -> /works and /experience -> /journey
  useEffect(() => {
    if (redirectTarget) {
      navigate(redirectTarget, { replace: true });
    }
  }, [redirectTarget, navigate]);

  const matchedStation = findStationByPath(redirectTarget ?? cleanPath);
  const activeSection: SectionId | null = matchedStation ? matchedStation.id : null;

  // Reset scroll to top cleanly when switching routes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname]);

  // Synchronize document title with active station or 404 state
  useEffect(() => {
    if (!matchedStation) {
      document.title = '404 — Di Luar Orbit · ORBIT';
      return;
    }
    document.title =
      matchedStation.id === 'home'
        ? 'ORBIT — Portofolio Navigasi Orbit · Ridho Pangestu'
        : `${matchedStation.index} ${matchedStation.label} — ORBIT`;
  }, [matchedStation]);

  const handleNavigate = (station: NavStation) => {
    if (station.path !== cleanPath) {
      navigate(station.path);
    }
  };

  const renderSection = () => {
    if (!matchedStation) {
      return (
        <NotFoundSection
          pathname={location.pathname}
          onNavigate={handleNavigate}
          onOpenOrbit={() => setIsOrbitOpen(true)}
        />
      );
    }

    switch (matchedStation.id) {
      case 'about':
        return (
          <AboutSection
            onNavigate={handleNavigate}
            onOpenOrbit={() => setIsOrbitOpen(true)}
          />
        );
      case 'works':
        return <ProjectsSection />;
      case 'skills':
        return <SkillsSection />;
      case 'journey':
        return <ExperienceSection />;
      case 'contact':
        return <ContactSection />;
      case 'home':
      default:
        return (
          <HomeSection
            onOpenOrbit={() => setIsOrbitOpen(true)}
            onNavigate={handleNavigate}
          />
        );
    }
  };

  return (
    <div className="theme-transition relative min-h-[100dvh] w-full bg-[var(--bg-primary)] text-[var(--text-primary)]">
      {/* Persistent Deep-Space Backdrop ONLY for Home & 404 (the 5 interior stations render their own full-bleed NASA atmospheres) */}
      {(activeSection === 'home' || activeSection === null) && (
        <CosmicBackdrop isHome={activeSection === 'home'} />
      )}

      {/* Minimal Header HUD (ORBIT identity, coordinates, dial shortcut, theme switcher) */}
      <StudioChrome
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenOrbit={() => setIsOrbitOpen(true)}
      />

      {/* Primary Page Content with Editorial Transitions */}
      <main
        className={`relative w-full ${
          activeSection === 'home' ? 'pointer-events-none z-30' : 'z-10'
        }`}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={matchedStation ? matchedStation.id : 'not-found'}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {renderSection()}
            {matchedStation && matchedStation.id !== 'home' && (
              <SectionFooterNav
                currentSection={matchedStation.id}
                onNavigate={handleNavigate}
                onOpenOrbit={() => setIsOrbitOpen(true)}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Signature Central Solar Radial Navigation */}
      <OrbitNavigation
        activeSection={activeSection}
        isOpen={isOrbitOpen}
        onOpenChange={setIsOrbitOpen}
        onNavigate={handleNavigate}
      />
    </div>
  );
};

const ROUTER_BASENAME =
  import.meta.env.BASE_URL && import.meta.env.BASE_URL !== '/'
    ? import.meta.env.BASE_URL.replace(/\/+$/, '')
    : undefined;

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <BrowserRouter basename={ROUTER_BASENAME}>
          <PortfolioShell />
        </BrowserRouter>
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;
