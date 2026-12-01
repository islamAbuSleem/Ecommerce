import type { BrandCopy } from "./AuthShell";
import { FeatureGrid } from "./FeatureGrid";

const FACTS: { index: string; title: string; copy: string }[] = [
  {
    index: "01",
    title: "Browse six departments",
    copy: "One directory for the whole catalog, from every approved seller.",
  },
  {
    index: "02",
    title: "Compare real listings",
    copy: "Seller, price, and live stock are shown on every item.",
  },
  {
    index: "03",
    title: "Check out once",
    copy: "Items from several sellers become a single order.",
  },
];

export function BrandPanel({ brand }: { brand: BrandCopy }) {
  return (
    <div className="flex w-full flex-col justify-between gap-10">
      <div>
        <h2 className="font-display text-headline-lg text-ink">{brand.headline}</h2>
        <p className="mt-4 max-w-md text-body-md text-text-secondary">{brand.subcopy}</p>
      </div>

      <ul className="border-t border-line">
        {FACTS.map(({ index, title, copy }) => (
          <li key={index} className="flex gap-4 border-b border-line py-4">
            <span className="shrink-0 font-display text-headline-sm text-steel tabular-nums">
              {index}
            </span>
            <div className="min-w-0">
              <span className="block text-headline-sm text-ink">{title}</span>
              <span className="mt-1 block text-body-sm text-text-secondary">{copy}</span>
            </div>
          </li>
        ))}
      </ul>

      <FeatureGrid />
    </div>
  );
}
