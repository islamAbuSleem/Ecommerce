"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/components/Button";
import { Icon } from "@/components/ui/components/Icon";
import { ApiError } from "@/services/api";
import {
  sellerService,
  type SellerOrderList,
  type SellerRange,
  type SellerStats,
} from "@/services/seller.service";
import { formatCount, formatCurrency, filterCount, rangeLabel } from "./dashboardConfig";
import { DateRangeControl } from "./DateRangeControl";
import { DashboardSkeleton } from "./DashboardSkeleton";
import { MetricCard } from "./MetricCard";
import { OrdersPanel } from "./OrdersPanel";
import { PayoutBanner } from "./PayoutBanner";
import { StockAlerts } from "./StockAlerts";
import { StudioHeader } from "./StudioHeader";
import { EarningsCard } from "./EarningsCard";

const EMPTY_STATS: SellerStats = {
  gmv: 0,
  orderCount: 0,
  activeSkuCount: 0,
  inStockSkuCount: 0,
  lowStockCount: 0,
  outOfStockCount: 0,
  lowStockItems: [],
  lowStockThreshold: 0,
  statusCounts: {},
};

const EMPTY_ORDERS: SellerOrderList = { items: [], total: 0, statusCounts: {} };

type RangeStats = Partial<Record<SellerRange, SellerStats>>;
type RangeErrors = Partial<Record<SellerRange, string>>;

export function SellerDashboard() {
  const [range, setRange] = useState<SellerRange>("all");
  const [statsByRange, setStatsByRange] = useState<RangeStats>({});
  const [statsErrors, setStatsErrors] = useState<RangeErrors>({});
  const [pendingRange, setPendingRange] = useState<SellerRange | null>("all");
  const [orders, setOrders] = useState<SellerOrderList | null>(null);
  const [ordersError, setOrdersError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);

  const changeRange = (next: SellerRange) => {
    setRange(next);
    if (statsByRange[next] === undefined) setPendingRange(next);
  };

  useEffect(() => {
    let cancelled = false;

    sellerService
      .stats(range)
      .then((next) => {
        if (cancelled) return;
        setStatsByRange((prev) => ({ ...prev, [range]: next }));
        setPendingRange((current) => (current === range ? null : current));
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        console.error("[seller/dashboard/stats]", err);
        const status = err instanceof ApiError ? err.status : undefined;
        setStatsErrors((prev) => ({
          ...prev,
          [range]:
            status === 403
              ? "Your seller account can't read these numbers. Contact the marketplace team."
              : "We couldn't load the numbers for that period.",
        }));
        setPendingRange((current) => (current === range ? null : current));
      });

    return () => {
      cancelled = true;
    };
  }, [range, retryKey]);

  useEffect(() => {
    let cancelled = false;

    sellerService
      .orders()
      .then((next) => {
        if (cancelled) return;
        setOrders(next);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        console.error("[seller/dashboard/orders]", err);
        setOrdersError("We couldn't load your order queue. Try again in a moment.");
      });

    return () => {
      cancelled = true;
    };
  }, [retryKey]);

  if (!orders && !ordersError) return <DashboardSkeleton />;

  const stats = statsByRange[range] ?? EMPTY_STATS;
  const statsError = statsErrors[range];
  const statsLoading = pendingRange === range;
  const orderData = orders ?? EMPTY_ORDERS;
  const toShipCount = filterCount(orders?.statusCounts, "to_ship");

  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 pb-20 sm:px-6 lg:px-8">
      <StudioHeader />

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-headline-sm text-ink">Overview</h2>
          <p className="mt-1 text-body-sm text-text-secondary">
            Sales, listings and orders for the selected period.
          </p>
        </div>
        <DateRangeControl value={range} onChange={changeRange} />
      </div>

      {ordersError ? (
        <div
          role="alert"
          className="mt-6 flex flex-col items-center gap-3 rounded-xl border border-line bg-surface px-6 py-14 text-center"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-light text-accent">
            <Icon size="lg">error</Icon>
          </span>
          <p className="text-headline-sm text-ink">Dashboard data unavailable</p>
          <p className="max-w-sm text-body-sm text-text-secondary">{ordersError}</p>
          <Button
            type="button"
            variant="primary"
            className="mt-1"
            onClick={() => {
              setOrdersError(null);
              setRetryKey((key) => key + 1);
            }}
          >
            Try again
          </Button>
        </div>
      ) : (
        <>
          {statsError && (
            <p
              role="alert"
              className="mt-4 rounded-lg border border-error/40 bg-error-container px-3.5 py-2.5 text-body-sm text-on-error-container"
            >
              {statsError}
            </p>
          )}

          <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
            <MetricCard
              label={range === "all" ? "Total GMV" : `GMV · ${rangeLabel(range)}`}
              value={statsLoading ? "—" : formatCurrency(stats.gmv)}
              icon="payments"
              iconChip="bg-accent-light text-accent"
              caption="Sales value across your orders"
            />
            <EarningsCard />
            <MetricCard
              label="Orders"
              value={statsLoading ? "—" : String(stats.orderCount)}
              icon="local_shipping"
              iconChip="bg-info-lightest text-info-foreground"
              caption={`${formatCount(toShipCount, "order", "orders")} still need dispatch`}
            />
            <MetricCard
              label="Active listings"
              value={statsLoading ? "—" : String(stats.activeSkuCount)}
              icon="inventory_2"
              iconChip="bg-paper-warm text-steel"
              caption={
                statsLoading
                  ? "Loading catalog counts"
                  : `${stats.inStockSkuCount} in stock · ${stats.lowStockCount} low · ${stats.outOfStockCount} sold out`
              }
            />
          </div>

          <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="flex flex-col gap-6 lg:col-span-8">
              <PayoutBanner />
              <OrdersPanel
                orders={orderData.items}
                total={orderData.total}
                statusCounts={orderData.statusCounts}
              />
            </div>
            <div className="lg:col-span-4">
              <StockAlerts
                items={stats.lowStockItems}
                lowStockCount={stats.lowStockCount}
                outOfStockCount={stats.outOfStockCount}
                threshold={stats.lowStockThreshold}
                loading={statsLoading}
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
