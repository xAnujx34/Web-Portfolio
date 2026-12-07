import { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Globe,
  GraduationCap,
  MapPin,
  User,
} from 'lucide-react';
import { siteConfig } from '../config/site';

export function About() {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <section id="about" className="border-b border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-5 md:px-12 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Portrait Column (native 3:4 framing for crisp display) */}
        <div className="lg:col-span-5">
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-strong)] rounded-lg p-5 sm:p-6 max-w-sm mx-auto flex flex-col items-center gap-4">
            <div className="w-full max-w-[260px] rounded-md overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-primary)]">
              {!portraitFailed ? (
                <img
                  src={siteConfig.portraitUrl}
                  alt="Anuj Lingwal — Freelance Web Designer & Developer"
                  width={150}
                  height={200}
                  loading="lazy"
                  decoding="async"
                  onError={() => setPortraitFailed(true)}
                  className="w-full aspect-[3/4] object-cover object-top block"
                />
              ) : (
                <div className="w-full aspect-[3/4] bg-gradient-to-br from-[var(--bg-elevated)] to-[var(--bg-primary)] flex flex-col items-center justify-center gap-3 p-6 text-center">
                  <User className="w-12 h-12 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span className="font-headline text-lg font-semibold text-[var(--text-primary)]">
                    {siteConfig.name}
                  </span>
                  <span className="text-xs text-[var(--text-secondary)]">
                    {siteConfig.title}
                  </span>
                </div>
              )}
            </div>
            <div className="w-full pt-3 border-t border-[var(--border-subtle)] text-center flex flex-col gap-0.5">
              <span className="font-headline text-base font-semibold text-[var(--text-primary)]">
                {siteConfig.name}
              </span>
              <span className="text-xs text-[var(--text-secondary)]">
                {siteConfig.qualificationShort} · {siteConfig.locationShort}
              </span>
            </div>
          </div>
        </div>

        {/* Bio Column */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)] font-medium">
              About Me
            </span>
            <h2 className="font-headline text-[28px] md:text-[40px] leading-tight font-bold tracking-tight text-[var(--text-primary)]">
              Hi, I’m Anuj.
            </h2>
            <p className="font-headline text-base md:text-lg font-semibold text-[var(--text-secondary)]">
              {siteConfig.title}
            </p>
          </div>

          <div className="flex flex-col gap-4 text-base md:text-lg leading-relaxed text-[var(--text-secondary)] text-pretty">
            <p>
              I’m an MCA graduate and independent web designer and developer based in Dehradun, Uttarakhand. With a background in computer science and web development, I focus on creating modern, responsive and affordable websites that meet real business requirements.
            </p>
            <p>
              My goal is to help businesses across India establish a professional online presence without unnecessary complexity or excessive costs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[var(--border-subtle)]">
            <div className="flex items-center gap-2.5 text-sm text-[var(--text-primary)]">
              <GraduationCap className="w-4 h-4 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
              <span>{siteConfig.qualificationShort}</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-[var(--text-primary)]">
              <MapPin className="w-4 h-4 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
              <span>{siteConfig.location}</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-[var(--text-primary)]">
              <Globe className="w-4 h-4 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
              <span>Working with businesses across India</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-[var(--text-primary)]">
              <CheckCircle2 className="w-4 h-4 text-[var(--success)] shrink-0" aria-hidden="true" />
              <span>{siteConfig.availability}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-6 py-3 rounded bg-[var(--accent-primary)] text-[var(--accent-on)] font-semibold text-[15px] hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] transition-opacity duration-150 whitespace-nowrap"
            >
              Get in Touch
            </a>
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded bg-[var(--bg-secondary)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] text-sm font-medium text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] transition-colors duration-150 whitespace-nowrap"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded bg-[var(--bg-secondary)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] text-sm font-medium text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] transition-colors duration-150 whitespace-nowrap"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
