"use client";

import { useMemo, useState } from "react";
import type { SellerOrder, SellerStatusCounts } from "@/services/seller.service";
import { Icon } from "@/components/ui/components/Icon";
import { formatCount, filterCount } from "./dashboardConfig";
import { ORDER_FILTERS, type OrderFilterId } from "./dashboardConfig";
import { OrderCard } from "./OrderCard";
import { OrderTable } from "./OrderTable";

type Props = {
  orders: SellerOrder[];
  total: number;
  statusCounts: SellerStatusCounts;
};

export function OrdersPanel({ orders, total, statusCounts }: Props) {
  const [filter, setFilter] = useState<OrderFilterId>("all");

  const visible = useMemo(() => {
    const active = ORDER_FILTERS.find((entry) => entry.id === filter);
    if (!active) return orders;
    return orders.filter((order) => active.match(order.status));
  }, [filter, orders]);

  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-baseline justify-between gap-3 border-b border-line bg-paper-warm px-5 py-3">
        <h2 className="text-headline-sm text-ink">Order queue</h2>
        <span className="text-caption text-steel">
          {formatCount(total, "order", "orders")}
        </span>
      </div>

      <div className="border-b border-line px-5 pb-4 pt-4">
        <p className="text-body-sm text-text-secondary">
          Purchases that need your packaging and dispatch. Each amount is your share of the order,
          not the buyer&apos;s full total.
        </p>

        <div
          role="group"
          aria-label="Filter orders by status"
          className="mt-3 flex items-center gap-2 overflow-x-auto pb-1"
        >
          {ORDER_FILTERS.map((entry) => {
            const active = filter === entry.id;
            return (
              <button
                key={entry.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(entry.id)}
                className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border px-3 text-xs font-semibold transition-colors ${
                  active
                    ? "border-accent bg-accent text-paper-bright"
                    : "border-line bg-surface text-text-secondary hover:border-accent hover:text-accent"
                }`}
              >
                {entry.label}
                <span
                  className={`rounded-full px-1.5 text-[10px] font-bold leading-4 ${
                    active ? "bg-paper-bright/20 text-paper-bright" : "bg-paper-warm text-steel"
                  }`}
                >
                  {filterCount(statusCounts, entry.id)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="flex flex-col items-center gap-3 px-6 py-12 text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-light text-accent">
            <Icon size="lg">receipt_long</Icon>
          </span>
          <p className="text-body-sm text-text-secondary">
            {total === 0
              ? "No orders yet. They appear here as soon as a buyer checks out."
              : "No orders match this status right now."}
          </p>
        </div>
      ) : (
        <>
          <ul className="divide-y divide-line-soft lg:hidden">
            {visible.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </ul>
          <div className="hidden lg:block">
            <OrderTable orders={visible} />
          </div>
        </>
      )}

      <div className="border-t border-line px-5 py-3">
        <span className="text-caption text-steel">
          Showing {visible.length} of {total} orders
        </span>
      </div>
    </section>
  );
}
