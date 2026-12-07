import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { projects, type ProjectItem } from '../data/projects';
import { ProjectCard } from './ProjectCard';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section id="work" className="border-b border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-5 md:px-12 py-16 md:py-24 flex flex-col gap-10 md:gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)] font-medium">
              Selected Work
            </span>
            <h2 className="font-headline text-[28px] md:text-[40px] leading-tight font-bold tracking-tight text-[var(--text-primary)] text-balance">
              Selected Work
            </h2>
            <p className="text-sm md:text-base text-[var(--text-secondary)] text-pretty">
              Explore my website concepts designed for real-world business requirements across different industries.
            </p>
          </div>

          <p className="text-xs md:text-sm text-[var(--text-secondary)] md:text-right max-w-xs">
            Concept projects built to demonstrate responsive design, clarity, and speed.
          </p>
        </div>

        <div className="flex flex-col gap-8 md:gap-10">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onInspectImage={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Preview Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-4xl bg-[var(--bg-secondary)] border border-[var(--border-strong)] rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 sm:px-6 py-3.5 bg-[var(--bg-elevated)] border-b border-[var(--border-subtle)] flex items-center justify-between gap-4">
              <div className="min-w-0">
                <h3
                  id="lightbox-title"
                  className="font-headline text-base sm:text-lg font-semibold text-[var(--text-primary)] truncate"
                >
                  {selectedProject.name}
                </h3>
                <p className="text-xs text-[var(--text-secondary)]">
                  {selectedProject.category} · {selectedProject.projectType}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-[var(--accent-primary)] text-[var(--accent-on)] text-xs font-semibold hover:opacity-90 whitespace-nowrap"
                >
                  <span>Visit Live</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close preview"
                  className="inline-flex items-center justify-center w-9 h-9 rounded bg-[var(--bg-primary)] border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="bg-[var(--bg-primary)] max-h-[75vh] overflow-auto">
              <img
                src={selectedProject.screenshotUrl}
                alt={selectedProject.screenshotAlt}
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
