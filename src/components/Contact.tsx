import { useState } from 'react';
import { ArrowUpRight, Check, Code2, Copy, Linkedin, Mail } from 'lucide-react';
import { siteConfig } from '../config/site';
import { EnquiryForm, type EnquiryPreselection } from './EnquiryForm';

interface ContactProps {
  preselection: EnquiryPreselection | null;
  onClearPreselection: () => void;
  onOpenPrivacy: () => void;
}

export function Contact({
  preselection,
  onClearPreselection,
  onOpenPrivacy,
}: ContactProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = siteConfig.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section id="contact">
      <div className="max-w-7xl mx-auto px-5 md:px-12 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)] font-medium">
              Contact
            </span>
            <h2 className="font-headline text-[28px] md:text-[40px] leading-tight font-bold tracking-tight text-[var(--text-primary)] text-balance">
              Let’s Build Something Great.
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-[var(--text-secondary)] text-pretty">
              Have a business idea or need a better website? Tell me about your project and let’s discuss how I can help.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {/* Email Card + Copy Action */}
            <div className="bg-[var(--bg-secondary)] border border-[var(--border-subtle)] rounded-md p-4 flex flex-col gap-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center justify-between gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded-sm"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Mail
                    className="w-5 h-5 text-[var(--accent-primary)] shrink-0"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col min-w-0">
                    <span className="font-headline text-sm font-semibold text-[var(--text-primary)]">
                      Email
                    </span>
                    <span className="text-sm text-[var(--text-secondary)] group-hover:text-[var(--accent-primary)] transition-colors truncate">
                      {siteConfig.email}
                    </span>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-[var(--text-secondary)] group-hover:text-[var(--accent-primary)] shrink-0"
                  aria-hidden="true"
                />
              </a>

              <div className="pt-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[var(--bg-primary)] border border-[var(--border-strong)] hover:border-[var(--accent-primary)] text-xs font-medium text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[var(--success)]" aria-hidden="true" />
                      <span>Copied Email Address</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Email Address</span>
                    </>
                  )}
                </button>
                <span className="sr-only" role="status" aria-live="polite">
                  {copied ? 'Email address copied to clipboard.' : ''}
                </span>
              </div>
            </div>

            {/* LinkedIn */}
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[var(--bg-secondary)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] rounded-md p-4 flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <Linkedin
                  className="w-5 h-5 text-[var(--accent-primary)] shrink-0"
                  aria-hidden="true"
                />
                <div className="flex flex-col min-w-0">
                  <span className="font-headline text-sm font-semibold text-[var(--text-primary)]">
                    LinkedIn
                  </span>
                  <span className="text-sm text-[var(--text-secondary)] truncate">
                    {siteConfig.linkedinHandle}
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[var(--text-secondary)] shrink-0" aria-hidden="true" />
            </a>

            {/* GitHub */}
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[var(--bg-secondary)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] rounded-md p-4 flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <Code2
                  className="w-5 h-5 text-[var(--accent-primary)] shrink-0"
                  aria-hidden="true"
                />
                <div className="flex flex-col min-w-0">
                  <span className="font-headline text-sm font-semibold text-[var(--text-primary)]">
                    GitHub
                  </span>
                  <span className="text-sm text-[var(--text-secondary)] truncate">
                    {siteConfig.githubHandle}
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[var(--text-secondary)] shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <EnquiryForm
            preselection={preselection}
            onClearPreselection={onClearPreselection}
            onOpenPrivacy={onOpenPrivacy}
          />
        </div>
      </div>
    </section>
  );
}
