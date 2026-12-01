"use client";

import { useEffect, useState } from "react";
import {
  commissionService,
  type CommissionBreakdown,
} from "@/services/commission.service";
import { Button } from "@/components/ui/components/Button";
import { formatCurrency } from "./dashboardConfig";

export function CommissionOverview() {
  const [data, setData] = useState<CommissionBreakdown | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    commissionService
      .admin()
      .then((next) => {
        if (cancelled) return;
        setData(next);
      })
      .catch(() => {
        if (cancelled) return;
        console.error("[admin/commission]");
        setError("We couldn't load commission. Try again.");
      });
    return () => {
      cancelled = true;
    };
  }, [retryKey]);

  if (error) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-xl border border-line bg-surface p-6 text-center">
        <p className="text-body-sm text-text-secondary">{error}</p>
        <Button
          type="button"
          variant="secondary"
          onClick={() => {
            setError(null);
            setRetryKey((key) => key + 1);
          }}
        >
          Try again
        </Button>
      </div>
    );
  }

  if (!data) {
    return (
      <div
        role="status"
        className="h-40 animate-pulse rounded-xl border border-line bg-paper-warm/50"
        aria-label="Loading commission"
      />
    );
  }

  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-baseline justify-between gap-3 border-b border-line bg-paper-warm px-5 py-3">
        <h2 className="text-headline-sm text-ink">Commission collected</h2>
        <span className="text-caption text-steel">
          {Math.round(data.rate * 100)}% platform rate
        </span>
      </div>

      <div className="p-5">
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <dt className="text-caption text-steel">Gross sales</dt>
            <dd className="mt-1 font-display text-headline-sm text-ink tabular-nums">
              {formatCurrency(data.gross)}
            </dd>
          </div>
          <div>
            <dt className="text-caption text-steel">Commission</dt>
            <dd className="mt-1 font-display text-headline-sm text-ink tabular-nums">
              {formatCurrency(data.commission)}
            </dd>
          </div>
          <div>
            <dt className="text-caption text-steel">To sellers</dt>
            <dd className="mt-1 font-display text-headline-sm text-ink tabular-nums">
              {formatCurrency(data.net)}
            </dd>
          </div>
        </dl>
        <p className="mt-4 border-t border-line-soft pt-3 text-caption text-text-secondary">
          Across {data.orderCount} {data.orderCount === 1 ? "order" : "orders"}.
        </p>
      </div>
    </section>
  );
}
