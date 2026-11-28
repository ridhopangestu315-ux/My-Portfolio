import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Radio, Send } from 'lucide-react';
import { EditorialReveal } from '../components/EditorialReveal';
import { PROFILE_DATA } from '../data/profile';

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

export const ContactSection: React.FC = () => {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'validated'>('idle');
  const [copied, setCopied] = useState(false);

  const validateField = (field: keyof FormState, value: string): string | undefined => {
    const trimmed = value.trim();
    switch (field) {
      case 'name':
        return !trimmed || trimmed.length < 2
          ? 'Please enter your name (at least 2 characters).'
          : undefined;
      case 'email':
        return !trimmed || !EMAIL_REGEX.test(trimmed)
          ? 'Please enter a valid email address.'
          : undefined;
      case 'subject':
        return !trimmed || trimmed.length < 3 ? 'Please provide a brief subject line.' : undefined;
      case 'message':
        return !trimmed || trimmed.length < 12
          ? 'Please write a short message (at least 12 characters).'
          : undefined;
    }
  };

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    (Object.keys(values) as Array<keyof FormState>).forEach((field) => {
      const error = validateField(field, values[field]);
      if (error) next[field] = error;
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
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setStatus('validated');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      aria-label="Contact — Transmission Station"
      className="mx-auto min-h-[100dvh] w-full max-w-7xl px-5 pb-16 pt-28 sm:px-9 sm:pt-32 lg:px-14"
    >
      {/* Transmission Station Header */}
      <EditorialReveal immediate>
        <div className="hairline-b pb-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono-tech text-[11px] tracking-[0.26em] text-[var(--solar-gold)] uppercase">
              06 — CONTACT / TRANSMISSION STATION
            </p>

            {/* Subtle signal beacon visual accent */}
            <div className="inline-flex items-center gap-3">
              <span aria-hidden="true" className="relative flex h-4 w-4 items-center justify-center">
                <span className="animate-signal-ring absolute inset-0 rounded-full border border-[var(--solar-gold)]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--solar-gold)]" />
              </span>
              <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[var(--text-secondary)] uppercase">
                CHANNEL OPEN · 112° 30′ E
              </span>
            </div>
          </div>

          <h1 className="font-display mt-5 max-w-4xl text-[clamp(2rem,4.7vw,4rem)] leading-[1.06] font-medium tracking-[-0.03em] text-[var(--text-primary)]">
            Open a direct{' '}
            <span className="font-editorial font-normal italic text-[var(--solar-gold)]">
              transmission.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-[1.78] text-[var(--text-secondary)] sm:text-[15px]">
            {PROFILE_DATA.contact.closingStatement}
          </p>
        </div>
      </EditorialReveal>

      {/* Asymmetric Contact Body */}
      <div className="mt-12 grid grid-cols-1 gap-14 lg:mt-16 lg:grid-cols-12 lg:gap-16">
        {/* Left Column: Direct Email & Verified Social Links */}
        <EditorialReveal immediate delay={0.05} className="lg:col-span-5">
          <div>
            <span className="font-mono-tech text-[10px] tracking-[0.24em] text-[var(--text-muted)] uppercase">
              DIRECT ELECTRONIC MAIL
            </span>

            <div className="mt-3 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE_DATA.contact.email}`}
                className="font-display rounded-sm text-xl font-medium tracking-[-0.01em] text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-8 transition-colors hover:text-[var(--solar-gold)] hover:decoration-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] sm:text-2xl"
              >
                {PROFILE_DATA.contact.email}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="cosmic-glass theme-transition inline-flex cursor-pointer items-center gap-1.5 border border-[var(--border-strong)] px-3 py-1.5 text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--solar-gold)] hover:text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
              >
                {copied ? (
                  <>
                    <Check aria-hidden="true" className="h-3.5 w-3.5 text-[var(--solar-gold)]" />
                    <span className="font-mono-tech tracking-[0.18em] uppercase">COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                    <span className="font-mono-tech tracking-[0.18em] uppercase">COPY</span>
                  </>
                )}
              </button>
              <span role="status" aria-live="polite" className="sr-only">
                {copied ? 'Email address copied to clipboard.' : ''}
              </span>
            </div>
          </div>

          {/* Social Profiles Directory */}
          <div className="mt-12">
            <span className="font-mono-tech text-[10px] tracking-[0.24em] text-[var(--text-muted)] uppercase">
              PROFILES &amp; SIGNALS
            </span>

            <ul className="mt-4 divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
              {PROFILE_DATA.contact.socials.map((social) => {
                const isInternalAnchor = social.href.startsWith('#');
                return (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target={isInternalAnchor ? undefined : '_blank'}
                      rel={isInternalAnchor ? undefined : 'noreferrer'}
                      className="group flex items-center justify-between py-4 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
                    >
                      <div>
                        <p className="font-display text-sm font-medium text-[var(--text-primary)] transition-colors group-hover:text-[var(--solar-gold)]">
                          {social.label}
                        </p>
                        <p className="font-mono-tech mt-0.5 text-[11px] text-[var(--text-muted)]">
                          {social.handle}
                        </p>
                      </div>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 text-[var(--text-muted)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--solar-gold)]"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <p className="mt-7 text-xs leading-relaxed text-[var(--text-muted)]">
            {PROFILE_DATA.contact.closingSubnote}
          </p>
        </EditorialReveal>

        {/* Right Column: Draft & Validation Form (explicitly transparent about no backend yet) */}
        <EditorialReveal immediate delay={0.1} className="lg:col-span-7">
          <div
            id="contact-form"
            className="cosmic-glass theme-transition border border-[var(--border-subtle)] p-6 sm:p-10"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-5">
              <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.22em] text-[var(--text-primary)] uppercase">
                <Radio aria-hidden="true" className="h-3.5 w-3.5 text-[var(--solar-gold)]" />
                <span>DRAFT A MESSAGE</span>
              </span>
              <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[var(--text-muted)] uppercase">
                LOCAL VALIDATION · NO BACKEND CONNECTED
              </span>
            </div>

            {status === 'validated' ? (
              <div
                role="status"
                aria-live="polite"
                data-testid="contact-success"
                className="py-10"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--solar-gold)] bg-[var(--solar-soft)] text-[var(--solar-gold)]">
                  <Check aria-hidden="true" className="h-5 w-5" />
                </div>
                <h2 className="font-display mt-5 text-2xl font-medium text-[var(--text-primary)]">
                  Draft validated locally.
                </h2>
                <p className="mt-3 max-w-md text-sm leading-[1.78] text-[var(--text-secondary)]">
                  Your message regarding{' '}
                  <span className="text-[var(--text-primary)]">“{form.subject}”</span> passed
                  validation, but <strong className="font-medium text-[var(--text-primary)]">no email has been sent</strong>{' '}
                  because a backend mail service is not connected yet. You can dispatch it directly
                  via your email client below.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE_DATA.contact.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`From: ${form.name} (${form.email})\n\n${form.message}`)}`}
                    className="inline-flex items-center gap-2 border border-[var(--solar-bright)] bg-[var(--solar-bright)] px-5 py-2.5 text-xs font-semibold tracking-[0.18em] text-[var(--on-solar)] uppercase transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
                  >
                    <span>OPEN IN EMAIL CLIENT</span>
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setForm(INITIAL_FORM);
                      setErrors({});
                      setStatus('idle');
                    }}
                    className="font-mono-tech inline-flex cursor-pointer items-center gap-2 border border-[var(--border-strong)] px-5 py-2.5 text-[11px] tracking-[0.2em] text-[var(--text-primary)] uppercase transition-colors hover:border-[var(--solar-gold)] hover:text-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
                  >
                    RESET DRAFT
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="font-mono-tech block text-[11px] tracking-[0.2em] text-[var(--text-secondary)] uppercase"
                    >
                      NAME
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      onBlur={() => handleFieldBlur('name')}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={`theme-transition mt-2 w-full border-b bg-transparent pb-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none ${
                        errors.name
                          ? 'border-[var(--danger)] focus:border-[var(--danger)]'
                          : 'border-[var(--border-strong)] focus:border-[var(--solar-gold)]'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 text-xs text-[var(--danger)]"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="font-mono-tech block text-[11px] tracking-[0.2em] text-[var(--text-secondary)] uppercase"
                    >
                      EMAIL
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      onBlur={() => handleFieldBlur('email')}
                      placeholder="name@domain.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={`theme-transition mt-2 w-full border-b bg-transparent pb-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none ${
                        errors.email
                          ? 'border-[var(--danger)] focus:border-[var(--danger)]'
                          : 'border-[var(--border-strong)] focus:border-[var(--solar-gold)]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 text-xs text-[var(--danger)]"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="font-mono-tech block text-[11px] tracking-[0.2em] text-[var(--text-secondary)] uppercase"
                  >
                    SUBJECT
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => handleFieldChange('subject', e.target.value)}
                    onBlur={() => handleFieldBlur('subject')}
                    placeholder="Collaboration, coursework, or conversation"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    className={`theme-transition mt-2 w-full border-b bg-transparent pb-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none ${
                      errors.subject
                        ? 'border-[var(--danger)] focus:border-[var(--danger)]'
                        : 'border-[var(--border-strong)] focus:border-[var(--solar-gold)]'
                    }`}
                  />
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      role="alert"
                      className="mt-1.5 text-xs text-[var(--danger)]"
                    >
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="font-mono-tech block text-[11px] tracking-[0.2em] text-[var(--text-secondary)] uppercase"
                  >
                    MESSAGE
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    onBlur={() => handleFieldBlur('message')}
                    placeholder="Share a brief outline of what you'd like to discuss..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className={`theme-transition mt-2 w-full resize-none border-b bg-transparent pb-2.5 text-sm leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none ${
                      errors.message
                        ? 'border-[var(--danger)] focus:border-[var(--danger)]'
                        : 'border-[var(--border-strong)] focus:border-[var(--solar-gold)]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 text-xs text-[var(--danger)]"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                    PREPARES MAILTO DRAFT · NO SERVER SEND
                  </span>

                  <button
                    type="submit"
                    data-testid="contact-submit"
                    className="inline-flex cursor-pointer items-center gap-2.5 border border-[var(--solar-bright)] bg-[var(--solar-bright)] px-6 py-3 text-xs font-semibold tracking-[0.2em] text-[var(--on-solar)] uppercase transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-elevated)]"
                  >
                    <span>VALIDATE &amp; PREPARE</span>
                    <Send aria-hidden="true" className="h-3.5 w-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
};
