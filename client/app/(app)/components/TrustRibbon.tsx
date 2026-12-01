const STEPS: { index: string; title: string; copy: string }[] = [
  {
    index: "01",
    title: "Search the catalog",
    copy: "One search across every department and every seller.",
  },
  {
    index: "02",
    title: "Compare real listings",
    copy: "The seller, the price and the stock are shown on each item.",
  },
  {
    index: "03",
    title: "Check out once",
    copy: "Items from several sellers go into a single order.",
  },
];

export function TrustRibbon() {
  return (
    <section aria-label="How the directory works" className="mt-8 border-y border-line bg-line">
      <ul className="grid grid-cols-1 gap-px sm:grid-cols-3">
        {STEPS.map(({ index, title, copy }) => (
          <li key={index} className="flex items-start gap-4 bg-paper-bright px-4 py-5 sm:px-6">
            <span className="shrink-0 font-display text-headline-md text-steel tabular-nums">
              {index}
            </span>
            <div className="min-w-0">
              <span className="block text-headline-sm text-ink">{title}</span>
              <span className="mt-1 block text-body-sm text-text-secondary">{copy}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
