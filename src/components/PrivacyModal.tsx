import { useEffect } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { siteConfig } from '../config/site';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[var(--bg-secondary)] border border-[var(--border-strong)] rounded-lg p-6 flex flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-3 border-b border-[var(--border-subtle)]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[var(--accent-primary)]" aria-hidden="true" />
            <h3
              id="privacy-modal-title"
              className="font-headline text-lg font-semibold text-[var(--text-primary)]"
            >
              Privacy Notice
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close privacy notice"
            className="inline-flex items-center justify-center w-8 h-8 rounded bg-[var(--bg-primary)] border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-3 text-sm text-[var(--text-secondary)] leading-relaxed">
          <p>
            When you submit a project enquiry on this website, the details you provide (such as your name, optional business name, email address, selected service/package, and project requirements) are processed and stored through <strong className="text-[var(--text-primary)]">Netlify Forms</strong>.
          </p>
          <p>
            Your enquiry information is used exclusively to review your requirements and reply to you by email regarding your website project. It is never sold, shared with third-party marketers, or stored in browser <code className="font-mono text-xs">localStorage</code>.
          </p>
          <p>
            Only your light/dark theme preference is saved locally in <code className="font-mono text-xs">localStorage</code>. For questions or to request removal of a previous enquiry, contact{' '}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-[var(--accent-primary)] hover:underline"
            >
              {siteConfig.email}
            </a>
            .
          </p>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded bg-[var(--accent-primary)] text-[var(--accent-on)] text-sm font-semibold hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
