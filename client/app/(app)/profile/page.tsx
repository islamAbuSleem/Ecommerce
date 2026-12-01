"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ProfileGuard } from "./guard";
import { useAuth } from "@/components/auth/AuthContext";
import { Button } from "@/components/ui/components/Button";
import { Icon } from "@/components/ui/components/Icon";
import { ordersService, type Order } from "@/services/orders.service";
import { OrderStatusPill } from "../orders/components/OrderStatusPill";
import {
  formatCurrency,
  formatOrderDate,
  orderReference,
} from "../orders/components/ordersConfig";

export default function ProfilePage() {
  return (
    <ProfileGuard>
      <ProfileInner />
    </ProfileGuard>
  );
}

function memberSince(value: string | undefined): string {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function initialsFor(name: string | null): string {
  if (!name) return "";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function ProfileInner() {
  const { user } = useAuth();

  if (!user) return null;

  const roleLabel =
    user.role === "admin"
      ? "Admin"
      : user.role === "seller"
        ? user.sellerStatus === "approved"
          ? "Verified seller"
          : "Seller (pending approval)"
        : "Buyer";
  const initials = initialsFor(user.fullName);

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
          Profile
        </span>
      </nav>

      <header className="border-b border-line pb-6">
        <h1 className="text-headline-lg-mobile text-ink sm:text-headline-lg">Your account</h1>
        <p className="mt-2 max-w-2xl text-body-md text-text-secondary">
          The identity, role and shortcuts tied to this Marketplace account, plus your most recent
          purchases.
        </p>
      </header>

      <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col gap-6 lg:col-span-7">
          <section
            aria-labelledby="identity-heading"
            className="rounded-xl border border-line bg-surface p-6"
          >
            <h2 id="identity-heading" className="sr-only">
              Account identity
            </h2>
            <div className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-line bg-accent-light font-display text-headline-md text-accent-dark"
              >
                {initials || <Icon size="lg">person</Icon>}
              </span>
              <div className="min-w-0">
                <p className="font-display text-headline-md text-ink">
                  {user.fullName || "No name set"}
                </p>
                <p className="mt-1 truncate text-body-sm text-text-secondary">{user.email}</p>
              </div>
            </div>

            <dl className="mt-6 grid grid-cols-1 border-t border-line sm:grid-cols-2">
              <div className="flex items-baseline justify-between gap-4 border-b border-line-soft py-3 sm:border-r sm:border-b-0 sm:pr-6">
                <dt className="text-caption text-steel">Role</dt>
                <dd className="text-label-md text-ink">{roleLabel}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3 sm:pl-6">
                <dt className="text-caption text-steel">Member since</dt>
                <dd className="text-label-md text-ink">{memberSince(user.createdAt)}</dd>
              </div>
            </dl>
          </section>

          <QuickLinks role={user.role} />
        </div>

        <div className="lg:col-span-5">
          <RecentOrders />
        </div>
      </div>
    </div>
  );
}

function QuickLinks({ role }: { role: string }) {
  const links = [
    { href: "/orders", icon: "receipt_long", title: "My orders", body: "Track and review your purchases." },
    { href: "/checkout", icon: "shopping_bag", title: "Cart & checkout", body: "Review your cart and place orders." },
  ];
  if (role === "seller") {
    links.push({
      href: "/seller/dashboard",
      icon: "storefront",
      title: "Seller dashboard",
      body: "Earnings, products, and incoming orders.",
    });
  }
  if (role === "admin") {
    links.push({
      href: "/admin/dashboard",
      icon: "monitoring",
      title: "Admin dashboard",
      body: "Platform health and commission.",
    });
  }
  return (
    <section
      aria-labelledby="shortcuts-heading"
      className="overflow-hidden rounded-xl border border-line bg-surface"
    >
      <div className="flex items-baseline justify-between gap-3 border-b border-line bg-paper-warm px-5 py-3">
        <h2 id="shortcuts-heading" className="text-headline-sm text-ink">
          Shortcuts
        </h2>
        <span className="text-caption text-steel">
          {links.length} {links.length === 1 ? "link" : "links"}
        </span>
      </div>
      <ul className="divide-y divide-line-soft">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-paper-warm"
            >
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-paper-warm text-steel transition-colors group-hover:border-accent group-hover:bg-accent-light group-hover:text-accent"
              >
                <Icon size="md">{link.icon}</Icon>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-label-md text-ink transition-colors group-hover:text-accent">
                  {link.title}
                </span>
                <span className="mt-0.5 block text-body-sm text-text-secondary">{link.body}</span>
              </span>
              <Icon
                size="md"
                className="shrink-0 text-steel transition-colors group-hover:text-accent"
              >
                arrow_forward
              </Icon>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

type OrdersState =
  | { status: "loading" }
  | { status: "ready"; orders: Order[] }
  | { status: "error" };

function RecentOrders() {
  const [state, setState] = useState<OrdersState>({ status: "loading" });
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    ordersService
      .list(3)
      .then((page) => {
        if (cancelled) return;
        setState({ status: "ready", orders: page.items });
      })
      .catch(() => {
        if (cancelled) return;
        setState({ status: "error" });
      });
    return () => {
      cancelled = true;
    };
  }, [retryKey]);

  return (
    <section
      aria-labelledby="recent-orders-heading"
      className="overflow-hidden rounded-xl border border-line bg-surface"
    >
      <div className="flex items-baseline justify-between gap-3 border-b border-line bg-paper-warm px-5 py-3">
        <h2 id="recent-orders-heading" className="text-headline-sm text-ink">
          Recent orders
        </h2>
        <Link
          href="/orders"
          className="inline-flex items-center gap-1 text-sm font-semibold text-accent transition-colors hover:text-accent-dark"
        >
          View all
          <Icon size="sm">arrow_forward</Icon>
        </Link>
      </div>

      {state.status === "loading" && (
        <div role="status" aria-label="Loading recent orders" className="p-5">
          <div className="flex flex-col gap-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-12 animate-pulse rounded-lg bg-paper-warm" />
            ))}
          </div>
        </div>
      )}

      {state.status === "error" && (
        <div className="p-5">
          <div className="flex flex-col items-start gap-3">
            <p className="text-body-sm text-text-secondary">
              We couldn&apos;t load your recent orders.
            </p>
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setState({ status: "loading" });
                setRetryKey((key) => key + 1);
              }}
            >
              Try again
            </Button>
          </div>
        </div>
      )}

      {state.status === "ready" &&
        (state.orders.length === 0 ? (
          <div className="p-5">
            <p className="text-body-sm text-text-secondary">
              No orders yet. Your recent purchases will appear here.
            </p>
            <Link
              href="/products"
              className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-accent transition-colors hover:text-accent-dark"
            >
              Browse products
              <Icon size="sm">arrow_forward</Icon>
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-line-soft">
            {state.orders.map((order) => (
              <li key={order.id}>
                <Link
                  href={`/orders/${order.id}`}
                  className="group flex items-center justify-between gap-3 px-5 py-4 transition-colors hover:bg-paper-warm"
                >
                  <span className="min-w-0">
                    <span className="block font-display text-headline-sm text-ink transition-colors group-hover:text-accent">
                      {orderReference(order)}
                    </span>
                    <span className="mt-1 block text-caption text-steel">
                      {formatOrderDate(order.createdAt)}
                    </span>
                  </span>
                  <span className="flex shrink-0 flex-col items-end gap-1">
                    <span className="text-body-sm font-semibold text-ink tabular-nums">
                      {formatCurrency(order.total)}
                    </span>
                    <OrderStatusPill status={order.status} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ))}
    </section>
  );
}
