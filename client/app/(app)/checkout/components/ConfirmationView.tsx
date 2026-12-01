"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ordersService, type Order } from "@/services/orders.service";
import { Icon } from "@/components/ui/components/Icon";
import { Button } from "@/components/ui/components/Button";
import { formatPrice } from "./delivery-methods";

const STATUS_LABELS: Record<string, string> = {
  pending: "Awaiting payment",
  paid: "Paid",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

const PRIMARY_LINK_CLASSES =
  "inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-accent px-5 text-sm font-semibold text-paper-bright transition-colors hover:bg-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const SECONDARY_LINK_CLASSES =
  "inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-line bg-surface px-5 text-sm font-semibold text-ink transition-colors hover:bg-surface-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

type Props = {
  orderId: string;
};

export function ConfirmationView({ orderId }: Props) {
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    ordersService
      .getById(orderId)
      .then((res) => {
        if (cancelled) return;
        setOrder(res);
        setError(null);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        console.error("[checkout confirmation]", err);
        setError("We could not load your order. Try again.");
      });
    return () => {
      cancelled = true;
    };
  }, [orderId, retryKey]);

  if (error) {
    return (
      <div className="mx-auto max-w-xl">
        <section
          aria-labelledby="confirmation-error"
          className="flex flex-col items-center gap-3 rounded-xl border border-line bg-surface px-6 py-12 text-center"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-error-container text-error">
            <Icon size="lg">error</Icon>
          </span>
          <h2 id="confirmation-error" className="text-headline-sm text-ink">
            Could not load your order
          </h2>
          <p className="max-w-sm text-body-sm text-text-secondary">{error}</p>
          <Button
            type="button"
            variant="primary"
            className="mt-1"
            onClick={() => {
              setError(null);
              setRetryKey((key) => key + 1);
            }}
          >
            Try again
          </Button>
        </section>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="mx-auto max-w-xl">
        <div
          role="status"
          aria-label="Loading confirmation"
          className="flex flex-col items-center gap-3 rounded-xl border border-line bg-surface px-6 py-12"
        >
          <div className="h-12 w-12 animate-pulse rounded-full bg-paper-warm" />
          <div className="h-5 w-48 animate-pulse rounded bg-paper-warm" />
          <div className="h-4 w-64 max-w-full animate-pulse rounded bg-paper-warm" />
        </div>
      </div>
    );
  }

  const itemCount = order.items.reduce((sum, line) => sum + line.qty, 0);
  const reference = `#${order.id.slice(0, 8).toUpperCase()}`;
  const statusLabel = STATUS_LABELS[order.status] ?? order.status;

  return (
    <div className="mx-auto max-w-xl">
      <section
        aria-labelledby="confirmation-title"
        className="rounded-xl border border-line bg-surface p-6 text-center sm:p-10"
      >
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent-light text-accent">
          <Icon size="lg">check</Icon>
        </span>
        <h2
          id="confirmation-title"
          className="mt-4 text-headline-lg-mobile text-ink sm:text-headline-lg"
        >
          Order confirmed
        </h2>
        <p className="mt-2 text-body-md text-text-secondary">
          {itemCount} {itemCount === 1 ? "item" : "items"} · {formatPrice(order.total)}
        </p>

        <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-line-soft pt-5 text-left sm:grid-cols-3">
          <div>
            <dt className="text-label-sm uppercase tracking-[0.1em] text-steel">Reference</dt>
            <dd className="mt-1 text-body-sm font-semibold text-ink">{reference}</dd>
          </div>
          <div>
            <dt className="text-label-sm uppercase tracking-[0.1em] text-steel">Status</dt>
            <dd className="mt-1 text-body-sm text-ink">{statusLabel}</dd>
          </div>
          <div>
            <dt className="text-label-sm uppercase tracking-[0.1em] text-steel">Total</dt>
            <dd className="mt-1 text-body-sm tabular-nums text-ink">{formatPrice(order.total)}</dd>
          </div>
        </dl>

        {order.status === "pending" && (
          <p className="mt-4 flex items-start gap-2 rounded-lg bg-paper-warm p-3 text-left text-caption text-text-secondary">
            <Icon size="sm" className="mt-0.5 shrink-0 text-steel">
              info
            </Icon>
            Payment has not been confirmed for this order. You can follow its status in your order
            history.
          </p>
        )}

        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <Link href={`/orders/${orderId}`} className={PRIMARY_LINK_CLASSES}>
            <Icon size="sm">receipt_long</Icon>
            View order
          </Link>
          <Link href="/products" className={SECONDARY_LINK_CLASSES}>
            <Icon size="sm">storefront</Icon>
            Continue shopping
          </Link>
        </div>
      </section>
    </div>
  );
}
