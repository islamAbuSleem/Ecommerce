import type { AdminAnalyticsSeriesPoint } from "@/services/admin.service";
import { formatCurrency, formatInt } from "./dashboardConfig";

type Props = {
  series: AdminAnalyticsSeriesPoint[];
  label: string;
};

export function OrdersOverTimeChart({ series, label }: Props) {
  const maxOrders = series.reduce((max, point) => Math.max(max, point.orders), 0);
  const totalOrders = series.reduce((sum, point) => sum + point.orders, 0);
  const totalGmv = series.reduce((sum, point) => sum + point.gmv, 0);
  const first = series[0];
  const last = series[series.length - 1];

  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-baseline justify-between gap-3 border-b border-line bg-paper-warm px-5 py-3">
        <h2 className="text-headline-sm text-ink">Orders over time</h2>
        <span className="text-caption text-steel">{label}</span>
      </div>

      <div className="p-5">
        <div
          className="flex h-36 items-end gap-px"
          role="img"
          aria-label={`${label}: ${formatInt(totalOrders)} orders, ${formatCurrency(totalGmv)} in gross sales`}
        >
          {series.map((point) => {
            const heightPct =
              maxOrders > 0
                ? Math.max((point.orders / maxOrders) * 100, point.orders > 0 ? 6 : 0)
                : 0;
            return (
              <div
                key={point.day}
                className="flex h-full flex-1 items-end"
                title={`${point.day} — ${point.orders} orders, ${formatCurrency(point.gmv)}`}
              >
                <div
                  className={`w-full rounded-t-sm ${
                    point.orders > 0 ? "bg-accent" : "bg-line-soft"
                  }`}
                  style={{ height: `${heightPct}%` }}
                />
              </div>
            );
          })}
        </div>

        <div className="mt-2 flex justify-between text-caption text-steel">
          <span>{first?.day}</span>
          <span>{last?.day}</span>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-line-soft pt-3">
          <span className="text-body-sm text-text-secondary">
            {formatInt(totalOrders)} orders · {label}
          </span>
          <span className="text-label-md text-ink tabular-nums">{formatCurrency(totalGmv)}</span>
        </div>
      </div>
    </section>
  );
}
