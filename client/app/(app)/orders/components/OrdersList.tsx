"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ApiError } from "@/services/api";
import { ordersService, type Order } from "@/services/orders.service";
import { Button } from "@/components/ui/components/Button";
import { Icon } from "@/components/ui/components/Icon";
import { SlowLoadingNotice } from "@/components/ui/components/SlowLoadingNotice";
import { OrderRow } from "./OrderRow";
import { OrderTable } from "./OrderTable";

const PAGE_SIZE = 50;

export function OrdersList() {
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    ordersService
      .list(PAGE_SIZE)
      .then((page) => {
        if (cancelled) return;
        setOrders(page.items);
        setHasMore(page.hasMore);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        console.error("[orders/list]", err);
        const status = err instanceof ApiError ? err.status : undefined;
        setError(
          status === 401
            ? "Your session expired. Please sign in again."
            : "We couldn't load your orders. Try again in a moment.",
        );
      });

    return () => {
      cancelled = true;
    };
  }, [retryKey]);

  const loadMore = () => {
    if (loadingMore || orders === null) return;
    setLoadingMore(true);
    ordersService
      .list(PAGE_SIZE, orders.length)
      .then((page) => {
        setOrders((prev) => (prev ? [...prev, ...page.items] : prev));
        setHasMore(page.hasMore);
      })
      .catch((err: unknown) => {
        console.error("[orders/list/more]", err);
      })
      .finally(() => {
        setLoadingMore(false);
      });
  };

  const rows = orders ?? [];

  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 pb-20 sm:px-6 lg:px-8">
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 py-5 text-caption text-steel"
      >
        <Link href="/" className="transition-colors hover:text-accent">
          Home
        </Link>
        <Icon size="xs">chevron_right</Icon>
        <span aria-current="page" className="text-ink">
          Orders
        </span>
      </nav>

      <header className="border-b border-line pb-6">
        <h1 className="text-headline-lg-mobile text-ink sm:text-headline-lg">Your orders</h1>
        <p className="mt-2 max-w-2xl text-body-md text-text-secondary">
          A ledger of everything you have purchased, with each order reference, date, status and
          total. Orders stay Pending until fulfillment is connected.
        </p>
      </header>

      {error ? (
        <div
          role="alert"
          className="mt-6 flex flex-col items-center gap-3 rounded-xl border border-line bg-surface px-6 py-14 text-center"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-light text-accent">
            <Icon size="lg">error</Icon>
          </span>
          <p className="text-headline-sm text-ink">Couldn&apos;t load your orders</p>
          <p className="max-w-sm text-body-sm text-text-secondary">{error}</p>
          <Button
            type="button"
            variant="primary"
            className="mt-1"
            onClick={() => {
              setError(null);
              setOrders(null);
              setRetryKey((key) => key + 1);
            }}
          >
            Try again
          </Button>
        </div>
      ) : orders === null ? (
        <>
          <div
            role="status"
            aria-label="Loading your orders"
            className="mt-6 overflow-hidden rounded-xl border border-line bg-surface"
          >
            <div className="h-10 border-b border-line bg-paper-warm" />
            {[0, 1, 2].map((row) => (
              <div
                key={row}
                className="flex items-center justify-between gap-4 border-b border-line-soft px-5 py-4 last:border-0"
              >
                <div className="flex flex-col gap-2">
                  <div className="h-4 w-28 animate-pulse rounded bg-paper-warm" />
                  <div className="h-3 w-40 max-w-full animate-pulse rounded bg-paper-warm" />
                </div>
                <div className="h-5 w-16 animate-pulse rounded bg-paper-warm" />
              </div>
            ))}
          </div>
          <SlowLoadingNotice className="mt-4" />
        </>
      ) : rows.length === 0 ? (
        <div className="mt-6 flex flex-col items-center gap-3 rounded-xl border border-line bg-surface px-6 py-14 text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-light text-accent">
            <Icon size="lg">receipt_long</Icon>
          </span>
          <p className="text-headline-sm text-ink">No orders yet</p>
          <p className="max-w-sm text-body-sm text-text-secondary">
            Once you check out, the order and its reference will appear in this ledger.
          </p>
          <Link
            href="/products"
            className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg bg-accent min-h-11 px-4 text-sm font-semibold text-paper-bright transition-colors hover:bg-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <Icon size="md">storefront</Icon>
            Browse products
          </Link>
        </div>
      ) : (
        <>
          <ul className="mt-6 overflow-hidden rounded-xl border border-line bg-surface lg:hidden">
            {rows.map((order) => (
              <OrderRow key={order.id} order={order} />
            ))}
          </ul>

          <div className="mt-6 hidden overflow-hidden rounded-xl border border-line bg-surface lg:block">
            <OrderTable orders={rows} />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <p className="text-caption text-steel">
              {rows.length} {rows.length === 1 ? "order" : "orders"} shown
            </p>
            {hasMore && (
              <button
                type="button"
                onClick={loadMore}
                disabled={loadingMore}
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface min-h-11 px-4 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Icon size="sm">expand_more</Icon>
                {loadingMore ? "Loading…" : "Load older orders"}
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
