const benefits = [
  {
    code: '01',
    title: 'Affordable and transparent pricing',
    description: 'Clear starting rates designed for Indian small and medium businesses.',
  },
  {
    code: '02',
    title: 'Responsive mobile-first websites',
    description: 'Legible, tap-friendly layouts built for smartphone and desktop visitors.',
  },
  {
    code: '03',
    title: 'Performance-focused development',
    description: 'Lightweight code and optimized assets tuned for fast page loads.',
  },
  {
    code: '04',
    title: 'Personalized website design',
    description: 'Tailored to your business goals and customers rather than generic templates.',
  },
  {
    code: '05',
    title: 'Clear project scope and revision policy',
    description: 'Agreed deliverables, revision counts, and timelines before work begins.',
  },
];

export function WhyWorkWithMe() {
  return (
    <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      <div className="max-w-7xl mx-auto px-5 md:px-12 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col gap-3">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)] font-medium">
            Why Work With Me
          </span>
          <h2 className="font-headline text-[28px] md:text-[40px] leading-tight font-bold tracking-tight text-[var(--text-primary)] text-balance">
            Direct, Honest Work Built Around Your Goals
          </h2>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {benefits.map((item, idx) => (
            <div
              key={item.code}
              className={`p-5 rounded-md bg-[var(--bg-primary)] border border-[var(--border-subtle)] flex flex-col gap-2 ${
                idx === benefits.length - 1 ? 'sm:col-span-2' : ''
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-bold text-[var(--accent-primary)] tabular-nums">
                  {item.code}
                </span>
                <h3 className="font-headline text-base font-semibold text-[var(--text-primary)]">
                  {item.title}
                </h3>
              </div>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
