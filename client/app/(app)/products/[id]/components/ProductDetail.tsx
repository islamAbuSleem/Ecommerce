"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ApiError } from "@/services/api";
import { useCart } from "@/components/cart/CartContext";
import { productsService, type Product } from "@/services/products.service";
import { Gallery } from "./Gallery";
import { BuyBox } from "./BuyBox";
import { SellerBanner } from "./SellerBanner";
import { ProductTabs } from "./ProductTabs";
import { SpecsAccordion } from "./SpecsAccordion";
import { Icon } from "@/components/ui/components/Icon";
import { SlowLoadingNotice } from "@/components/ui/components/SlowLoadingNotice";

export function ProductDetail({ id }: { id: string }) {
  const router = useRouter();
  const { add } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isNotFound, setIsNotFound] = useState(false);
  const [retryKey, setRetryKey] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const inStock = (product?.stock ?? 0) > 0;

  useEffect(() => {
    let cancelled = false;

    productsService
      .getById(id)
      .then((res) => {
        if (cancelled) return;
        setProduct(res);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        console.error("[products]", err);
        const status = err instanceof ApiError ? err.status : undefined;
        if (status === 404) {
          setIsNotFound(true);
          setError(null);
        } else if (status === 400) {
          setError("That request didn't look right. Check your input and try again.");
        } else {
          setError("Something went wrong. Try again.");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [id, retryKey]);

  const retry = () => {
    setError(null);
    setIsNotFound(false);
    setRetryKey((k) => k + 1);
  };

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 pb-28 sm:px-6 lg:px-8 lg:pb-16">
      <nav
        aria-label="Breadcrumb"
        className="hidden items-center gap-1 overflow-x-auto py-4 text-caption whitespace-nowrap text-text-secondary lg:flex"
      >
        <Link href="/" className="transition-colors hover:text-accent">
          Home
        </Link>
        <Icon size="xs" className="text-steel">
          chevron_right
        </Icon>
        <Link href="/products" className="transition-colors hover:text-accent">
          Products
        </Link>
        <Icon size="xs" className="text-steel">
          chevron_right
        </Icon>
        <span className="truncate font-semibold text-ink">{product?.name ?? "Loading…"}</span>
      </nav>

      <Link
        href="/products"
        className="inline-flex items-center gap-1 py-3 text-sm font-medium text-text-secondary transition-colors hover:text-ink lg:hidden"
      >
        <Icon size="md" className="text-steel">
          arrow_back
        </Icon>
        Back to products
      </Link>

      {!product && !error && !isNotFound ? (
        <>
          <div
            className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-10"
            role="status"
            aria-label="Loading product"
            aria-busy="true"
          >
            <div className="lg:col-span-7">
              <div className="aspect-square animate-pulse rounded-xl border border-line bg-paper-warm" />
              <div className="mt-3 grid grid-cols-4 gap-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={i}
                    className="aspect-square animate-pulse rounded-lg border border-line bg-paper-warm"
                  />
                ))}
              </div>
            </div>
            <div className="space-y-4 rounded-xl border border-line bg-surface p-5 lg:col-span-5 sm:p-6">
              <div className="h-4 w-1/3 animate-pulse rounded bg-paper-warm" />
              <div className="h-6 animate-pulse rounded bg-paper-warm" />
              <div className="h-6 w-2/3 animate-pulse rounded bg-paper-warm" />
              <div className="h-9 w-1/3 animate-pulse rounded bg-paper-warm" />
              <div className="h-12 animate-pulse rounded-lg bg-paper-warm" />
            </div>
          </div>
          <SlowLoadingNotice className="mt-4" />
        </>
      ) : !product && (error || isNotFound) ? (
        isNotFound ? (
          <div className="mx-auto flex max-w-lg flex-col items-center gap-3 rounded-xl border border-line bg-surface p-10 text-center">
            <Icon size="xl" className="text-steel">
              search_off
            </Icon>
            <p className="font-display text-headline-md text-ink">Product not found</p>
            <p className="text-body-sm text-text-secondary">
              This listing may have been removed or the link is incorrect.
            </p>
            <Link
              href="/products"
              className="mt-1 inline-flex items-center gap-2 rounded-lg bg-accent min-h-11 px-4 text-sm font-semibold text-paper-bright transition-colors hover:bg-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Icon size="md">arrow_back</Icon>
              Back to products
            </Link>
          </div>
        ) : (
          <div className="mx-auto flex max-w-lg flex-col items-center gap-3 rounded-xl border border-line bg-surface p-10 text-center">
            <Icon size="xl" className="text-steel">
              error
            </Icon>
            <p className="font-display text-headline-md text-ink">Something went wrong</p>
            <p className="text-body-sm text-text-secondary">{error}</p>
            <button
              type="button"
              onClick={retry}
              className="mt-1 rounded-lg bg-accent min-h-11 px-4 text-sm font-semibold text-paper-bright transition-colors hover:bg-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Try again
            </button>
          </div>
        )
      ) : product ? (
        <>
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <Gallery images={product.images} name={product.name} />
            </div>

            <div className="flex flex-col gap-4 lg:col-span-5">
              <BuyBox product={product} quantity={quantity} setQuantity={setQuantity} />
              <SellerBanner product={product} />
            </div>
          </div>

          <div className="mt-8">
            <ProductTabs product={product} />
            <SpecsAccordion product={product} />
          </div>

          <div className="sticky bottom-0 z-40 mt-6 border-t border-line bg-paper-bright py-3 lg:hidden">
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
                <span className="w-11 text-center text-label-md text-ink tabular-nums">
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
              <button
                type="button"
                disabled={!inStock}
                onClick={() => {
                  if (product) void add(product.id, quantity).then(() => router.push("/checkout"));
                }}
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-paper-bright transition-colors hover:bg-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Icon size="md">shopping_bag</Icon>
                <span>Add to Cart</span>
              </button>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
