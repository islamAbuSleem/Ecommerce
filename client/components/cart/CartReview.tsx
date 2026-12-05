import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/components/Icon";
import type { CartItem } from "@/components/cart/CartContext";
import { formatPrice } from "@/lib/format";

type Props = {
  items: CartItem[];
  onUpdateQty: (productId: string, qty: number) => void;
  onRemove: (productId: string) => void;
  title?: string;
  headingId?: string;
};

export function CartReview({
  items,
  onUpdateQty,
  onRemove,
  title = "Order items",
  headingId = "checkout-items",
}: Props) {
  const total = items.reduce((sum, line) => sum + line.qty * line.product.price, 0);

  return (
    <section
      aria-labelledby={headingId}
      className="overflow-hidden rounded-xl border border-line bg-surface"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line px-5 py-4">
        <h2 id={headingId} className="text-headline-sm text-ink">
          {title}
        </h2>
        <p className="text-caption text-steel">
          {items.length} {items.length === 1 ? "line" : "lines"}
          <span aria-hidden="true"> · </span>
          <span className="font-semibold tabular-nums text-ink">{formatPrice(total)}</span>
        </p>
      </div>

      <ul className="divide-y divide-line-soft">
        {items.map(({ product, qty }) => {
          const sellerName = product.seller?.fullName ?? "Seller not listed";

          return (
            <li key={product.id} className="flex gap-3 p-4 sm:gap-4 sm:p-5">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-line bg-paper-warm sm:h-24 sm:w-24">
                {product.images[0] ? (
                  <Image
                    src={product.images[0]}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="(min-width: 640px) 96px, 80px"
                  />
                ) : (
                  <span className="flex h-full w-full items-center justify-center text-steel">
                    <Icon size="lg">image</Icon>
                  </span>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="text-label-md text-ink">
                      <Link
                        href={`/products/${product.id}`}
                        className="transition-colors hover:text-accent"
                      >
                        {product.name}
                      </Link>
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 text-caption text-text-secondary">
                      <Icon size="xs" className="shrink-0 text-steel">
                        storefront
                      </Icon>
                      <span className="truncate">{sellerName}</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label={`Remove ${product.name}`}
                    onClick={() => onRemove(product.id)}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-steel transition-colors hover:bg-error-container hover:text-error focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <Icon size="md">delete</Icon>
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <div className="inline-flex items-center rounded-lg border border-line bg-surface">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${product.name}`}
                        onClick={() => onUpdateQty(product.id, qty - 1)}
                        className="flex h-11 w-11 items-center justify-center rounded-l-lg text-ink transition-colors hover:bg-surface-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        <Icon size="sm">remove</Icon>
                      </button>
                      <span
                        aria-live="polite"
                        className="w-11 text-center text-label-md tabular-nums text-ink"
                      >
                        {qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${product.name}`}
                        disabled={qty >= product.stock}
                        onClick={() => onUpdateQty(product.id, Math.min(product.stock, qty + 1))}
                        className="flex h-11 w-11 items-center justify-center rounded-r-lg text-ink transition-colors hover:bg-surface-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Icon size="sm">add</Icon>
                      </button>
                    </div>
                    {qty >= product.stock && (
                      <p className="mt-1 text-caption text-text-secondary">
                        Only {product.stock} in stock
                      </p>
                    )}
                  </div>

                  <div className="text-right">
                    <p className="text-label-md tabular-nums text-ink">
                      {formatPrice(product.price * qty)}
                    </p>
                    <p className="text-caption tabular-nums text-steel">
                      {formatPrice(product.price)} each
                    </p>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
