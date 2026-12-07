import { useState } from 'react';
import { Banknote, CheckCircle2, Globe } from 'lucide-react';
import { siteConfig } from '../config/site';
import { projects } from '../data/projects';

export function Hero() {
  const [activePreviewId, setActivePreviewId] = useState(projects[0].id);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeProject =
    projects.find((p) => p.id === activePreviewId) ?? projects[0];
  const secondaryProjects = projects.filter((p) => p.id !== activeProject.id);
  const mobileFeatured = projects[2];

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[var(--border-subtle)]"
    >
      <div
        className="hero-accent-light absolute inset-0 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 md:px-12 py-14 md:py-24 relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Copy Column */}
        <div className="lg:col-span-6 flex flex-col items-start gap-5 md:gap-6 animate-hero-enter">
          <div className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-primary)]">
            <CheckCircle2
              className="w-4 h-4 text-[var(--success)] shrink-0"
              aria-hidden="true"
            />
            <span>{siteConfig.availability}</span>
          </div>

          <h1 className="font-headline text-[32px] leading-[1.18] sm:text-5xl lg:text-[56px] lg:leading-[1.12] tracking-[-0.02em] font-bold text-[var(--text-primary)] text-balance max-w-2xl">
            I Build Websites That Work for Your Business.
          </h1>

          <p className="text-base md:text-lg leading-relaxed text-[var(--text-secondary)] max-w-prose text-pretty">
            I’m Anuj Lingwal, a freelance web designer and developer helping
            businesses across India establish a professional online presence with
            fast, modern and affordable websites.
          </p>

          <div className="flex flex-col sm:flex-row w-full sm:w-auto items-stretch sm:items-center gap-3 sm:gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded bg-[var(--accent-primary)] text-[var(--accent-on)] font-semibold text-[15px] hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] transition-opacity duration-150 whitespace-nowrap shrink-0"
            >
              Get a Free Quote
            </a>

            <a
              href="#work"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-strong)] font-semibold text-[15px] hover:border-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Explore My Work
            </a>
          </div>

          <div className="flex items-center gap-3 pt-4 border-t border-[var(--border-subtle)] w-full">
            <Banknote
              className="w-5 h-5 text-[var(--accent-primary)] shrink-0"
              aria-hidden="true"
            />
            <span className="text-sm md:text-base text-[var(--text-primary)] tabular-nums">
              Professional websites starting at{' '}
              <strong className="font-headline font-semibold text-[var(--accent-primary)]">
                {siteConfig.startingPrice}
              </strong>
            </span>
          </div>
        </div>

        {/* Right Desktop & Mobile Showcase Composition */}
        <div className="lg:col-span-6 relative lg:pb-12 lg:pr-8">
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-strong)] rounded-lg overflow-hidden">
            {/* Browser Bar */}
            <div className="px-4 py-3 bg-[var(--bg-elevated)] border-b border-[var(--border-subtle)] flex items-center justify-between gap-2">
              <div className="hidden sm:flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]" />
              </div>
              <div className="px-3 py-1 rounded bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-secondary)] truncate max-w-[210px] sm:max-w-xs">
                {activeProject.displayUrl}
              </div>
              <span className="text-xs font-medium text-[var(--text-secondary)] whitespace-nowrap shrink-0">
                {activeProject.projectType}
              </span>
            </div>

            {/* Active Project Preview Image */}
            <div className="w-full h-52 sm:h-72 bg-[var(--bg-primary)] overflow-hidden">
              {!failedImages[activeProject.id] ? (
                <img
                  src={activeProject.screenshotUrl}
                  alt={activeProject.screenshotAlt}
                  width={960}
                  height={540}
                  loading="eager"
                  fetchPriority="high"
                  referrerPolicy="no-referrer"
                  onError={() => markImageFailed(activeProject.id)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-6 text-center bg-gradient-to-br from-[var(--bg-elevated)] to-[var(--bg-primary)]">
                  <Globe className="w-8 h-8 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span className="font-headline font-semibold text-base text-[var(--text-primary)]">
                    {activeProject.name}
                  </span>
                  <span className="text-xs text-[var(--text-secondary)]">
                    {activeProject.category} · {activeProject.projectType}
                  </span>
                </div>
              )}
            </div>

            {/* Secondary Switcher Thumbnails (Desktop & Tablet) */}
            <div className="hidden sm:grid p-4 bg-[var(--bg-secondary)] border-t border-[var(--border-subtle)] grid-cols-2 gap-3 lg:pr-44">
              {secondaryProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setActivePreviewId(project.id)}
                  className="p-2.5 rounded bg-[var(--bg-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] flex items-center gap-2.5 text-left transition-colors duration-150"
                >
                  {!failedImages[`thumb-${project.id}`] ? (
                    <img
                      src={project.screenshotUrl}
                      alt={`${project.name} concept thumbnail`}
                      width={40}
                      height={40}
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed(`thumb-${project.id}`)}
                      className="w-10 h-10 object-cover rounded-sm shrink-0"
                    />
                  ) : (
                    <span className="w-10 h-10 rounded-sm bg-[var(--bg-elevated)] flex items-center justify-center shrink-0">
                      <Globe className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
                    </span>
                  )}
                  <div className="flex flex-col min-w-0">
                    <span className="font-headline text-xs font-semibold text-[var(--text-primary)] truncate">
                      {project.shortName}
                    </span>
                    <span className="text-[11px] text-[var(--text-secondary)] truncate">
                      {project.category}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Overlapping Mobile Frame (Desktop) */}
          <div className="hidden lg:block absolute bottom-0 right-0 w-44 bg-[var(--bg-primary)] border-2 border-[var(--border-strong)] rounded-xl overflow-hidden">
            <div className="px-3 py-2 bg-[var(--bg-elevated)] border-b border-[var(--border-subtle)] flex items-center justify-between">
              <span className="text-xs font-medium text-[var(--text-secondary)]">
                Mobile View
              </span>
              <span className="w-6 h-1 rounded-full bg-[var(--border-strong)]" aria-hidden="true" />
            </div>
            <div className="w-full h-32 bg-[var(--bg-secondary)]">
              {!failedImages['mobile-card'] ? (
                <img
                  src={mobileFeatured.screenshotUrl}
                  alt={mobileFeatured.screenshotAlt}
                  width={320}
                  height={200}
                  referrerPolicy="no-referrer"
                  onError={() => markImageFailed('mobile-card')}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[var(--bg-elevated)]">
                  <Globe className="w-6 h-6 text-[var(--accent-primary)]" aria-hidden="true" />
                </div>
              )}
            </div>
            <div className="p-3 bg-[var(--bg-secondary)] flex flex-col gap-0.5">
              <span className="font-headline text-sm font-semibold text-[var(--text-primary)] leading-snug">
                {mobileFeatured.name}
              </span>
              <span className="text-xs text-[var(--text-secondary)]">
                {mobileFeatured.mobileSummary}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
