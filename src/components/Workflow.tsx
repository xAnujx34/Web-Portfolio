const workflowSteps = [
  {
    step: '01',
    title: 'Discuss Requirements',
    description:
      'Understand business goals, requirements, available content and expected website functionality.',
  },
  {
    step: '02',
    title: 'Design & Development',
    description:
      'Create and develop the website based on the approved project scope.',
  },
  {
    step: '03',
    title: 'Review & Revisions',
    description:
      'Share a website preview and complete the agreed number of revisions.',
  },
  {
    step: '04',
    title: 'Launch & Handover',
    description:
      'Deploy the approved website and provide relevant source code and handover instructions as agreed.',
  },
];

export function Workflow() {
  return (
    <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      <div className="max-w-7xl mx-auto px-5 md:px-12 py-16 md:py-24 flex flex-col gap-10 md:gap-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)] font-medium">
              Work Process
            </span>
            <h2 className="font-headline text-[28px] md:text-[40px] leading-tight font-bold tracking-tight text-[var(--text-primary)] text-balance">
              Four Clear Steps from Idea to Launch
            </h2>
          </div>

          <div className="px-4 py-3 rounded bg-[var(--bg-primary)] border border-[var(--border-strong)] max-w-xl">
            <p className="text-xs md:text-sm text-[var(--text-primary)] leading-relaxed">
              <strong>Payment Policy:</strong> 50% advance before development begins · Remaining 50% after client approval and before final handover.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {workflowSteps.map((item) => (
            <div
              key={item.step}
              className="p-6 rounded-md bg-[var(--bg-primary)] border border-[var(--border-subtle)] flex flex-col gap-3"
            >
              <span className="font-mono text-sm font-bold text-[var(--accent-primary)] tabular-nums">
                {item.step}
              </span>
              <h3 className="font-headline text-lg font-semibold text-[var(--text-primary)]">
                {item.title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <p className="text-xs md:text-sm text-[var(--text-secondary)]">
          Additional requirements and revisions outside the agreed scope may incur additional charges.
        </p>
      </div>
    </section>
  );
}
