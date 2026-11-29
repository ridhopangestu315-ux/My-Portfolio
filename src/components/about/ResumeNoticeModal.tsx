import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileText, Mail, X } from 'lucide-react';
import { acquireBodyScrollLock, getFocusableElements } from '../../utils/dialog';

interface ResumeNoticeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGoToContact: () => void;
  ownerName: string;
}

/**
 * Honest, accessible notice modal displayed when `VIEW RESUME` is clicked
 * before a verified resume PDF/URL has been assigned in `src/data/profile.ts`.
 */
export const ResumeNoticeModal: React.FC<ResumeNoticeModalProps> = ({
  isOpen,
  onClose,
  onGoToContact,
  ownerName,
}) => {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    prevFocusRef.current = document.activeElement as HTMLElement | null;
    const releaseScroll = acquireBodyScrollLock();

    const focusRaf = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus({ preventScroll: true });
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = getFocusableElements(dialogRef.current);
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement as HTMLElement | null;
        if (!active || !dialogRef.current.contains(active)) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        } else if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(focusRaf);
      window.removeEventListener('keydown', onKeyDown);
      releaseScroll();
      if (prevFocusRef.current?.isConnected) {
        prevFocusRef.current.focus({ preventScroll: true });
      }
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-notice-title"
          aria-describedby="resume-notice-description"
          data-testid="resume-notice-dialog"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg-overlay)] px-4 backdrop-blur-md"
        >
          <button
            type="button"
            tabIndex={-1}
            aria-label="Tutup pemberitahuan Curriculum Vitae"
            onClick={onClose}
            className="absolute inset-0 h-full w-full cursor-default"
          />

          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="cosmic-glass relative z-10 w-full max-w-md rounded-2xl border border-[var(--border-strong)] p-6 shadow-[var(--shadow-orbit)] sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--solar-line)] bg-[var(--solar-soft)] text-[var(--solar-gold)]">
                  <FileText aria-hidden="true" className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.22em] text-[var(--solar-gold)] uppercase">
                    CURRICULUM VITAE
                  </p>
                  <h2
                    id="resume-notice-title"
                    className="font-display text-lg font-semibold text-[var(--text-primary)]"
                  >
                    Curriculum Vitae Belum Tersedia
                  </h2>
                </div>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Tutup dialog"
                title="Tutup (Esc)"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--solar-gold)] hover:text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>

            <p
              id="resume-notice-description"
              className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]"
            >
              Dokumen Curriculum Vitae resmi untuk{' '}
              <span className="font-medium text-[var(--text-primary)]">{ownerName}</span> belum
              dilampirkan saat ini. Anda dapat menautkan berkas PDF melalui{' '}
              <code className="font-mono-tech rounded bg-[var(--bg-surface)] px-1.5 py-0.5 text-xs text-[var(--solar-gold)]">
                src/data/profile.ts
              </code>{' '}
              pada{' '}
              <code className="font-mono-tech text-xs text-[var(--text-primary)]">
                aboutExplorer.resumeUrl
              </code>
              , atau menghubungi langsung melalui halaman Kontak.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="font-mono-tech min-h-[42px] cursor-pointer rounded-sm border border-[var(--border-strong)] px-4 py-2 text-[11px] tracking-[0.18em] text-[var(--text-secondary)] uppercase transition-colors hover:border-[var(--solar-gold)] hover:text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
              >
                TUTUP
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToContact();
                }}
                className="font-mono-tech inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-sm border border-[var(--solar-bright)] bg-[var(--solar-bright)] px-4 py-2 text-[11px] font-semibold tracking-[0.16em] text-[var(--on-solar)] uppercase transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
              >
                <Mail aria-hidden="true" className="h-3.5 w-3.5" />
                <span>HUBUNGI VIA KONTAK</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
