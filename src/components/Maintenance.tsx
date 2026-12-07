import { Check } from 'lucide-react';
import { maintenancePlan } from '../data/pricing';

interface MaintenanceProps {
  onSelectMaintenance: () => void;
}

export function Maintenance({ onSelectMaintenance }: MaintenanceProps) {
  return (
    <div className="bg-[var(--bg-secondary)] border border-[var(--border-strong)] rounded-lg p-5 md:p-6 flex flex-col gap-5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h3 className="font-headline text-lg md:text-xl font-semibold text-[var(--text-primary)]">
              {maintenancePlan.title}
            </h3>
            <span className="font-mono text-xs md:text-sm font-semibold text-[var(--accent-primary)] tabular-nums">
              {maintenancePlan.price}
            </span>
          </div>

          <ul className="flex flex-wrap gap-x-5 gap-y-1.5 pt-1">
            {maintenancePlan.inclusions.map((item) => (
              <li
                key={item}
                className="flex items-center gap-1.5 text-xs md:text-sm text-[var(--text-primary)]"
              >
                <Check
                  className="w-3.5 h-3.5 text-[var(--accent-primary)] shrink-0"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          onClick={onSelectMaintenance}
          className="self-start md:self-center shrink-0 px-5 py-2.5 rounded bg-[var(--bg-elevated)] border border-[var(--border-strong)] hover:border-[var(--accent-primary)] font-semibold text-sm text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] transition-colors duration-150 whitespace-nowrap"
        >
          Enquire About Maintenance
        </button>
      </div>

      <p className="text-xs text-[var(--text-secondary)] pt-3 border-t border-[var(--border-subtle)] leading-relaxed">
        {maintenancePlan.clarifications.join(' ')}
      </p>
    </div>
  );
}
