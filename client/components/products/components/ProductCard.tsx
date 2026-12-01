import Link from "next/link";
import { ProductImage } from "./ProductImage";
import { stockSubline } from "./StockBadge";
import { Icon } from "@/components/ui/components/Icon";

export type ProductCardProduct = {
  id: string;
  name: string;
  price: number;
  image?: string | null;
  sellerName?: string | null;
  sellerVerified?: boolean;
  status?: "active" | "inactive" | "deleted";
  stock?: number | null;
  ratingAvg?: number | null;
  ratingCount?: number | null;
  freeShipping?: boolean;
};

type Props = {
  product: ProductCardProduct;
  className?: string;
};

export function ProductCard({ product, className = "" }: Props) {
  const detailHref = `/products/${product.id}`;
  const state = stockSubline(product);

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors duration-200 hover:border-accent ${className}`}
    >
      <ProductImage product={product} />

      <div className="flex flex-1 flex-col gap-2.5 p-4">
        <div className="flex items-center justify-between gap-2 text-caption">
          <span className="flex min-w-0 items-center gap-1 text-text-secondary">
            <span className="truncate">{product.sellerName ?? "Independent seller"}</span>
            {product.sellerVerified && (
              <>
                <Icon size="xs" filled className="shrink-0 text-accent">
                  verified
                </Icon>
                <span className="sr-only">Approved seller</span>
              </>
            )}
          </span>
          {product.ratingAvg != null && (
            <span className="flex shrink-0 items-center gap-1 text-ink tabular-nums">
              <Icon size="xs" filled className="text-steel">
                star
              </Icon>
              <span>{product.ratingAvg.toFixed(1)}</span>
              {product.ratingCount != null && (
                <span className="text-text-muted">({product.ratingCount})</span>
              )}
            </span>
          )}
        </div>

        <h3 className="font-display text-headline-sm text-ink">
          <Link
            href={detailHref}
            className="line-clamp-2 leading-snug transition-colors group-hover:text-accent"
          >
            {product.name}
          </Link>
        </h3>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-line-soft pt-3">
          <div className="min-w-0">
            <p className="font-display text-headline-sm text-ink tabular-nums">
              ${product.price.toFixed(2)}
            </p>
            <p className={`mt-1 flex items-center gap-1.5 text-caption ${state.className}`}>
              <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-current" />
              <span className="truncate">{state.text}</span>
            </p>
          </div>
          <Link
            href={detailHref}
            aria-label={`View ${product.name}`}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line text-ink transition-colors hover:border-accent hover:bg-accent-light hover:text-accent"
          >
            <Icon size="md">arrow_forward</Icon>
          </Link>
        </div>
      </div>
    </article>
  );
}
