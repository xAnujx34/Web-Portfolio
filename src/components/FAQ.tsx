import { useRef, useState, type KeyboardEvent } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqItems } from '../data/faq';

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0].id);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const lastIndex = faqItems.length - 1;
    let nextIndex: number | null = null;

    if (event.key === 'ArrowDown') {
      nextIndex = index === lastIndex ? 0 : index + 1;
    } else if (event.key === 'ArrowUp') {
      nextIndex = index === 0 ? lastIndex : index - 1;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = lastIndex;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      buttonRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      <div className="max-w-4xl mx-auto px-5 md:px-12 py-16 md:py-24 flex flex-col gap-10">
        <div className="flex flex-col items-start md:items-center md:text-center gap-2">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)] font-medium">
            FAQ
          </span>
          <h2 className="font-headline text-[28px] md:text-[40px] leading-tight font-bold tracking-tight text-[var(--text-primary)]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {faqItems.map((item, index) => {
            const isOpen = openId === item.id;
            const buttonId = `faq-button-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div
                key={item.id}
                className="bg-[var(--bg-primary)] border border-[var(--border-subtle)] rounded-md overflow-hidden"
              >
                <h3>
                  <button
                    ref={(el) => {
                      buttonRefs.current[index] = el;
                    }}
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(item.id)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className="w-full flex items-center justify-between gap-4 px-5 md:px-6 py-4 text-left hover:bg-[var(--bg-elevated)]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-primary)] transition-colors duration-150"
                  >
                    <span className="font-semibold text-sm md:text-base text-[var(--text-primary)]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[var(--text-secondary)] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[var(--accent-primary)]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="px-5 md:px-6 pb-4 pt-2 border-t border-[var(--border-subtle)] text-sm md:text-base text-[var(--text-secondary)] leading-relaxed"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
