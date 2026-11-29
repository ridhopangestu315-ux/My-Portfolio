import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Info,
  Instagram,
  Mail,
  PenLine,
  RotateCcw,
  Send,
  Tag,
  User,
} from 'lucide-react';
import { ContactAtmosphere } from '../components/contact/ContactAtmosphere';
import { EditorialReveal } from '../components/EditorialReveal';
import { useTheme } from '../context/ThemeContext';
import { PROFILE_DATA } from '../data/profile';
import { SocialLink } from '../types/portfolio';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const FIELD_META: Array<{ key: keyof FormState; id: string; label: string }> = [
  { key: 'name', id: 'contact-name', label: 'Nama Anda' },
  { key: 'email', id: 'contact-email', label: 'Email Anda' },
  { key: 'subject', id: 'contact-subject', label: 'Subjek' },
  { key: 'message', id: 'contact-message', label: 'Pesan Anda' },
];

/** Clean inline GitHub emblem SVG (matches crisp monochrome aesthetic without deprecated icon imports) */
const GitHubIcon: React.FC<{ className?: string }> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M12 2C6.477 2 2 6.59 2 12.253c0 4.53 2.865 8.374 6.839 9.73.5.095.682-.222.682-.494 0-.244-.009-.89-.014-1.747-2.782.619-3.369-1.372-3.369-1.372-.455-1.182-1.11-1.497-1.11-1.497-.908-.635.069-.622.069-.622 1.003.072 1.531 1.054 1.531 1.054.892 1.564 2.341 1.112 2.91.851.092-.662.35-1.112.636-1.368-2.22-.259-4.555-1.137-4.555-5.061 0-1.118.39-2.033 1.029-2.749-.103-.259-.446-1.302.098-2.712 0 0 .84-.275 2.75 1.05A9.38 9.38 0 0 1 12 6.973c.85.004 1.705.118 2.504.345 1.909-1.325 2.747-1.05 2.747-1.05.546 1.41.202 2.453.1 2.712.64.716 1.028 1.631 1.028 2.749 0 3.934-2.339 4.799-4.566 5.053.359.317.678.943.678 1.9 0 1.372-.012 2.479-.012 2.816 0 .274.18.594.688.493C19.138 20.623 22 16.782 22 12.253 22 6.59 17.523 2 12 2z" />
  </svg>
);

const ContactChannelIcon: React.FC<{ id: string }> = ({ id }) => {
  if (id === 'github') return <GitHubIcon className="h-[19px] w-[19px]" />;
  if (id === 'instagram') return <Instagram aria-hidden="true" className="h-[19px] w-[19px]" />;
  return <Mail aria-hidden="true" className="h-[19px] w-[19px]" />;
};

