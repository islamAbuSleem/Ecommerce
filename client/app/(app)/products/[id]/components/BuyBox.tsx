"use client";

import { useRouter } from "next/navigation";
import type { Product } from "@/services/products.service";
import { useCart } from "@/components/cart/CartContext";
import { RatingStars } from "@/components/products/components/RatingStars";
import { isVerifiedSeller } from "@/components/products/sellers";
import { Icon } from "@/components/ui/components/Icon";

type Props = {
  product: Product;
  quantity: number;
  setQuantity: React.Dispatch<React.SetStateAction<number>>;
};

export function BuyBox({ product, quantity, setQuantity }: Props) {
  const router = useRouter();
  const { add } = useCart();
  const inStock = product.stock > 0;
  const lowStock = inStock && product.stock <= 5;
  const sellerName = product.seller?.fullName ?? "Independent seller";
  const verified = product.seller != null && isVerifiedSeller(product.seller.sellerStatus);

  return (
    <section
      aria-labelledby="product-title"
      className="rounded-xl border border-line bg-surface p-5 sm:p-6"
    >
      <p className="flex flex-wrap items-center gap-1.5 text-body-sm text-text-secondary">
        <span className="truncate">{sellerName}</span>
        {verified && (
          <>
            <Icon size="sm" filled className="shrink-0 text-accent">
              verified
            </Icon>
            <span className="text-xs font-semibold text-accent">Approved seller</span>
          </>
        )}
      </p>

      <h1
        id="product-title"
        className="mt-2 text-headline-lg-mobile text-ink lg:text-headline-lg"
      >
        {product.name}
      </h1>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <RatingStars value={product.ratingAvg} />
        <span className="text-sm font-semibold text-ink tabular-nums">
          {product.ratingAvg.toFixed(1)}
        </span>
        <span aria-hidden="true" className="text-steel">
          ·
        </span>
        <span className="text-caption text-text-secondary">
          {product.ratingCount} {product.ratingCount === 1 ? "review" : "reviews"}
        </span>
      </div>

      <p className="mt-5 font-display text-headline-lg text-ink tabular-nums">
        ${product.price.toFixed(2)}
      </p>
      <p className="mt-1 flex items-center gap-1.5 text-caption text-text-secondary">
        <Icon size="sm" className="text-steel">
          local_shipping
        </Icon>
        {product.freeShipping ? "Free shipping" : "Shipping calculated at checkout"}
      </p>

      <div className="mt-5 space-y-4 border-t border-line pt-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 text-body-sm ${
              !inStock ? "text-text-muted" : lowStock ? "text-accent" : "text-text-secondary"
            }`}
          >
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
            {!inStock ? "Out of stock" : lowStock ? `Low stock — ${product.stock} left` : "In stock"}
          </span>
          <span className="text-caption text-text-muted">{product.stock} available</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="inline-flex items-center rounded-lg border border-line bg-surface">
            <button
              type="button"
              aria-label="Decrease quantity"
              disabled={!inStock || quantity <= 1}
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="flex h-11 w-11 items-center justify-center rounded-l-lg text-ink transition-colors hover:bg-surface-secondary disabled:opacity-40"
            >
              <Icon size="md">remove</Icon>
            </button>
            <span
              aria-live="polite"
              className="w-11 text-center text-label-md text-ink tabular-nums"
            >
              {quantity}
            </span>
            <button
              type="button"
              aria-label="Increase quantity"
              disabled={!inStock || quantity >= product.stock}
              onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
              className="flex h-11 w-11 items-center justify-center rounded-r-lg text-ink transition-colors hover:bg-surface-secondary disabled:opacity-40"
            >
              <Icon size="md">add</Icon>
            </button>
          </div>
          <span className="text-caption text-text-muted">Quantity</span>
        </div>

        <button
          type="button"
          disabled={!inStock}
          onClick={() => {
            void add(product.id, quantity).then(() => router.push("/checkout"));
          }}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-paper-bright transition-colors hover:bg-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Icon size="md">shopping_bag</Icon>
          <span>Add to Cart</span>
        </button>
      </div>
    </section>
  );
}
