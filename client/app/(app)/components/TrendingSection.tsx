import Link from "next/link";
import { ProductCard } from "@/components/products/components/ProductCard";
import { isVerifiedSeller } from "@/components/products/sellers";
import type { Product } from "@/services/products.service";
import { Icon } from "@/components/ui/components/Icon";

// Text-only pills (no emojis). Labels map to client-side filters over the
// top-rated feed so they stay functional without new BE query params.
export const TRENDING_PILLS: { id: string; label: string }[] = [
  { id: "all", label: "All items" },
  { id: "verified", label: "Approved sellers" },
  { id: "top-rated", label: "Top rated 4.8+" },
  { id: "shipping", label: "Free shipping" },
];

type Props = {
  products: Product[];
  loading: boolean;
  error: string | null;
  activePill: string;
  onPillChange: (id: string) => void;
  onRetry: () => void;
};

export function TrendingSection({ products, loading, error, activePill, onPillChange, onRetry }: Props) {
  return (
    <section aria-labelledby="selection-heading" className="py-10 lg:py-14">
      <div className="mb-6 flex flex-col gap-4 border-b border-line pb-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 id="selection-heading" className="text-headline-lg text-ink">
            Curated selection
          </h2>
          <p className="mt-2 max-w-xl text-body-sm text-text-secondary">
            A rotating set of items from across the departments, ordered by buyer rating.
          </p>
        </div>
        <div
          role="group"
          aria-label="Filter the curated selection"
          className="flex items-center gap-2 overflow-x-auto pb-1"
        >
          {TRENDING_PILLS.map(({ id, label }) => {
            const active = activePill === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onPillChange(id)}
                aria-pressed={active}
                className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-medium whitespace-nowrap transition-colors ${
                  active
                    ? "border-accent bg-accent text-paper-bright"
                    : "border-line bg-paper-bright text-text-secondary hover:border-accent hover:text-ink"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div aria-busy={loading}>
        {loading ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4" aria-label="Loading the curated selection">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="flex flex-col rounded-xl border border-line bg-paper-bright p-2.5">
                <div className="aspect-square w-full animate-pulse rounded-lg bg-paper-warm" />
                <div className="space-y-2 pt-2">
                  <div className="h-3 animate-pulse rounded bg-paper-warm" />
                  <div className="h-3 w-2/3 animate-pulse rounded bg-paper-warm" />
                  <div className="h-4 w-1/3 animate-pulse rounded bg-paper-warm" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="flex flex-col items-center gap-3 rounded-xl border border-line bg-paper-bright p-10 text-center">
            <Icon size="xl" className="text-steel">
              error
            </Icon>
            <p className="text-headline-sm text-ink">The catalog could not be loaded</p>
            <p className="text-body-sm text-text-secondary">{error}</p>
            <button
              type="button"
              onClick={onRetry}
              className="mt-1 inline-flex min-h-11 items-center rounded-lg bg-accent px-4 text-sm font-semibold text-paper-bright transition-colors hover:bg-accent-dark"
            >
              Try again
            </button>
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-xl border border-line bg-paper-bright p-10 text-center">
            <Icon size="xl" className="text-steel">
              search_off
            </Icon>
            <p className="text-headline-sm text-ink">No items match this filter</p>
            <p className="text-body-sm text-text-secondary">
              Clear the filter to see the full selection.
            </p>
            <button
              type="button"
              onClick={() => onPillChange("all")}
              className="mt-1 rounded-lg border border-line bg-surface min-h-11 px-4 text-sm font-semibold text-ink transition-colors hover:bg-surface-secondary"
            >
              Show all items
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={{
                  id: product.id,
                  name: product.name,
                  price: product.price,
                  image: product.images[0] ?? null,
                  sellerName: product.seller?.fullName ?? null,
                  sellerVerified: isVerifiedSeller(product.seller?.sellerStatus),
                  status: product.status,
                  stock: product.stock,
                  ratingAvg: product.ratingAvg,
                  ratingCount: product.ratingCount,
                  freeShipping: product.freeShipping,
                }}
              />
            ))}
          </div>
        )}
      </div>

      <div className="mt-8 flex justify-center">
        <Link
          href="/products?sort=rating"
          className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line bg-surface px-5 text-sm font-semibold text-ink transition-colors hover:bg-surface-secondary"
        >
          <span>See all products</span>
          <Icon size="md" className="text-steel">
            arrow_forward
          </Icon>
        </Link>
      </div>
    </section>
  );
}
