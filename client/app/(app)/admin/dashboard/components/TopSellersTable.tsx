import type { AdminAnalyticsTopSeller } from "@/services/admin.service";
import { formatCurrency, formatInt, sellerDisplayName } from "./dashboardConfig";

export function TopSellersTable({ sellers }: { sellers: AdminAnalyticsTopSeller[] }) {
  if (sellers.length === 0) {
    return (
      <section className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="border-b border-line bg-paper-warm px-5 py-3">
          <h2 className="text-headline-sm text-ink">Top sellers by GMV</h2>
        </div>
        <p className="px-5 py-8 text-body-sm text-text-secondary">
          No seller sales in this period yet.
        </p>
      </section>
    );
  }

  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-baseline justify-between gap-3 border-b border-line bg-paper-warm px-5 py-3">
        <h2 className="text-headline-sm text-ink">Top sellers by GMV</h2>
        <span className="text-caption text-steel">{formatInt(sellers.length)} sellers</span>
      </div>
      <ul className="divide-y divide-line-soft">
        {sellers.map((seller, index) => (
          <li key={seller.sellerId} className="flex items-center gap-3 px-5 py-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-line bg-paper-warm font-display text-caption text-steel">
              {index + 1}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-label-md text-ink">
                {sellerDisplayName(seller.name, "Unnamed seller")}
              </p>
              <p className="text-caption text-text-secondary">
                {formatInt(seller.orders)} {seller.orders === 1 ? "order" : "orders"}
              </p>
            </div>
            <span className="shrink-0 text-label-md text-ink tabular-nums">
              {formatCurrency(seller.gmv)}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
