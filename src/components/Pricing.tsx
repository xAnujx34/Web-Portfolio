import { Check, Info } from 'lucide-react';
import {
  pricingConditions,
  pricingPackages,
  type PricingPackage,
} from '../data/pricing';
import { Maintenance } from './Maintenance';

interface PricingProps {
  onSelectPackage: (pkg: PricingPackage) => void;
  onSelectMaintenance: () => void;
}

export function Pricing({ onSelectPackage, onSelectMaintenance }: PricingProps) {
  return (
    <section id="pricing" className="border-b border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-5 md:px-12 py-16 md:py-24 flex flex-col gap-10 md:gap-12">
        <div className="flex flex-col items-start md:items-center md:text-center gap-3 max-w-2xl md:mx-auto">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)] font-medium">
            Pricing
          </span>
          <h2 className="font-headline text-[28px] md:text-[40px] leading-tight font-bold tracking-tight text-[var(--text-primary)] text-balance">
            Transparent Starting Packages
          </h2>
          <p className="text-sm md:text-base text-[var(--text-secondary)] text-pretty">
            Introductory starting prices. Final quotations depend on project scope and requirements.
          </p>
        </div>

        {/* 3 Package Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {pricingPackages.map((pkg) => {
            const isRecommended = Boolean(pkg.recommended);
            return (
              <article
                key={pkg.id}
                className={`h-full bg-[var(--bg-secondary)] rounded-lg p-6 md:p-8 flex flex-col justify-between gap-6 ${
                  isRecommended
                    ? 'border-2 border-[var(--accent-primary)]'
                    : 'border border-[var(--border-subtle)]'
                }`}
              >
                <div className="flex flex-col gap-5">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-xs font-semibold tracking-wider ${
                          isRecommended
                            ? 'text-[var(--accent-primary)]'
                            : 'text-[var(--text-secondary)]'
                        }`}
                      >
                        {pkg.name}
                      </span>
                      {pkg.badge && (
                        <span className="px-2.5 py-0.5 rounded bg-[var(--accent-primary)] text-[var(--accent-on)] text-xs font-semibold whitespace-nowrap">
                          {pkg.badge}
                        </span>
                      )}
                    </div>

                    <span className="text-xs text-[var(--text-secondary)]">
                      Starting at
                    </span>

                    <div className="font-headline text-3xl md:text-4xl font-bold text-[var(--text-primary)] tabular-nums">
                      {pkg.price}
                    </div>

                    <span className="text-xs font-medium text-[var(--accent-primary)]">
                      Estimated delivery: {pkg.delivery}
                    </span>
                  </div>

                  <ul
                    className={`flex flex-col gap-2.5 pt-4 border-t ${
                      isRecommended
                        ? 'border-[var(--border-strong)]'
                        : 'border-[var(--border-subtle)]'
                    }`}
                  >
                    {pkg.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]"
                      >
                        <Check
                          className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg)}
                  className={`inline-flex items-center justify-center w-full px-6 py-3 rounded font-semibold text-[15px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] transition-all duration-150 whitespace-nowrap ${
                    isRecommended
                      ? 'bg-[var(--accent-primary)] text-[var(--accent-on)] hover:opacity-90'
                      : 'bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-strong)] hover:border-[var(--accent-primary)]'
                  }`}
                >
                  Select {pkg.name.charAt(0) + pkg.name.slice(1).toLowerCase()} Package
                </button>
              </article>
            );
          })}
        </div>

        {/* Website Maintenance Panel */}
        <Maintenance onSelectMaintenance={onSelectMaintenance} />

        {/* Pricing Conditions & Exclusions */}
        <div className="bg-[var(--bg-secondary)] border border-[var(--border-subtle)] rounded-lg p-5 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 flex flex-col gap-2.5">
            <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
              <Info className="w-4 h-4 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
              <span>Pricing &amp; Timeline Conditions</span>
            </div>
            <ul className="flex flex-col gap-1.5 text-xs md:text-sm text-[var(--text-secondary)] leading-relaxed">
              {pricingConditions.notices.map((notice) => (
                <li key={notice}>{notice}</li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-2.5 lg:border-l lg:border-[var(--border-subtle)] lg:pl-6">
            <span className="text-sm font-semibold text-[var(--text-primary)]">
              Not automatically included in standard packages:
            </span>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs md:text-sm text-[var(--text-secondary)]">
              {pricingConditions.exclusions.map((exclusion) => (
                <li key={exclusion} className="flex items-center gap-2">
                  <span aria-hidden="true" className="text-[var(--text-secondary)]">
                    ·
                  </span>
                  <span>{exclusion}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
