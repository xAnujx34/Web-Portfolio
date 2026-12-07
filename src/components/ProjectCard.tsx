import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Globe, Maximize2 } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectCardProps {
  project: ProjectItem;
  onInspectImage: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onInspectImage }: ProjectCardProps) {
  const [imageError, setImageError] = useState(false);
  const imageRight = project.imagePosition === 'right';

  const browserPane = (
    <div
      className={`lg:col-span-7 bg-[var(--bg-primary)] flex flex-col ${
        imageRight
          ? 'lg:order-2 lg:border-l border-b lg:border-b-0 border-[var(--border-subtle)]'
          : 'lg:order-1 lg:border-r border-b lg:border-b-0 border-[var(--border-subtle)]'
      }`}
    >
      <div className="px-4 py-3 bg-[var(--bg-elevated)] border-b border-[var(--border-subtle)] flex items-center justify-between gap-2">
        <div className="hidden sm:flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]" />
        </div>
        <span className="font-mono text-xs text-[var(--text-secondary)] truncate">
          {project.displayUrl}
        </span>
        <span className="text-xs font-medium text-[var(--text-secondary)] whitespace-nowrap shrink-0">
          {project.projectType}
        </span>
      </div>

      <button
        type="button"
        onClick={() => onInspectImage(project)}
        aria-label={`Inspect larger preview of ${project.name}`}
        className="group relative w-full h-56 sm:h-80 lg:h-full lg:min-h-[380px] overflow-hidden bg-[var(--bg-primary)] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-primary)]"
      >
        {!imageError ? (
          <img
            src={project.screenshotUrl}
            alt={project.screenshotAlt}
            width={960}
            height={600}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-6 text-center bg-gradient-to-br from-[var(--bg-elevated)] to-[var(--bg-primary)]">
            <Globe className="w-8 h-8 text-[var(--accent-primary)]" aria-hidden="true" />
            <span className="font-headline font-semibold text-lg text-[var(--text-primary)]">
              {project.name}
            </span>
            <span className="text-xs text-[var(--text-secondary)]">
              {project.category} · {project.projectType}
            </span>
          </div>
        )}

        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-[var(--bg-primary)]/90 border border-[var(--border-strong)] text-xs font-medium text-[var(--text-primary)] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span>Preview</span>
        </span>
      </button>
    </div>
  );

  const detailsPane = (
    <div
      className={`lg:col-span-5 p-5 sm:p-8 flex flex-col justify-between gap-6 ${
        imageRight ? 'lg:order-1' : 'lg:order-2'
      }`}
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
          <span className="text-[var(--accent-primary)] font-semibold">
            {project.category}
          </span>
          <span aria-hidden="true">·</span>
          <span>{project.projectType}</span>
        </div>

        <h3 className="font-headline text-2xl md:text-[28px] font-semibold tracking-tight text-[var(--text-primary)]">
          {project.name}
        </h3>

        <p className="text-sm md:text-base leading-relaxed text-[var(--text-secondary)] text-pretty">
          {project.description}
        </p>

        <ul className="flex flex-col gap-2 pt-3 border-t border-[var(--border-subtle)]">
          {project.features.map((feature) => (
            <li
              key={feature}
              className="flex items-center gap-2.5 text-sm text-[var(--text-primary)]"
            >
              <CheckCircle2
                className="w-4 h-4 text-[var(--accent-primary)] shrink-0"
                aria-hidden="true"
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-4">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-[var(--accent-primary)] text-[var(--accent-on)] font-semibold text-[15px] hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-secondary)] transition-opacity duration-150 whitespace-nowrap"
        >
          <span>View Live Website</span>
          <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </div>
  );

  return (
    <article className="bg-[var(--bg-secondary)] border border-[var(--border-subtle)] rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
      {browserPane}
      {detailsPane}
    </article>
  );
}
