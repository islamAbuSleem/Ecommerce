import type { BrandCopy } from "./AuthShell";
import { FeatureGrid } from "./FeatureGrid";

export function BrandPanel({ brand }: { brand: BrandCopy }) {
  return (
    <div className="flex h-full w-full flex-col justify-center gap-8">
      <div>
        <h2 className="font-display text-headline-lg text-ink">{brand.headline}</h2>
        <p className="mt-4 max-w-md text-body-md text-text-secondary">{brand.subcopy}</p>
      </div>

      <FeatureGrid />
    </div>
  );
}
