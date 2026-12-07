import {
  ArrowRight,
  Layers,
  MousePointerClick,
  RefreshCw,
  Store,
  UserSquare2,
  Wrench,
} from 'lucide-react';
import { services, type ServiceIconName } from '../data/services';

interface ServicesProps {
  onSelectService: (serviceFormValue: string) => void;
}

const iconMap: Record<ServiceIconName, typeof Store> = {
  storefront: Store,
  'mouse-pointer-click': MousePointerClick,
  'refresh-cw': RefreshCw,
  wrench: Wrench,
  layers: Layers,
  'user-square': UserSquare2,
};

export function Services({ onSelectService }: ServicesProps) {
  return (
    <section id="services" className="border-b border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-5 md:px-12 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-4 flex flex-col gap-3">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)] font-medium">
            Services
          </span>
          <h2 className="font-headline text-[28px] md:text-[40px] leading-tight font-bold tracking-tight text-[var(--text-primary)] text-balance">
            What I Can Build for You
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-[var(--text-secondary)] text-pretty">
            Focused web design and development services explained in plain language for small and medium-sized businesses.
          </p>
        </div>

        <div className="lg:col-span-8 flex flex-col divide-y divide-[var(--border-subtle)] border border-[var(--border-subtle)] rounded-lg bg-[var(--bg-secondary)]">
          {services.map((service) => {
            const IconComponent = iconMap[service.icon];
            return (
              <div
                key={service.id}
                className="p-5 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <IconComponent
                    className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-1">
                    <h3 className="font-headline text-base md:text-lg font-semibold text-[var(--text-primary)]">
                      {service.title}
                    </h3>
                    <p className="text-sm md:text-base text-[var(--text-secondary)] leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectService(service.formValue)}
                  className="self-start sm:self-center inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-[var(--bg-primary)] border border-[var(--border-strong)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Enquire</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
