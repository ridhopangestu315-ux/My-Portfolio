import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Code2, Info, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { ProjectItem } from '../types/portfolio';
import { acquireBodyScrollLock, getFocusableElements } from '../utils/dialog';
import { ProjectVisualStage } from './works/ProjectExhibitionCard';
import { resolveWorkVisualStyle } from './works/workVisualTheme';

interface ProjectInspectorModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectInspectorModal: React.FC<ProjectInspectorModalProps> = ({
  project,
  onClose,
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef<boolean>(false);
  const isOpen = project !== null;

  // Escape key closes modal
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  // Reference-counted body scroll lock (safe alongside OrbitNavigation)
  useEffect(() => {
    if (!isOpen) return;
    return acquireBodyScrollLock();
  }, [isOpen]);

  // Focus management: initial focus, Tab/Shift+Tab trap, and focus restoration on close
  useEffect(() => {
    if (isOpen) {
      if (!wasOpenRef.current) {
        previousFocusRef.current = document.activeElement as HTMLElement | null;
      }
      wasOpenRef.current = true;

      let focusRaf = window.requestAnimationFrame(() => {
        focusRaf = window.requestAnimationFrame(() => {
          if (closeButtonRef.current) {
            closeButtonRef.current.focus({ preventScroll: true });
          } else if (dialogRef.current) {
            const focusable = getFocusableElements(dialogRef.current);
            if (focusable.length > 0) {
              focusable[0].focus({ preventScroll: true });
            }
          }
        });
      });

      const handleFocusTrap = (e: KeyboardEvent) => {
        if (e.key !== 'Tab' || !dialogRef.current) return;
        const focusable = getFocusableElements(dialogRef.current);
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (!active || !dialogRef.current.contains(active)) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
          return;
        }

        if (e.shiftKey) {
          if (active === first) {
            e.preventDefault();
            last.focus();
          }
        } else if (active === last) {
          e.preventDefault();
          first.focus();
        }
      };

      window.addEventListener('keydown', handleFocusTrap);

      return () => {
        window.cancelAnimationFrame(focusRaf);
        window.removeEventListener('keydown', handleFocusTrap);
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      const target = previousFocusRef.current;
      previousFocusRef.current = null;

      if (target && target !== document.body && target.isConnected) {
        const restoreRaf = window.requestAnimationFrame(() => {
          target.focus({ preventScroll: true });
        });
        return () => window.cancelAnimationFrame(restoreRaf);
      }
    }
  }, [isOpen]);

  const styleSpec = project ? resolveWorkVisualStyle(project) : null;
  const accentColor = styleSpec
    ? isDark
      ? styleSpec.accentColorDark
      : styleSpec.accentColorLight
    : 'var(--solar-gold)';

  const modalTree = (
    <AnimatePresence>
      {project && styleSpec && (
        <motion.div
          ref={dialogRef}
          key="project-inspector"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.22 } }}
          exit={{ opacity: 0, transition: { duration: 0.18 } }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-inspector-title"
          data-testid="project-inspector-dialog"
          className="fixed inset-0 z-50 flex items-center justify-end bg-[var(--bg-overlay)] backdrop-blur-md"
        >
          <button
            type="button"
            tabIndex={-1}
            aria-label="Tutup detail proyek"
            onClick={onClose}
            className="absolute inset-0 h-full w-full cursor-default"
          />

          <motion.div
            role="document"
            initial={{ x: '100%' }}
            animate={{ x: 0, transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] } }}
            exit={{ x: '100%', transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] } }}
            className={`theme-transition relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l px-6 pb-8 pt-0 backdrop-blur-2xl sm:px-10 sm:pb-10 ${
              isDark
                ? 'border-white/14 bg-[#080f24]/95 shadow-[-20px_0_60px_rgba(0,0,0,0.65)]'
                : 'border-[var(--border-strong)] bg-[#faf6ec]/96 shadow-[-20px_0_60px_rgba(18,30,54,0.16)]'
            }`}
          >
            {/* Subtle Cosmic Ambient Top Bloom inside Drawer */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full opacity-25 blur-[76px]"
              style={{
                background: `radial-gradient(circle, ${accentColor} 0%, transparent 72%)`,
              }}
            />

            {/* Sticky Header */}
            <div
              className={`theme-transition sticky top-0 z-20 -mx-6 flex items-center justify-between border-b px-6 pb-5 pt-7 backdrop-blur-md sm:-mx-10 sm:px-10 sm:pt-9 ${
                isDark
                  ? 'border-white/10 bg-[#080f24]/92'
                  : 'border-[var(--border-subtle)] bg-[#faf6ec]/92'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="font-mono-tech text-xs tracking-[0.22em] text-[var(--solar-gold)] uppercase">
                  KARYA {project.number}
                </span>
                <span className="text-[var(--text-muted)]">/</span>
                <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[var(--text-secondary)] uppercase">
                  {project.category}
                </span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Tutup detail proyek"
                data-testid="project-inspector-close"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] text-[var(--text-secondary)] transition-colors hover:border-[var(--solar-gold)] hover:text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>

            {/* Honest Preview Stage (authentic image if available, otherwise transparent placeholder) */}
            <div className="relative z-10 mt-7">
              <ProjectVisualStage
                project={project}
                styleSpec={styleSpec}
                isDark={isDark}
                compact
              />
            </div>

            {/* Metadata & Authentic Project Information */}
            <div className="relative z-10 mt-7">
              <div
                className={`mb-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 ${
                  isDark
                    ? 'border-white/14 bg-white/[0.04]'
                    : 'border-[var(--solar-line)] bg-[var(--solar-soft)]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: styleSpec.statusDotColor }}
                />
                <span className="font-mono-tech text-[10.5px] tracking-[0.16em] text-[var(--text-primary)] uppercase">
                  {project.status}
                </span>
              </div>

              <h3
                id="project-inspector-title"
                className="font-display text-2xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-3xl"
              >
                {project.title}
              </h3>

              <div
                className={`mt-5 grid grid-cols-1 gap-4 border-y py-4 sm:grid-cols-2 ${
                  isDark ? 'border-white/10' : 'border-[var(--border-subtle)]'
                }`}
              >
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[var(--text-muted)] uppercase">
                    TAHAP
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                    {project.year}
                  </p>
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[var(--text-muted)] uppercase">
                    PERAN
                  </p>
                  <p className="mt-1 text-sm text-[var(--text-primary)]">{project.role}</p>
                </div>
              </div>

              <p className="mt-6 text-[15px] leading-[1.78] text-[var(--text-secondary)]">
                {project.description}
              </p>

              {/* Architecture & Documentation Notes */}
              <div className="mt-7">
                <h4 className="font-mono-tech text-[10.5px] tracking-[0.24em] text-[var(--text-muted)] uppercase">
                  CATATAN IMPLEMENTASI &amp; DOKUMENTASI
                </h4>
                <ul className="mt-3.5 space-y-2.5">
                  {project.architectureNotes.map((note, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <span className="font-mono-tech mt-0.5 text-[11px] text-[var(--solar-gold)]">
                        0{idx + 1}
                      </span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technology Stack */}
              <div className="mt-7">
                <h4 className="font-mono-tech text-[10.5px] tracking-[0.24em] text-[var(--text-muted)] uppercase">
                  TEKNOLOGI
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-medium ${
                        isDark
                          ? 'border-white/14 bg-white/[0.04] text-[var(--text-primary)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action links — rendered strictly when authentic URLs exist; otherwise honest notice */}
              {project.liveUrl || project.sourceUrl ? (
                <div
                  className={`mt-8 flex flex-wrap items-center gap-3 border-t pt-6 ${
                    isDark ? 'border-white/10' : 'border-[var(--border-subtle)]'
                  }`}
                >
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[var(--solar-bright)] bg-[var(--solar-bright)] px-5 py-2.5 text-xs font-semibold tracking-[0.16em] text-[var(--on-solar)] uppercase transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]"
                    >
                      <span>Buka Proyek</span>
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </a>
                  )}

                  {project.sourceUrl && (
                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[var(--border-strong)] px-5 py-2.5 text-xs font-medium tracking-[0.16em] text-[var(--text-primary)] uppercase transition-colors hover:border-[var(--solar-gold)] hover:text-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
                    >
                      <Code2 aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>Kode Sumber</span>
                    </a>
                  )}
                </div>
              ) : (
                <div
                  data-testid="inspector-no-links-notice"
                  className={`mt-8 flex items-start gap-3 rounded-2xl border p-4 ${
                    isDark
                      ? 'border-white/10 bg-white/[0.03]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70'
                  }`}
                >
                  <Info
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--solar-gold)]"
                  />
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    Tautan demo dan kode sumber belum tersedia karena proyek ini masih berada dalam
                    tahap <strong className="text-[var(--text-primary)]">{project.status}</strong>.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') {
    return null;
  }

  return createPortal(modalTree, document.body);
};