export const ContactSection: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'validated'>('idle');
  const [copiedDraft, setCopiedDraft] = useState(false);

  const errorSummaryRef = useRef<HTMLDivElement | null>(null);

  const hasVerifiedEmail = Boolean(
    PROFILE_DATA.contact.email &&
      !PROFILE_DATA.contact.isEmailPlaceholder &&
      EMAIL_REGEX.test(PROFILE_DATA.contact.email)
  );

  const validateField = (field: keyof FormState, value: string): string | undefined => {
    const trimmed = value.trim();
    switch (field) {
      case 'name':
        return !trimmed || trimmed.length < 2
          ? 'Mohon isi nama Anda (minimal 2 karakter).'
          : undefined;
      case 'email':
        return !trimmed || !EMAIL_REGEX.test(trimmed)
          ? 'Mohon masukkan alamat email dengan format yang benar.'
          : undefined;
      case 'subject':
        return !trimmed || trimmed.length < 3
          ? 'Mohon isi subjek pesan (minimal 3 karakter).'
          : undefined;
      case 'message':
        return !trimmed || trimmed.length < 10
          ? 'Mohon tuliskan pesan Anda (minimal 10 karakter).'
          : undefined;
    }
  };

  const validateAll = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    (Object.keys(values) as Array<keyof FormState>).forEach((field) => {
      const err = validateField(field, values[field]);
      if (err) next[field] = err;
    });
    return next;
  };

  const handleFieldChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
    }
  };

  const handleFieldBlur = (field: keyof FormState) => {
    if (!form[field].trim() && !errors[field]) return;
    setErrors((prev) => ({ ...prev, [field]: validateField(field, form[field]) }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateAll(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('idle');
      window.requestAnimationFrame(() => {
        errorSummaryRef.current?.focus();
      });
      return;
    }
    setErrors({});
    setStatus('validated');
  };

  const handleCopyDraft = async () => {
    const payload = `Nama: ${form.name}\nEmail: ${form.email}\nSubjek: ${form.subject}\n\n${form.message}`;
    try {
      await navigator.clipboard.writeText(payload);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2400);
    } catch {
      setCopiedDraft(false);
    }
  };

  const errorEntries = FIELD_META.filter((item) => Boolean(errors[item.key]));

  const renderContactCard = (social: SocialLink) => {
    const isVerifiedLink = Boolean(!social.isPlaceholder && social.href);
    const isMailLink = social.href.startsWith('mailto:');

    const cardBody = (
      <>
        <div className="flex min-w-0 items-center gap-3.5">
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors ${
              social.id === 'email'
                ? 'border-[var(--solar-line)] bg-[var(--solar-soft)] text-[var(--solar-gold)]'
                : isDark
                  ? 'border-[var(--border-strong)] bg-white/6 text-[var(--text-primary)] group-hover:border-[var(--solar-gold)] group-hover:text-[var(--solar-gold)]'
                  : 'border-[var(--border-strong)] bg-[var(--bg-elevated)]/70 text-[var(--text-primary)] group-hover:border-[var(--solar-gold)] group-hover:text-[var(--solar-gold)]'
            }`}
          >
            <ContactChannelIcon id={social.id} />
          </span>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <p className="font-display text-sm font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--solar-gold)]">
                {social.label}
              </p>
              {!isVerifiedLink && (
                <span className="font-mono-tech rounded-full border border-[var(--border-subtle)] px-2 py-0.5 text-[8.5px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                  SEGERA
                </span>
              )}
            </div>
            <p className="mt-0.5 truncate text-xs text-[var(--text-secondary)]">
              {social.handle}
            </p>
          </div>
        </div>

        <ExternalLink
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 transition-all duration-200 ${
            isVerifiedLink
              ? 'text-[var(--text-muted)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--solar-gold)]'
              : 'text-[var(--text-muted)]/45'
          }`}
        />
      </>
    );

    const cardClasses = `cosmic-glass theme-transition group flex min-h-[64px] w-full items-center justify-between gap-3 rounded-full border px-4 py-3 shadow-[var(--shadow-subtle)] transition-colors ${
      isDark
        ? 'border-[var(--border-strong)]/80 bg-[#0b132b]/72'
        : 'border-[var(--border-strong)]/75 bg-[var(--bg-surface)]/86'
    } ${
      isVerifiedLink
        ? 'cursor-pointer hover:border-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]'
        : 'cursor-default opacity-90'
    }`;

    if (isVerifiedLink) {
      return (
        <a
          key={social.id}
          href={social.href}
          target={isMailLink ? undefined : '_blank'}
          rel={isMailLink ? undefined : 'noreferrer'}
          data-contact-card={social.id}
          data-contact-verified="true"
          className={cardClasses}
        >
          {cardBody}
        </a>
      );
    }

    return (
      <div
        key={social.id}
        data-contact-card={social.id}
        data-contact-verified="false"
        aria-label={`${social.label} — ${social.handle}`}
        title="Data kontak ini belum dikonfirmasi di src/data/profile.ts"
        className={cardClasses}
      >
        {cardBody}
      </div>
    );
  };

  return (
    <section
      aria-label="Kontak — Stasiun Komunikasi Kosmik"
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-x-clip px-4 pb-10 pt-[76px] sm:px-8 sm:pt-24 lg:px-14 lg:pb-12 lg:pt-[96px]"
    >
      {/* Dedicated Cosmic Communication Station Backdrop (NASA Nebula, Planet, Earth Horizon, Radio Dish) */}
      <ContactAtmosphere />

      {/* Primary Two-Column Layout Matching Visual Master Reference */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl py-4 lg:py-6">
        <div className="grid grid-cols-1 items-start gap-9 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* LEFT COLUMN: Identity, Intro, Golden Hairline, & 3 Horizontal Contact Cards */}
          <EditorialReveal immediate className="flex flex-col items-start lg:col-span-5">
            <p className="font-mono-tech text-[11px] tracking-[0.28em] text-[var(--solar-gold)] uppercase">
              HUBUNGI SAYA
            </p>

            <h1 className="font-editorial mt-2.5 text-[clamp(3.1rem,5.4vw,4.7rem)] leading-[0.94] font-normal italic tracking-[0.01em] text-[var(--text-primary)]">
              KONTAK<span className="text-[var(--solar-gold)]">.</span>
            </h1>

            {/* Identitas Pemilik Konsisten */}
            <div className="mt-3.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <p className="font-display text-lg font-medium text-[var(--text-primary)] sm:text-xl">
                {PROFILE_DATA.ownerName}
              </p>
              <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[var(--text-muted)] uppercase">
                {PROFILE_DATA.roleLabel}
              </span>
            </div>

            <p className="font-mono-tech mt-1 text-[10px] tracking-[0.16em] text-[var(--text-muted)]">
              Institut Teknologi Adhi Tama Surabaya (ITATS)
            </p>

            <p className="mt-4 max-w-[390px] text-sm leading-[1.78] text-[var(--text-secondary)]">
              {PROFILE_DATA.contact.closingStatement}
            </p>

            {/* Garis Aksen Emas (sesuai Master Reference) */}
            <span
              aria-hidden="true"
              className="mt-6 block h-[2px] w-14 rounded-full bg-[var(--solar-gold)] shadow-[0_0_14px_rgba(245,193,92,0.55)]"
            />

            {/* 3 Kartu Kontak Horizontal (GitHub, Instagram, Email — jujur tanpa data fiktif) */}
            <div
              data-testid="contact-cards-list"
              className="mt-7 w-full max-w-[390px] space-y-3.5 lg:ml-auto lg:mr-0 xl:mr-2"
            >
              {PROFILE_DATA.contact.socials.map(renderContactCard)}
            </div>
          </EditorialReveal>

          {/* RIGHT COLUMN: Large Glassmorphism Form Panel + Honest Response Note */}
          <EditorialReveal immediate delay={0.08} className="w-full lg:col-span-7">
            <div
              id="contact-form"
              data-testid="contact-form-panel"
              className={`theme-transition relative overflow-hidden rounded-[22px] border p-5 backdrop-blur-xl sm:p-8 lg:p-9 ${
                isDark
                  ? 'border-[var(--solar-line)]/55 bg-[#0c142c]/72 shadow-[0_26px_70px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(248,206,116,0.28)]'
                  : 'border-[var(--solar-line)]/55 bg-[var(--bg-surface)]/86 shadow-[0_24px_60px_rgba(14,27,45,0.12),inset_0_1px_0_rgba(255,255,255,0.8)]'
              }`}
            >
              {/* Subtle Golden Edge Shimmer Accent (Top-Left to Bottom-Right) */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-24 -top-24 h-56 w-56 rounded-full opacity-25 blur-[64px]"
                style={{
                  background: isDark
                    ? 'radial-gradient(circle, rgba(248, 206, 116, 0.72) 0%, transparent 72%)'
                    : 'radial-gradient(circle, rgba(214, 162, 74, 0.45) 0%, transparent 72%)',
                }}
              />

              {/* Form Header */}
              <div className="relative z-10">
                <div className="flex items-center gap-3">
                  <Mail
                    aria-hidden="true"
                    className="h-6 w-6 shrink-0 text-[var(--solar-gold)]"
                  />
                  <h2 className="font-editorial text-[26px] leading-tight font-normal tracking-[0.01em] text-[var(--text-primary)] sm:text-[32px]">
                    Kirim Pesan
                  </h2>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                  Tulis pesan, pertanyaan, atau ide kolaborasi di sini.
                </p>
              </div>

              {status === 'validated' ? (
                /* Honest Local-Validation Status Notice (NEVER claims email was sent without backend) */
                <div
                  role="status"
                  aria-live="polite"
                  data-testid="contact-validation-notice"
                  className="relative z-10 mt-6 rounded-xl border border-[var(--solar-line)]/65 bg-[var(--bg-elevated)]/65 p-5 sm:p-6"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--solar-gold)] bg-[var(--solar-soft)] text-[var(--solar-gold)]">
                      <Info aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                        Draf Tervalidasi — Belum Terkirim Otomatis
                      </h3>
                      <p className="mt-2 text-sm leading-[1.75] text-[var(--text-secondary)]">
                        Pesan Anda terkait{' '}
                        <span className="font-medium text-[var(--text-primary)]">
                          “{form.subject}”
                        </span>{' '}
                        telah lulus validasi lokal, namun{' '}
                        <strong className="font-semibold text-[var(--text-primary)]">
                          formulir ini belum terhubung ke layanan pengiriman backend
                        </strong>{' '}
                        sehingga pesan belum terkirim ke email saya.
                      </p>

                      {!hasVerifiedEmail && (
                        <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                          Opsi pengiriman langsung melalui aplikasi email (`mailto:`) akan otomatis
                          tersedia setelah alamat email resmi dikonfirmasi di{' '}
                          <span className="font-mono-tech">src/data/profile.ts</span>.
                        </p>
                      )}

                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        {hasVerifiedEmail && (
                          <a
                            href={`mailto:${PROFILE_DATA.contact.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`Dari: ${form.name} (${form.email})\n\n${form.message}`)}`}
                            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[var(--solar-bright)] bg-[var(--solar-bright)] px-5 py-2 text-xs font-semibold text-[var(--on-solar)] transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
                          >
                            <Mail aria-hidden="true" className="h-3.5 w-3.5" />
                            <span>Buka di Aplikasi Email</span>
                          </a>
                        )}

                        <button
                          type="button"
                          onClick={handleCopyDraft}
                          className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[var(--solar-gold)] bg-[var(--solar-soft)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--solar-gold)]/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
                        >
                          {copiedDraft ? (
                            <>
                              <Check aria-hidden="true" className="h-3.5 w-3.5 text-[var(--solar-gold)]" />
                              <span>Draf Disalin</span>
                            </>
                          ) : (
                            <>
                              <Copy aria-hidden="true" className="h-3.5 w-3.5 text-[var(--solar-gold)]" />
                              <span>Salin Draf Pesan</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setStatus('idle');
                            setCopiedDraft(false);
                          }}
                          className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] px-4 py-2 text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--solar-gold)] hover:text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
                        >
                          <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
                          <span>Kembali ke Formulir</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="relative z-10 mt-6 space-y-4">
                  {/* Accessible Focusable Error Summary */}
                  {errorEntries.length > 0 && (
                    <div
                      ref={errorSummaryRef}
                      role="alert"
                      tabIndex={-1}
                      data-testid="contact-error-summary"
                      className="rounded-xl border border-[var(--danger)]/55 bg-[var(--danger)]/10 px-4 py-3 text-xs text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--danger)]"
                    >
                      <div className="flex items-center gap-2 font-medium text-[var(--danger)]">
                        <AlertCircle aria-hidden="true" className="h-4 w-4 shrink-0" />
                        <span>Mohon lengkapi data berikut sebelum melanjutkan:</span>
                      </div>
                      <ul className="mt-1.5 list-disc space-y-0.5 pl-6 text-[var(--text-secondary)]">
                        {errorEntries.map((item) => (
                          <li key={item.key}>
                            <a
                              href={`#${item.id}`}
                              className="underline decoration-[var(--danger)]/60 underline-offset-2 hover:text-[var(--text-primary)]"
                            >
                              {item.label}: {errors[item.key]}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Row 1: Nama Anda + Email Anda (2 columns on Desktop/sm+, stacked on Mobile) */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="sr-only">
                        Nama Anda
                      </label>
                      <div className="relative">
                        <User
                          aria-hidden="true"
                          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--solar-gold)]/85"
                        />
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          value={form.name}
                          onChange={(e) => handleFieldChange('name', e.target.value)}
                          onBlur={() => handleFieldBlur('name')}
                          placeholder="Nama Anda"
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'contact-name-error' : undefined}
                          className={`theme-transition min-h-[46px] w-full rounded-xl border pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--solar-gold)]/45 ${
                            isDark ? 'bg-[#121c3a]/70' : 'bg-[var(--bg-primary)]/75'
                          } ${
                            errors.name
                              ? 'border-[var(--danger)]'
                              : 'border-[var(--border-strong)]/80 focus:border-[var(--solar-gold)]'
                          }`}
                        />
                      </div>
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 pl-1 text-xs text-[var(--danger)]"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="sr-only">
                        Email Anda
                      </label>
                      <div className="relative">
                        <Mail
                          aria-hidden="true"
                          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--solar-gold)]/85"
                        />
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={form.email}
                          onChange={(e) => handleFieldChange('email', e.target.value)}
                          onBlur={() => handleFieldBlur('email')}
                          placeholder="Email Anda"
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'contact-email-error' : undefined}
                          className={`theme-transition min-h-[46px] w-full rounded-xl border pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--solar-gold)]/45 ${
                            isDark ? 'bg-[#121c3a]/70' : 'bg-[var(--bg-primary)]/75'
                          } ${
                            errors.email
                              ? 'border-[var(--danger)]'
                              : 'border-[var(--border-strong)]/80 focus:border-[var(--solar-gold)]'
                          }`}
                        />
                      </div>
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-1.5 pl-1 text-xs text-[var(--danger)]"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row 2: Subjek (Full panel width) */}
                  <div>
                    <label htmlFor="contact-subject" className="sr-only">
                      Subjek
                    </label>
                    <div className="relative">
                      <Tag
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--solar-gold)]/85"
                      />
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        value={form.subject}
                        onChange={(e) => handleFieldChange('subject', e.target.value)}
                        onBlur={() => handleFieldBlur('subject')}
                        placeholder="Subjek"
                        aria-invalid={Boolean(errors.subject)}
                        aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                        className={`theme-transition min-h-[46px] w-full rounded-xl border pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--solar-gold)]/45 ${
                          isDark ? 'bg-[#121c3a]/70' : 'bg-[var(--bg-primary)]/75'
                        } ${
                          errors.subject
                            ? 'border-[var(--danger)]'
                            : 'border-[var(--border-strong)]/80 focus:border-[var(--solar-gold)]'
                        }`}
                      />
                    </div>
                    {errors.subject && (
                      <p
                        id="contact-subject-error"
                        role="alert"
                        className="mt-1.5 pl-1 text-xs text-[var(--danger)]"
                      >
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  {/* Row 3: Pesan Anda (Large Textarea) */}
                  <div>
                    <label htmlFor="contact-message" className="sr-only">
                      Pesan Anda
                    </label>
                    <div className="relative">
                      <PenLine
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[var(--solar-gold)]/85"
                      />
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        value={form.message}
                        onChange={(e) => handleFieldChange('message', e.target.value)}
                        onBlur={() => handleFieldBlur('message')}
                        placeholder="Pesan Anda..."
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'contact-message-error' : undefined}
                        className={`theme-transition w-full resize-y rounded-xl border py-3 pl-10 pr-4 text-sm leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--solar-gold)]/45 ${
                          isDark ? 'bg-[#121c3a]/70' : 'bg-[var(--bg-primary)]/75'
                        } ${
                          errors.message
                            ? 'border-[var(--danger)]'
                            : 'border-[var(--border-strong)]/80 focus:border-[var(--solar-gold)]'
                        }`}
                      />
                    </div>
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 pl-1 text-xs text-[var(--danger)]"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Row 4: Honest Backend Note + Golden Pill Submit Button */}
                  <div className="flex flex-col-reverse items-stretch justify-between gap-3 pt-1 sm:flex-row sm:items-center">
                    <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                      Validasi lokal · Belum terhubung layanan pengiriman
                    </span>

                    <button
                      type="submit"
                      data-testid="contact-submit-button"
                      className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2.5 rounded-full border border-[var(--solar-bright)] bg-[var(--solar-bright)] px-7 py-2.5 text-sm font-semibold text-[var(--on-solar)] shadow-[0_0_28px_rgba(245,193,92,0.34)] transition-all hover:opacity-92 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] sm:w-auto"
                    >
                      <Send aria-hidden="true" className="h-4 w-4" />
                      <span>Kirim Pesan</span>
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Subtle Editorial Response & Status Note Beneath Form (Matches Reference) */}
            <div
              data-testid="contact-response-note"
              className="mt-5 flex items-start gap-3 border-l border-[var(--solar-line)] pl-4"
            >
              <Info
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--solar-gold)]"
              />
              <div>
                <p className="font-display text-xs font-semibold text-[var(--text-primary)]">
                  Status Formulir &amp; Respons
                </p>
                <p className="mt-0.5 max-w-lg text-xs leading-relaxed text-[var(--text-secondary)]">
                  Formulir ini saat ini hanya melakukan validasi lokal dan belum terhubung ke
                  layanan pengiriman pesan. Setelah kanal kontak resmi ditautkan, saya akan membalas
                  pesan Anda secepatnya sesuai waktu yang tersedia.
                </p>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </div>

      {/* Subtle Cosmic Communication Telemetry Strip Matching Visual Master Reference */}
      <div className="relative z-10 mx-auto mt-8 flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)]/70 pt-4">
        <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[var(--text-secondary)] uppercase">
          NAVIGASI ORBIT · KONTAK
        </span>
        <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[var(--text-muted)] uppercase">
          MARI TERHUBUNG · BERDISKUSI · BERKOLABORASI
        </span>
      </div>
    </section>
  );
};
