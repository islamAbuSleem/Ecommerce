import type { AdminAnalyticsCategory } from "@/services/admin.service";
import { CHART_COLORS, formatCurrency, formatInt } from "./dashboardConfig";

export function CategoryGmvBar({ categories }: { categories: AdminAnalyticsCategory[] }) {
  if (categories.length === 0) {
    return (
      <section className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="border-b border-line bg-paper-warm px-5 py-3">
          <h2 className="text-headline-sm text-ink">GMV by category</h2>
        </div>
        <p className="px-5 py-8 text-body-sm text-text-secondary">
          No orders yet, so there is no category breakdown to show.
        </p>
      </section>
    );
  }

  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-baseline justify-between gap-3 border-b border-line bg-paper-warm px-5 py-3">
        <h2 className="text-headline-sm text-ink">GMV by category</h2>
        <span className="text-caption text-steel">{formatInt(categories.length)} categories</span>
      </div>

      <div className="p-5">
        <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-paper-warm">
          {categories.map((entry, index) => (
            <div
              key={entry.category}
              className={CHART_COLORS[index % CHART_COLORS.length]}
              style={{ width: `${Math.max(entry.share, 0)}%` }}
              title={`${entry.category} ${entry.share}%`}
            />
          ))}
        </div>
        <ul className="mt-4 flex flex-col divide-y divide-line-soft">
          {categories.map((entry, index) => (
            <li
              key={entry.category}
              className="flex items-center justify-between gap-3 py-2.5"
            >
              <span className="flex min-w-0 items-center gap-2">
                <span
                  aria-hidden="true"
                  className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                    CHART_COLORS[index % CHART_COLORS.length]
                  }`}
                />
                <span className="truncate text-body-sm text-ink">{entry.category}</span>
                <span className="shrink-0 text-caption text-steel">
                  {formatInt(entry.units)} units
                </span>
              </span>
              <span className="shrink-0 text-right">
                <span className="text-label-md text-ink tabular-nums">
                  {formatCurrency(entry.gmv)}
                </span>
                <span className="block text-caption text-steel">{entry.share}% of GMV</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
