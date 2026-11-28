import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Code2, Info, X } from 'lucide-react';
import { ProjectItem } from '../types/portfolio';
import { resolveAssetUrl } from '../utils/assetUrl';
import { acquireBodyScrollLock, getFocusableElements } from '../utils/dialog';

interface ProjectInspectorModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectInspectorModal: React.FC<ProjectInspectorModalProps> = ({
  project,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef<boolean>(false);
  const [imgFailed, setImgFailed] = useState(false);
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

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          ref={dialogRef}
          key="project-inspector"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-inspector-title"
          data-testid="project-inspector-dialog"
          className="fixed inset-0 z-50 flex items-center justify-end bg-[var(--bg-overlay)] backdrop-blur-sm"
        >
          <button
            type="button"
            tabIndex={-1}
            aria-label="Close project inspector"
            onClick={onClose}
            className="absolute inset-0 h-full w-full cursor-default"
          />

          <motion.div
            role="document"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="theme-transition relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-[var(--border-strong)] bg-[var(--bg-primary)] px-6 pb-7 pt-0 sm:px-10 sm:pb-9"
          >
            {/* Sticky Header */}
            <div className="hairline-b theme-transition sticky top-0 z-20 -mx-6 flex items-center justify-between bg-[var(--bg-primary)]/95 px-6 pb-5 pt-7 backdrop-blur-sm sm:-mx-10 sm:px-10 sm:pt-9">
              <div className="flex items-center gap-3">
                <span className="font-mono-tech text-xs tracking-[0.22em] text-[var(--solar-gold)]">
                  WORK {project.number}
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
                aria-label="Close project inspector"
                data-testid="project-inspector-close"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] text-[var(--text-secondary)] transition-colors hover:border-[var(--solar-gold)] hover:text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>

            {/* Preview plate (authentic screenshot if set, otherwise honest editorial blueprint) */}
            <div className="mt-7 overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
              {project.image && !imgFailed ? (
                <img
                  src={resolveAssetUrl(project.image)}
                  alt={project.imageAlt}
                  onError={() => setImgFailed(true)}
                  className="aspect-[16/10] w-full object-cover"
                />
              ) : (
                <div className="relative flex aspect-[16/10] w-full flex-col justify-between p-6">
                  <svg
                    viewBox="0 0 640 400"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-70"
                  >
                    <ellipse
                      cx="320"
                      cy="200"
                      rx="230"
                      ry="102"
                      fill="none"
                      stroke="var(--orbit-track)"
                      strokeWidth="1"
                      transform="rotate(-10 320 200)"
                    />
                    <circle cx="320" cy="200" r="5" fill="var(--solar-gold)" />
                  </svg>
                  <span className="font-mono-tech relative z-10 text-[10px] tracking-[0.22em] text-[var(--solar-gold)] uppercase">
                    STATUS · {project.status}
                  </span>
                  <div className="relative z-10">
                    <p className="font-display text-xl font-medium text-[var(--text-primary)]">
                      {project.title}
                    </p>
                    <p className="font-mono-tech mt-1 text-[10px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
                      SCREENSHOT WILL APPEAR ONCE ATTACHED IN src/data/projects.ts
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Metadata */}
            <div className="mt-7">
              <div className="mb-4 inline-flex items-center gap-2 border border-[var(--solar-line)] bg-[var(--solar-soft)] px-3 py-1.5">
                <Info aria-hidden="true" className="h-3.5 w-3.5 text-[var(--solar-gold)]" />
                <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[var(--text-primary)] uppercase">
                  {project.status}
                </span>
              </div>

              <h3
                id="project-inspector-title"
                className="font-display text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)] sm:text-3xl"
              >
                {project.title}
              </h3>

              <div className="hairline-t hairline-b mt-5 grid grid-cols-2 gap-4 py-4">
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[var(--text-muted)] uppercase">
                    STAGE
                  </p>
                  <p className="mt-1 text-sm text-[var(--text-primary)]">{project.year}</p>
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[var(--text-muted)] uppercase">
                    ROLE
                  </p>
                  <p className="mt-1 text-sm text-[var(--text-primary)]">{project.role}</p>
                </div>
              </div>

              <p className="mt-6 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                {project.description}
              </p>

              {/* Architecture Notes */}
              <div className="mt-7">
                <h4 className="font-mono-tech text-[10px] tracking-[0.24em] text-[var(--text-muted)] uppercase">
                  IMPLEMENTATION &amp; DOCUMENTATION NOTES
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

              {/* Tech Stack */}
              <div className="mt-7">
                <h4 className="font-mono-tech text-[10px] tracking-[0.24em] text-[var(--text-muted)] uppercase">
                  TECHNOLOGY STACK
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 text-[11px] text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action links — rendered only when authentic URLs are available */}
              {(project.liveUrl || project.sourceUrl) && (
                <div className="hairline-t mt-8 flex flex-wrap items-center gap-3 pt-6">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 border border-[var(--solar-bright)] bg-[var(--solar-bright)] px-5 py-2.5 text-xs font-semibold tracking-[0.16em] text-[var(--on-solar)] uppercase transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]"
                    >
                      <span>VIEW PROJECT</span>
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </a>
                  )}

                  {project.sourceUrl && (
                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 border border-[var(--border-strong)] px-5 py-2.5 text-xs font-medium tracking-[0.16em] text-[var(--text-primary)] uppercase transition-colors hover:border-[var(--solar-gold)] hover:text-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
                    >
                      <Code2 aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>SOURCE CODE</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
