"use client";

import Link from "next/link";
import { CartReview } from "@/components/cart/CartReview";
import { useCart } from "@/components/cart/CartContext";
import { Container } from "@/components/layout/components/Container";
import { ErrorState } from "@/components/ui/components/ErrorState";
import { Icon } from "@/components/ui/components/Icon";
import { SlowLoadingNotice } from "@/components/ui/components/SlowLoadingNotice";
import { formatPrice } from "@/lib/format";

const PRIMARY_LINK_CLASSES =
  "inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-accent px-5 text-sm font-semibold text-paper-bright transition-colors hover:bg-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const SECONDARY_LINK_CLASSES =
  "inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-line bg-surface px-5 text-sm font-semibold text-ink transition-colors hover:bg-surface-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

function CartSkeleton() {
  return (
    <>
      <div
        className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8"
        aria-busy="true"
      >
        <p className="sr-only">Loading your cart…</p>
        <div className="flex flex-col gap-3 lg:col-span-8">
          <div className="h-14 animate-pulse rounded-xl border border-line bg-surface" />
          {[0, 1, 2].map((row) => (
            <div
              key={row}
              className="h-32 animate-pulse rounded-xl border border-line bg-surface"
            />
          ))}
        </div>
        <div className="h-64 animate-pulse rounded-xl border border-line bg-surface lg:col-span-4" />
      </div>
      <SlowLoadingNotice className="mt-4" />
    </>
  );
}

function EmptyCart() {
  return (
    <div className="mt-8 flex flex-col items-center rounded-xl border border-line bg-surface px-6 py-16 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-light text-accent">
        <Icon size="xl">shopping_bag</Icon>
      </span>
      <h2 className="mt-5 text-headline-md text-ink">Your cart is empty</h2>
      <p className="mt-2 max-w-sm text-body-md text-text-secondary">
        Browse the directory and add something you like — it will show up here, ready for
        checkout.
      </p>
      <Link href="/products" className={`${PRIMARY_LINK_CLASSES} mt-6`}>
        <Icon size="sm">storefront</Icon>
        Browse products
      </Link>
    </div>
  );
}

export default function CartPage() {
  const { items, count, total, loading, error, updateQty, remove, refresh } = useCart();

  return (
    <Container className="pb-20">
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 py-5 text-caption text-steel"
      >
        <Link href="/" className="transition-colors hover:text-accent">
          Home
        </Link>
        <Icon size="xs">chevron_right</Icon>
        <span aria-current="page" className="text-ink">
          Cart
        </span>
      </nav>

      <header className="border-b border-line pb-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h1 className="text-headline-lg-mobile text-ink sm:text-headline-lg">Your cart</h1>
            <p className="mt-2 text-body-md text-text-secondary">
              Review your items and quantities, then continue to checkout.
            </p>
          </div>
          {!loading && items.length > 0 && (
            <p className="text-body-sm text-text-secondary">
              {count} {count === 1 ? "item" : "items"}
            </p>
          )}
        </div>
      </header>

      {loading ? (
        <CartSkeleton />
      ) : error ? (
        <div className="mt-8">
          <ErrorState
            title="We couldn't load your cart"
            message={error}
            onRetry={() => void refresh()}
            retryLabel="Try again"
          />
        </div>
      ) : items.length === 0 ? (
        <EmptyCart />
      ) : (
        <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <CartReview
              items={items}
              title="Items"
              headingId="cart-items"
              onUpdateQty={(id, qty) => void updateQty(id, qty)}
              onRemove={(id) => void remove(id)}
            />
          </div>

          <aside
            aria-labelledby="cart-summary"
            className="rounded-xl border border-line bg-surface p-5 lg:col-span-4 lg:sticky lg:top-24"
          >
            <h2 id="cart-summary" className="text-headline-sm text-ink">
              Order summary
            </h2>

            <dl className="mt-4 flex flex-col gap-3 border-t border-line-soft pt-4 text-body-sm">
              <div className="flex items-baseline justify-between gap-3">
                <dt className="text-text-secondary">
                  Subtotal ({count} {count === 1 ? "item" : "items"})
                </dt>
                <dd className="font-semibold tabular-nums text-ink">{formatPrice(total)}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <dt className="text-text-secondary">Shipping</dt>
                <dd className="text-text-secondary">Calculated at checkout</dd>
              </div>
            </dl>

            <Link href="/checkout" className={`${PRIMARY_LINK_CLASSES} mt-5 w-full`}>
              <Icon size="sm">lock</Icon>
              Checkout
            </Link>
            <Link href="/products" className={`${SECONDARY_LINK_CLASSES} mt-2 w-full`}>
              Continue shopping
            </Link>
          </aside>
        </div>
      )}
    </Container>
  );
}
