import type { ListParams } from "@/services/products.service";
import { Icon } from "@/components/ui/components/Icon";

export const MAX_PRICE_LIMIT = 1000;
const PRICE_STEP = 10;

type Props = {
  activeCategory: string | null;
  activePill: string;
  pills: { id: string; label: string; params: Partial<ListParams> }[];
  tags: { id: string; label: string }[];
  maxPrice: number | null;
  onMaxPrice: (value: number | null) => void;
  onToggleCategory: (id: string) => void;
  onSelectPill: (id: string) => void;
};

export function FilterSidebar({ activeCategory, activePill, pills, tags, maxPrice, onMaxPrice, onToggleCategory, onSelectPill }: Props) {
  const controls = (
    <div className="space-y-5">
      <section>
        <h2 className="text-label-sm uppercase tracking-[0.12em] text-steel">Departments</h2>
        <div className="mt-2.5 space-y-0.5">
          {tags.map(({ id, label }) => {
            const active = activeCategory === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onToggleCategory(id)}
                aria-pressed={active}
                className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-md px-2 py-2 text-left text-body-sm transition-colors ${
                  active
                    ? "bg-accent-light font-semibold text-accent"
                    : "text-text-secondary hover:bg-paper-warm hover:text-ink"
                }`}
              >
                <span>{label}</span>
                <span
                  aria-hidden="true"
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border ${
                    active
                      ? "border-accent bg-accent text-paper-bright"
                      : "border-line bg-surface"
                  }`}
                >
                  {active && <Icon size="xs">check</Icon>}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="border-t border-line-soft pt-5">
        <h2 className="text-label-sm uppercase tracking-[0.12em] text-steel">Refine</h2>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {pills.filter((p) => p.id !== "all").map(({ id, label }) => {
            const active = activePill === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectPill(active ? "all" : id)}
                aria-pressed={active}
                className={`inline-flex min-h-11 items-center rounded-lg border px-2.5 text-body-sm font-medium transition-colors ${
                  active
                    ? "border-accent bg-accent text-paper-bright"
                    : "border-line bg-surface text-text-secondary hover:border-accent hover:text-accent"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </section>

      <section className="border-t border-line-soft pt-5">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-label-sm uppercase tracking-[0.12em] text-steel">Price</h2>
          <span aria-live="polite" className="text-body-sm font-medium text-ink">
            {maxPrice == null ? "Any price" : `Up to $${maxPrice}`}
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={MAX_PRICE_LIMIT}
          step={PRICE_STEP}
          value={maxPrice ?? MAX_PRICE_LIMIT}
          onChange={(e) => {
            const next = Number(e.target.value);
            onMaxPrice(next >= MAX_PRICE_LIMIT ? null : next);
          }}
          aria-label="Maximum price"
          aria-valuetext={maxPrice == null ? "Any price" : `Up to $${maxPrice}`}
          className="mt-3 h-11 w-full cursor-pointer accent-accent"
        />
        <div className="mt-1 flex justify-between text-caption text-steel">
          <span>$0</span>
          <span>$1,000+</span>
        </div>
        {maxPrice != null && (
          <button
            type="button"
            onClick={() => onMaxPrice(null)}
            className="mt-2 inline-flex min-h-11 items-center text-body-sm font-medium text-accent underline-offset-4 hover:underline"
          >
            Clear price filter
          </button>
        )}
      </section>

      <section className="rounded-lg bg-paper-warm p-4">
        <div className="flex items-center gap-2 text-accent">
          <Icon size="sm">storefront</Icon>
          <h2 className="text-label-md text-ink">Seller status</h2>
        </div>
        <p className="mt-1.5 text-caption text-text-secondary">
          Verified sellers have an approved seller account. Prices, stock and shipping are set per
          listing by the seller.
        </p>
      </section>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:col-span-3 lg:block">
        <div className="rounded-xl border border-line bg-surface p-5 lg:sticky lg:top-24">
          {controls}
        </div>
      </aside>

      <details className="order-first rounded-xl border border-line bg-surface lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 text-label-md text-ink [&::-webkit-details-marker]:hidden">
          Filters
          <Icon size="md" className="text-steel">
            tune
          </Icon>
        </summary>
        <div className="border-t border-line-soft p-5">{controls}</div>
      </details>
    </>
  );
}
