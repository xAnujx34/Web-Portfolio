import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Info, Mail, ShieldCheck, X } from 'lucide-react';
import { siteConfig } from '../config/site';
import {
  budgetFormOptions,
  packageFormOptions,
} from '../data/pricing';
import {
  businessCategoryOptions,
  serviceFormOptions,
} from '../data/services';

export interface EnquiryPreselection {
  service?: string;
  packageName?: string;
  budget?: string;
  selectionSource?: string;
  timestamp: number;
}

interface EnquiryFormProps {
  preselection: EnquiryPreselection | null;
  onClearPreselection: () => void;
  onOpenPrivacy: () => void;
}

interface FormState {
  name: string;
  business: string;
  email: string;
  businessCategory: string;
  service: string;
  packageChoice: string;
  budget: string;
  message: string;
  consent: boolean;
  botField: string;
}

type FieldErrors = Partial<Record<keyof FormState, string>>;

type SubmissionStatus =
  | { type: 'idle' }
  | { type: 'submitting' }
  | { type: 'success'; text: string }
  | { type: 'preview-info'; text: string }
  | { type: 'error'; text: string };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const initialFormState: FormState = {
  name: '',
  business: '',
  email: '',
  businessCategory: '',
  service: 'Business Website Development',
  packageChoice: '',
  budget: '',
  message: '',
  consent: false,
  botField: '',
};

function isLocalOrPreviewHost(): boolean {
  if (import.meta.env.DEV) {
    return true;
  }
  if (typeof window === 'undefined') {
    return false;
  }
  const host = window.location.hostname.toLowerCase();
  return (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host.endsWith('.run.app') ||
    host.endsWith('.webcontainer.io')
  );
}

