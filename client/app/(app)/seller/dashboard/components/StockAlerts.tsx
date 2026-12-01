"use client";

import Link from "next/link";
import type { SellerLowStockItem } from "@/services/seller.service";
import { Icon } from "@/components/ui/components/Icon";
import { formatCount, formatCurrency } from "./dashboardConfig";

type Props = {
  items: SellerLowStockItem[];
  lowStockCount: number;
  outOfStockCount: number;
  threshold: number;
  loading: boolean;
};

export function StockAlerts({
  items,
  lowStockCount,
  outOfStockCount,
  threshold,
  loading,
}: Props) {
  // The list holds every active listing with stock between 1 and the threshold.
  // Sold-out listings are reported separately, and the server caps this payload.
  const capped = lowStockCount > items.length;

  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between gap-3 border-b border-line bg-paper-warm px-5 py-3">
        <h2 className="text-headline-sm text-ink">Stock alerts</h2>
        <span
          className={`rounded-full px-2.5 py-0.5 text-caption font-semibold tabular-nums ${
            loading
              ? "bg-paper-warm text-steel"
              : lowStockCount === 0
                ? "bg-success-lightest text-success-foreground"
                : "bg-warning-lightest text-warning"
          }`}
        >
          {loading ? "—" : `${lowStockCount} need attention`}
        </span>
      </div>

      <div className="p-5">
        {loading ? (
          <div className="flex flex-col items-center gap-2 bg-paper-warm px-4 py-8 text-center">
            <Icon size="lg" className="text-steel">
              inventory_2
            </Icon>
            <p className="text-body-sm text-text-secondary">Loading stock levels…</p>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-col items-center gap-2 bg-paper-warm px-4 py-8 text-center">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-success-lightest text-success-foreground">
              <Icon size="md">check_circle</Icon>
            </span>
            <p className="text-body-sm text-text-secondary">
              {threshold > 0
                ? `Every active listing is above ${threshold} units in stock.`
                : "No active listings are low on stock."}
            </p>
          </div>
        ) : (
          <>
            <ul className="flex flex-col">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center gap-3 border-b border-line-soft py-3 first:pt-0 last:border-0 last:pb-0"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-line bg-paper-warm text-steel">
                    <Icon size="md">inventory_2</Icon>
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-label-md text-ink">{item.name}</p>
                    <p className="truncate text-caption text-text-secondary">
                      {formatCurrency(item.price)}
                    </p>
                    <p className="mt-1 text-caption font-semibold text-warning">
                      {formatCount(item.stock, "unit", "units")} left
                      {threshold > 0 && (
                        <span className="ml-1 font-normal text-steel">
                          (threshold {threshold})
                        </span>
                      )}
                    </p>
                  </div>
                  <Link
                    href={`/seller/products/${item.id}/edit`}
                    className="inline-flex min-h-11 shrink-0 items-center rounded-md border border-line bg-surface px-2.5 text-xs font-semibold text-accent transition-colors hover:border-accent hover:bg-accent-light"
                  >
                    Restock
                  </Link>
                </li>
              ))}
            </ul>
            {outOfStockCount > 0 && (
              <p className="mt-3 flex items-start gap-2 rounded-lg border border-error/30 bg-error-container px-3 py-2 text-caption text-on-error-container">
                <Icon size="sm">block</Icon>
                <span>
                  {outOfStockCount === 1
                    ? "1 listing is sold out."
                    : `${outOfStockCount} listings are sold out.`}{" "}
                  Sold-out listings are not in this list.
                </span>
              </p>
            )}
            {capped && (
              <p className="mt-3 text-caption text-steel">
                Showing {items.length} of {lowStockCount} listings at or below {threshold} units.
              </p>
            )}
          </>
        )}

        <p className="mt-4 flex items-start gap-2 border-t border-line-soft pt-4 text-caption text-text-muted">
          <Icon size="sm" className="shrink-0 text-steel">
            auto_mode
          </Icon>
          Automatic restock alerts aren&apos;t available. Check stock manually.
        </p>
      </div>
    </section>
  );
}
