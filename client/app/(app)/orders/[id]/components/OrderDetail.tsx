"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ApiError } from "@/services/api";
import { ordersService, type Order } from "@/services/orders.service";
import { Button } from "@/components/ui/components/Button";
import { Icon } from "@/components/ui/components/Icon";
import { OrderStatusPill } from "../../components/OrderStatusPill";
import {
  deliveryMethodLabel,
  formatCurrency,
  formatOrderDate,
  orderReference,
  totalQuantity,
} from "../../components/ordersConfig";
import { TrackingPlaceholder } from "./TrackingPlaceholder";

type Props = { orderId: string };

type LoadState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; order: Order; images: Record<string, string | null> };

export function OrderDetail({ orderId }: Props) {
  const [state, setState] = useState<LoadState>({ status: "loading" });
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    ordersService
      .getById(orderId)
      .then((order) => {
        if (cancelled) return;
        setState({ status: "ready", order, images: order.productImages ?? {} });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        console.error("[orders/detail]", err);
        const status = err instanceof ApiError ? err.status : undefined;
        setState({
          status: "error",
          message:
            status === 404
              ? "We couldn't find that order. It may have been removed."
              : "We couldn't load this order. Try again in a moment.",
        });
      });

    return () => {
      cancelled = true;
    };
  }, [orderId, retryKey]);

  if (state.status === "loading") {
    return (
      <div className="mx-auto w-full max-w-[1200px] px-4 pb-20 sm:px-6 lg:px-8">
        <Crumb />
        <div
          role="status"
          aria-label="Loading this order"
          className="mt-2 flex flex-col gap-3"
        >
          <div className="h-9 w-56 animate-pulse rounded bg-paper-warm" />
          <div className="h-4 w-72 max-w-full animate-pulse rounded bg-paper-warm" />
        </div>
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="h-80 animate-pulse rounded-xl border border-line bg-paper-warm/40 lg:col-span-8" />
          <div className="h-44 animate-pulse rounded-xl border border-line bg-paper-warm/40 lg:col-span-4" />
        </div>
      </div>
    );
  }

  if (state.status === "error") {
    return (
      <div className="mx-auto w-full max-w-[1200px] px-4 pb-20 sm:px-6 lg:px-8">
        <Crumb />
        <div
          role="alert"
          className="mt-2 flex flex-col items-center gap-3 rounded-xl border border-line bg-surface px-6 py-14 text-center"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-light text-accent">
            <Icon size="lg">error</Icon>
          </span>
          <p className="text-headline-sm text-ink">Couldn&apos;t load this order</p>
          <p className="max-w-sm text-body-sm text-text-secondary">{state.message}</p>
          <Button
            type="button"
            variant="primary"
            className="mt-1"
            onClick={() => {
              setState({ status: "loading" });
              setRetryKey((key) => key + 1);
            }}
          >
            Try again
          </Button>
          <Link
            href="/orders"
            className="text-sm font-semibold text-accent underline-offset-4 hover:underline"
          >
            Back to your orders
          </Link>
        </div>
      </div>
    );
  }

  const { order, images } = state;
  const itemCount = totalQuantity(order);
  const addressLines = [
    order.address,
    [order.city, order.zip].filter(Boolean).join(", "),
    order.country,
  ].filter((line): line is string => Boolean(line));

  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 pb-20 sm:px-6 lg:px-8">
      <Crumb current={orderReference(order)} />

      <header className="border-b border-line pb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-headline-lg-mobile text-ink sm:text-headline-lg">
            Order {orderReference(order)}
          </h1>
          <OrderStatusPill status={order.status} />
        </div>
        <p className="mt-2 text-body-md text-text-secondary">
          Placed {formatOrderDate(order.createdAt)} · {itemCount}{" "}
          {itemCount === 1 ? "item" : "items"}
          {order.deliveryMethod ? ` · ${deliveryMethodLabel(order.deliveryMethod)}` : ""}
        </p>
      </header>

      <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
        <section
          aria-labelledby="order-items-heading"
          className="overflow-hidden rounded-xl border border-line bg-surface lg:col-span-8"
        >
          <div className="flex items-baseline justify-between gap-3 border-b border-line bg-paper-warm px-5 py-3">
            <h2 id="order-items-heading" className="text-headline-sm text-ink">
              Items
            </h2>
            <span className="text-caption text-steel">
              {itemCount} {itemCount === 1 ? "item" : "items"}
            </span>
          </div>

          <ul className="divide-y divide-line-soft">
            {order.items.map((line, index) => {
              const image = line.productId ? images[line.productId] ?? null : null;
              return (
                <li
                  key={`${line.productId}-${index}`}
                  className="flex items-center gap-4 px-5 py-4"
                >
                  {image ? (
                    <Image
                      src={image}
                      alt={line.name}
                      width={56}
                      height={56}
                      className="h-14 w-14 shrink-0 rounded-lg border border-line-soft object-cover"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-line-soft bg-paper-warm text-steel"
                    >
                      <Icon size="lg">image</Icon>
                    </span>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-label-md text-ink">{line.name}</p>
                    <p className="mt-0.5 text-caption text-text-secondary">
                      Qty {line.qty} · {formatCurrency(line.price)} each
                    </p>
                  </div>
                  <span className="shrink-0 text-body-sm font-semibold text-ink tabular-nums">
                    {formatCurrency(line.price * line.qty)}
                  </span>
                </li>
              );
            })}
          </ul>

          <dl className="border-t border-line px-5 py-4">
            {typeof order.subtotal === "number" && (
              <div className="flex items-baseline justify-between gap-4 py-1">
                <dt className="text-body-sm text-text-secondary">Subtotal</dt>
                <dd className="text-body-sm text-ink tabular-nums">
                  {formatCurrency(order.subtotal)}
                </dd>
              </div>
            )}
            {typeof order.shippingCost === "number" && (
              <div className="flex items-baseline justify-between gap-4 py-1">
                <dt className="text-body-sm text-text-secondary">
                  {deliveryMethodLabel(order.deliveryMethod)}
                </dt>
                <dd className="text-body-sm text-ink tabular-nums">
                  {order.shippingCost === 0 ? "Free" : formatCurrency(order.shippingCost)}
                </dd>
              </div>
            )}
            <div className="mt-2 flex items-baseline justify-between gap-4 border-t border-line-soft pt-3">
              <dt className="text-label-md text-ink">Total</dt>
              <dd className="font-display text-headline-sm text-ink tabular-nums">
                {formatCurrency(order.total)}
              </dd>
            </div>
          </dl>
        </section>

        <aside className="flex flex-col gap-6 lg:col-span-4">
          {(order.fullName || order.address) && (
            <section
              aria-labelledby="delivery-heading"
              className="rounded-xl border border-line bg-surface p-5"
            >
              <h2 id="delivery-heading" className="text-headline-sm text-ink">
                Delivering to
              </h2>
              <address className="mt-3 text-body-sm not-italic text-text-secondary">
                {order.fullName && (
                  <span className="block text-label-md text-ink">{order.fullName}</span>
                )}
                {addressLines.map((line, index) => (
                  <span key={`${line}-${index}`} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </section>
          )}

          <TrackingPlaceholder />
        </aside>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-6">
        <Link
          href="/products"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent min-h-11 px-4 text-sm font-semibold text-paper-bright transition-colors hover:bg-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <Icon size="md">storefront</Icon>
          Continue shopping
        </Link>
        <Link
          href="/orders"
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-surface min-h-11 px-4 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
        >
          Back to your orders
        </Link>
      </div>
    </div>
  );
}

function Crumb({ current = "Order" }: { current?: string }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex items-center gap-1.5 py-5 text-caption text-steel"
    >
      <Link href="/orders" className="transition-colors hover:text-accent">
        Your orders
      </Link>
      <Icon size="xs">chevron_right</Icon>
      <span aria-current="page" className="text-ink">
        {current}
      </span>
    </nav>
  );
}