export function EnquiryForm({
  preselection,
  onClearPreselection,
  onOpenPrivacy,
}: EnquiryFormProps) {
  const [form, setForm] = useState<FormState>(initialFormState);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<SubmissionStatus>({ type: 'idle' });
  const [selectedBanner, setSelectedBanner] = useState<string | null>(null);

  useEffect(() => {
    if (!preselection) return;

    setForm((prev) => ({
      ...prev,
      service: preselection.service || prev.service,
      packageChoice: preselection.packageName ?? prev.packageChoice,
      budget: preselection.budget ?? prev.budget,
    }));

    const parts: string[] = [];
    if (preselection.packageName) parts.push(`Package: ${preselection.packageName}`);
    if (preselection.service) parts.push(`Service: ${preselection.service}`);
    setSelectedBanner(parts.join(' · ') || null);
    setStatus({ type: 'idle' });
  }, [preselection]);

  const updateField = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validate = (state: FormState): FieldErrors => {
    const nextErrors: FieldErrors = {};
    const trimmedName = state.name.trim();
    const trimmedBusiness = state.business.trim();
    const trimmedEmail = state.email.trim();
    const trimmedMessage = state.message.trim();

    if (!trimmedName) {
      nextErrors.name = 'Please enter your full name.';
    } else if (trimmedName.length > 100) {
      nextErrors.name = 'Full name must be 100 characters or fewer.';
    }

    if (trimmedBusiness.length > 120) {
      nextErrors.business = 'Business name must be 120 characters or fewer.';
    }

    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email address.';
    } else if (trimmedEmail.length > 160 || !EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (
      state.businessCategory &&
      !(businessCategoryOptions as readonly string[]).includes(state.businessCategory)
    ) {
      nextErrors.businessCategory = 'Please select a valid business category.';
    }

    if (
      !state.service ||
      !(serviceFormOptions as readonly string[]).includes(state.service)
    ) {
      nextErrors.service = 'Please select the service you need.';
    }

    if (
      state.packageChoice &&
      !(packageFormOptions as readonly string[]).includes(state.packageChoice)
    ) {
      nextErrors.packageChoice = 'Please select a valid pricing package.';
    }

    if (
      state.budget &&
      !(budgetFormOptions as readonly string[]).includes(state.budget)
    ) {
      nextErrors.budget = 'Please select a valid budget range.';
    }

    if (!trimmedMessage) {
      nextErrors.message = 'Please share a short summary of your project requirements.';
    } else if (trimmedMessage.length < 10) {
      nextErrors.message = 'Please enter at least 10 characters describing your project.';
    } else if (trimmedMessage.length > 2000) {
      nextErrors.message = 'Project requirements must be 2,000 characters or fewer.';
    }

    if (!state.consent) {
      nextErrors.consent = 'Please confirm that you agree to be contacted by email.';
    }

    return nextErrors;
  };

  const buildMailtoHref = () => {
    const subjectParts = ['Website Project Enquiry'];
    if (form.packageChoice) subjectParts.push(form.packageChoice);
    else if (form.service) subjectParts.push(form.service);

    const lines = [
      `Hi Anuj,`,
      ``,
      `I would like to discuss a website project.`,
      ``,
      `Name: ${form.name.trim() || '(Not provided)'}`,
      form.business.trim() ? `Business Name: ${form.business.trim()}` : null,
      form.businessCategory ? `Business Category: ${form.businessCategory}` : null,
      `Required Service: ${form.service || 'Not specified'}`,
      form.packageChoice ? `Preferred Package: ${form.packageChoice}` : null,
      form.budget ? `Estimated Budget: ${form.budget}` : null,
      ``,
      `Project Requirements:`,
      form.message.trim() || '(Please describe your project here)',
    ].filter((line): line is string => line !== null);

    return `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      subjectParts.join(' — ')
    )}&body=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status.type === 'submitting') return;

    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        text: 'Please review the highlighted fields before submitting.',
      });
      return;
    }

    setErrors({});
    setStatus({ type: 'submitting' });

    if (isLocalOrPreviewHost()) {
      setStatus({
        type: 'preview-info',
        text: 'Live enquiry submission requires the production Netlify deployment. In this local/preview environment, please use the "Email Me Directly" button below to send your prefilled project enquiry.',
      });
      return;
    }

    const payload = new URLSearchParams({
      'form-name': 'project-enquiry',
      'bot-field': form.botField,
      name: form.name.trim(),
      business: form.business.trim(),
      email: form.email.trim(),
      'business-category': form.businessCategory,
      service: form.service,
      package: form.packageChoice,
      budget: form.budget,
      message: form.message.trim(),
      consent: form.consent ? 'yes' : 'no',
    });

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload.toString(),
      });

      const hasNetlifyHeader = Boolean(response.headers.get('x-nf-request-id'));
      const contentType = response.headers.get('content-type') || '';
      const responseText = contentType.includes('text/html')
        ? await response.text()
        : '';
      const isSpaShellFallback =
        !hasNetlifyHeader && responseText.includes('<div id="root">');

      if (!response.ok || isSpaShellFallback) {
        setStatus({
          type: 'error',
          text: 'Your enquiry could not be submitted. Please try again or contact me directly by email.',
        });
        return;
      }

      setStatus({
        type: 'success',
        text: 'Thank you! Your project enquiry has been submitted.',
      });
      setForm(initialFormState);
      setSelectedBanner(null);
      onClearPreselection();
    } catch {
      setStatus({
        type: 'error',
        text: 'Your enquiry could not be submitted. Please try again or contact me directly by email.',
      });
    }
  };

  const inputBaseClass =
    'w-full rounded bg-[var(--bg-primary)] border border-[var(--border-strong)] px-3.5 py-2.5 text-sm md:text-base text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[var(--accent-primary)] focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus:outline-none transition-colors';

  return (
    <div className="bg-[var(--bg-secondary)] border border-[var(--border-strong)] rounded-lg p-5 sm:p-8">
      {/* Visible Selected Package / Service Indicator */}
      {selectedBanner && (
        <div
          role="status"
          className="mb-5 p-3.5 rounded bg-[var(--accent-container)] text-[var(--accent-on-container)] border border-[var(--accent-primary)]/30 flex items-center justify-between gap-3"
        >
          <span className="text-xs sm:text-sm font-medium">
            Selected: <strong>{selectedBanner}</strong>
          </span>
          <button
            type="button"
            onClick={() => {
              setSelectedBanner(null);
              setForm((prev) => ({ ...prev, packageChoice: '' }));
              onClearPreselection();
            }}
            aria-label="Clear selected package"
            className="p-1 rounded hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

      <form
        name="project-enquiry"
        method="POST"
        data-netlify="true"
        netlify-honeypot="bot-field"
        noValidate
        onSubmit={handleSubmit}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        <input type="hidden" name="form-name" value="project-enquiry" />
        <p className="hidden" aria-hidden="true">
          <label>
            Do not fill this out if you are human:
            <input
              name="bot-field"
              value={form.botField}
              onChange={(e) => updateField('botField', e.target.value)}
            />
          </label>
        </p>

        {/* 1. Full Name */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="enquiry-name" className="text-xs md:text-sm font-semibold text-[var(--text-primary)]">
            Full name <span className="text-[var(--error)]" aria-hidden="true">*</span>
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            required
            maxLength={100}
            autoComplete="name"
            placeholder="Your full name"
            value={form.name}
            onChange={(e) => updateField('name', e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
            className={inputBaseClass}
          />
          {errors.name && (
            <span id="enquiry-name-error" className="text-xs text-[var(--error)]">
              {errors.name}
            </span>
          )}
        </div>

        {/* 2. Business Name */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="enquiry-business" className="text-xs md:text-sm font-semibold text-[var(--text-primary)]">
            Business name <span className="font-normal text-[var(--text-secondary)]">(optional)</span>
          </label>
          <input
            id="enquiry-business"
            name="business"
            type="text"
            maxLength={120}
            autoComplete="organization"
            placeholder="Your business or brand name"
            value={form.business}
            onChange={(e) => updateField('business', e.target.value)}
            aria-invalid={Boolean(errors.business)}
            aria-describedby={errors.business ? 'enquiry-business-error' : undefined}
            className={inputBaseClass}
          />
          {errors.business && (
            <span id="enquiry-business-error" className="text-xs text-[var(--error)]">
              {errors.business}
            </span>
          )}
        </div>

        {/* 3. Email Address */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="enquiry-email" className="text-xs md:text-sm font-semibold text-[var(--text-primary)]">
            Email address <span className="text-[var(--error)]" aria-hidden="true">*</span>
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            required
            maxLength={160}
            autoComplete="email"
            placeholder="you@business.com"
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'enquiry-email-error' : undefined}
            className={inputBaseClass}
          />
          {errors.email && (
            <span id="enquiry-email-error" className="text-xs text-[var(--error)]">
              {errors.email}
            </span>
          )}
        </div>

        {/* 4. Business Category */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="enquiry-category" className="text-xs md:text-sm font-semibold text-[var(--text-primary)]">
            Business category <span className="font-normal text-[var(--text-secondary)]">(optional)</span>
          </label>
          <select
            id="enquiry-category"
            name="business-category"
            value={form.businessCategory}
            onChange={(e) => updateField('businessCategory', e.target.value)}
            aria-invalid={Boolean(errors.businessCategory)}
            className={inputBaseClass}
          >
            <option value="">Select category</option>
            {businessCategoryOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.businessCategory && (
            <span className="text-xs text-[var(--error)]">
              {errors.businessCategory}
            </span>
          )}
        </div>

        {/* 5. Required Service */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="enquiry-service" className="text-xs md:text-sm font-semibold text-[var(--text-primary)]">
            Required service <span className="text-[var(--error)]" aria-hidden="true">*</span>
          </label>
          <select
            id="enquiry-service"
            name="service"
            required
            value={form.service}
            onChange={(e) => updateField('service', e.target.value)}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? 'enquiry-service-error' : undefined}
            className={inputBaseClass}
          >
            {serviceFormOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.service && (
            <span id="enquiry-service-error" className="text-xs text-[var(--error)]">
              {errors.service}
            </span>
          )}
        </div>

        {/* 6. Preferred Pricing Package */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="enquiry-package" className="text-xs md:text-sm font-semibold text-[var(--text-primary)]">
            Preferred pricing package <span className="font-normal text-[var(--text-secondary)]">(optional)</span>
          </label>
          <select
            id="enquiry-package"
            name="package"
            value={form.packageChoice}
            onChange={(e) => updateField('packageChoice', e.target.value)}
            aria-invalid={Boolean(errors.packageChoice)}
            className={inputBaseClass}
          >
            <option value="">Select package</option>
            {packageFormOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.packageChoice && (
            <span className="text-xs text-[var(--error)]">
              {errors.packageChoice}
            </span>
          )}
        </div>

        {/* 7. Estimated Budget */}
        <div className="sm:col-span-2 flex flex-col gap-1.5">
          <label htmlFor="enquiry-budget" className="text-xs md:text-sm font-semibold text-[var(--text-primary)]">
            Estimated budget <span className="font-normal text-[var(--text-secondary)]">(optional)</span>
          </label>
          <select
            id="enquiry-budget"
            name="budget"
            value={form.budget}
            onChange={(e) => updateField('budget', e.target.value)}
            aria-invalid={Boolean(errors.budget)}
            className={inputBaseClass}
          >
            <option value="">Select budget range</option>
            {budgetFormOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.budget && (
            <span className="text-xs text-[var(--error)]">
              {errors.budget}
            </span>
          )}
        </div>

        {/* 8. Project Requirements */}
        <div className="sm:col-span-2 flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label htmlFor="enquiry-message" className="text-xs md:text-sm font-semibold text-[var(--text-primary)]">
              Project requirements <span className="text-[var(--error)]" aria-hidden="true">*</span>
            </label>
            <span className="font-mono text-[11px] text-[var(--text-secondary)] tabular-nums">
              {form.message.length}/2000
            </span>
          </div>
          <textarea
            id="enquiry-message"
            name="message"
            rows={4}
            required
            maxLength={2000}
            placeholder="Tell me briefly about your business, pages or features needed, and your preferred timeline..."
            value={form.message}
            onChange={(e) => updateField('message', e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'enquiry-message-error' : undefined}
            className={inputBaseClass}
          />
          {errors.message && (
            <span id="enquiry-message-error" className="text-xs text-[var(--error)]">
              {errors.message}
            </span>
          )}
        </div>

        {/* 9. Consent Checkbox */}
        <div className="sm:col-span-2 flex flex-col gap-1.5">
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              id="enquiry-consent"
              name="consent"
              type="checkbox"
              required
              checked={form.consent}
              onChange={(e) => updateField('consent', e.target.checked)}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? 'enquiry-consent-error' : undefined}
              className="mt-1 h-4 w-4 rounded border-[var(--border-strong)] bg-[var(--bg-primary)] text-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)]"
            />
            <span className="text-xs md:text-sm text-[var(--text-secondary)] leading-relaxed">
              I agree to be contacted by email regarding my project enquiry.
            </span>
          </label>
          {errors.consent && (
            <span id="enquiry-consent-error" className="text-xs text-[var(--error)]">
              {errors.consent}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="sm:col-span-2 flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            disabled={status.type === 'submitting'}
            className="inline-flex items-center justify-center px-6 py-3 rounded bg-[var(--accent-primary)] text-[var(--accent-on)] font-semibold text-[15px] hover:opacity-90 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] transition-opacity duration-150 whitespace-nowrap"
          >
            {status.type === 'submitting'
              ? 'Sending your enquiry...'
              : 'Send Project Enquiry'}
          </button>

          <a
            href={buildMailtoHref()}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-strong)] font-semibold text-[15px] hover:border-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] transition-colors duration-150 whitespace-nowrap"
          >
            <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Email Me Directly</span>
          </a>
        </div>

        {/* Submission Status Feedback */}
        {status.type !== 'idle' && status.type !== 'submitting' && (
          <div
            role={status.type === 'error' ? 'alert' : 'status'}
            aria-live="polite"
            className={`sm:col-span-2 rounded-md p-3.5 text-sm flex items-start gap-2.5 border ${
              status.type === 'success'
                ? 'bg-[var(--success)]/15 border-[var(--success)]/40 text-[var(--text-primary)]'
                : status.type === 'preview-info'
                  ? 'bg-[var(--accent-container)] border-[var(--accent-primary)]/40 text-[var(--accent-on-container)]'
                  : 'bg-[var(--error)]/15 border-[var(--error)]/40 text-[var(--text-primary)]'
            }`}
          >
            {status.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-[var(--success)] shrink-0 mt-0.5" aria-hidden="true" />
            ) : status.type === 'preview-info' ? (
              <Info className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <AlertCircle className="w-4 h-4 text-[var(--error)] shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <span>{status.text}</span>
          </div>
        )}

        {/* Privacy Notice Link */}
        <div className="sm:col-span-2 pt-2 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
            <span>Submitted enquiries are processed through Netlify Forms solely to reply to your project enquiry.</span>
          </span>
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="text-[var(--accent-primary)] hover:underline font-medium whitespace-nowrap"
          >
            Read privacy notice
          </button>
        </div>
      </form>
    </div>
  );
}
