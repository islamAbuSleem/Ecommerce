"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ApiError } from "@/services/api";
import {
  adminService,
  type AdminAnalytics,
  type AdminAnalyticsRange,
} from "@/services/admin.service";
import { Button } from "@/components/ui/components/Button";
import { Icon } from "@/components/ui/components/Icon";
import { loadError } from "../../vendors/components/adminConfig";
import { ANALYTICS_RANGES, formatCurrency, formatInt } from "./dashboardConfig";
import { DashboardSkeleton } from "./DashboardSkeleton";
import { KpiCard } from "./KpiCard";
import { OrdersOverTimeChart } from "./OrdersOverTimeChart";
import { CategoryGmvBar } from "./CategoryGmvBar";
import { TopSellersTable } from "./TopSellersTable";
import { LowStockWidget } from "./LowStockWidget";
import { PayoutsNotConfigured } from "./PayoutsNotConfigured";
import { CommissionOverview } from "./CommissionOverview";

type RangeDataMap = Partial<Record<AdminAnalyticsRange, AdminAnalytics>>;
type RangeErrorMap = Partial<Record<AdminAnalyticsRange, string>>;

export function AdminDashboard() {
  const [range, setRange] = useState<AdminAnalyticsRange>("30d");
  const [dataByRange, setDataByRange] = useState<RangeDataMap>({});
  const [errorsByRange, setErrorsByRange] = useState<RangeErrorMap>({});
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    adminService
      .analytics(range)
      .then((next) => {
        if (cancelled) return;
        setDataByRange((prev) => ({ ...prev, [range]: next }));
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        console.error("[admin/dashboard]", err);
        const status = err instanceof ApiError ? err.status : undefined;
        setErrorsByRange((prev) => ({ ...prev, [range]: loadError(status) }));
      });

    return () => {
      cancelled = true;
    };
  }, [range, retryKey]);

  const data = dataByRange[range];
  const error = errorsByRange[range];
  const loading = data === undefined && error === undefined;

  if (error) {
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
            Platform overview
          </span>
        </nav>

        <div
          role="alert"
          className="mt-2 flex flex-col items-center gap-3 rounded-xl border border-line bg-surface px-6 py-14 text-center"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-light text-accent">
            <Icon size="lg">error</Icon>
          </span>
          <p className="text-headline-sm text-ink">Couldn&apos;t load platform analytics</p>
          <p className="max-w-sm text-body-sm text-text-secondary">{error}</p>
          <Button
            type="button"
            variant="primary"
            className="mt-1"
            onClick={() => {
              setErrorsByRange((prev) => {
                const next = { ...prev };
                delete next[range];
                return next;
              });
              setRetryKey((key) => key + 1);
            }}
          >
            Try again
          </Button>
        </div>
      </div>
    );
  }

  if (!data || loading) return <DashboardSkeleton />;

  const { kpis, series, seriesLabel, categories, topSellers, lowStock } = data;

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
          Platform overview
        </span>
      </nav>

      <header className="flex flex-col gap-4 border-b border-line pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-headline-lg-mobile text-ink sm:text-headline-lg">
            Platform overview
          </h1>
          <p className="mt-2 max-w-2xl text-body-md text-text-secondary">
            Marketplace health from live orders, sellers and listings. The reporting window
            applies to sales figures; seller counts and stock are current state.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Reporting window"
            className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface p-1"
          >
            {ANALYTICS_RANGES.map((entry) => {
              const active = range === entry.id;
              const short = entry.label.replace("Last ", "").replace("All time", "All");
              return (
                <button
                  key={entry.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setRange(entry.id)}
                  className={`inline-flex min-h-11 items-center rounded-md px-2.5 text-label-sm transition-colors ${
                    active
                      ? "bg-accent text-paper-bright"
                      : "text-text-secondary hover:bg-paper-warm hover:text-ink"
                  }`}
                >
                  {short}
                </button>
              );
            })}
          </div>
          <Link
            href="/admin/vendors"
            className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-line bg-surface px-3.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <Icon size="sm">how_to_reg</Icon>
            Review applications
            {kpis.pendingApplications > 0 ? ` (${kpis.pendingApplications})` : ""}
          </Link>
        </div>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="Gross sales"
          value={formatCurrency(kpis.gmv)}
          icon="payments"
          iconChip="bg-accent-light text-accent"
          caption="Sum of order totals in window"
        />
        <KpiCard
          label="Orders"
          value={formatInt(kpis.orderCount)}
          icon="receipt_long"
          iconChip="bg-paper-warm text-ink"
          caption="Placed in this window"
        />
        <KpiCard
          label="Approved sellers"
          value={formatInt(kpis.approvedSellers)}
          icon="storefront"
          iconChip="bg-success-lightest text-success-foreground"
          caption="Live storefronts"
        />
        <KpiCard
          label="Pending applications"
          value={formatInt(kpis.pendingApplications)}
          icon="how_to_reg"
          iconChip="bg-warning-lightest text-warning"
          caption="Awaiting admin review"
        />
      </div>

      <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-7">
          <OrdersOverTimeChart series={series} label={seriesLabel} />
          <CategoryGmvBar categories={categories} />
        </div>
        <div className="flex flex-col gap-6 lg:col-span-5">
          <TopSellersTable sellers={topSellers} />
          <LowStockWidget lowStock={lowStock} />
          <CommissionOverview />
          <PayoutsNotConfigured />
        </div>
      </div>
    </div>
  );
}
