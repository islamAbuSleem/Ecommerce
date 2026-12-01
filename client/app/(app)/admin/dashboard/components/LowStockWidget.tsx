import type { AdminAnalyticsLowStock } from "@/services/admin.service";
import { Icon } from "@/components/ui/components/Icon";
import { formatCurrency, formatInt } from "./dashboardConfig";

export function LowStockWidget({ lowStock }: { lowStock: AdminAnalyticsLowStock }) {
  const { count, outOfStockCount, items } = lowStock;

  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-baseline justify-between gap-3 border-b border-line bg-paper-warm px-5 py-3">
        <h2 className="text-headline-sm text-ink">Low stock</h2>
        <span className="text-caption text-steel">
          {formatInt(count)} low · {formatInt(outOfStockCount)} sold out
        </span>
      </div>

      {items.length === 0 ? (
        <div className="m-5 flex flex-col items-center gap-2 rounded-lg border border-line-soft bg-paper-warm/50 px-4 py-8 text-center">
          <Icon size="lg" className="text-steel">
            inventory_2
          </Icon>
          <p className="text-body-sm text-text-secondary">
            All active listings are sufficiently stocked.
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-line-soft">
          {items.map((item) => (
            <li key={item.id} className="flex items-center gap-3 px-5 py-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-warning-lightest text-warning">
                <Icon size="sm">production_quantity_limits</Icon>
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-label-md text-ink">{item.name}</p>
                <p className="truncate text-caption text-text-secondary">
                  {item.sellerName ?? "Unknown seller"} · {formatCurrency(item.price)}
                </p>
              </div>
              <span className="shrink-0 rounded-md bg-warning-lightest px-2 py-0.5 text-caption font-semibold text-warning">
                {item.stock} left
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
