"use client";

import { useEffect, useState } from "react";
import { commissionService } from "@/services/commission.service";
import { Icon } from "@/components/ui/components/Icon";
import { formatCurrency } from "./dashboardConfig";

export function EarningsCard() {
  const [net, setNet] = useState<number | null>(null);
  const [rate, setRate] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    commissionService
      .seller()
      .then((next) => {
        if (cancelled) return;
        setNet(next.net);
        setRate(next.rate);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        console.error("[seller/earnings]", err);
        setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const caption = failed
    ? "Commission unavailable"
    : rate === null
      ? "Loading commission"
      : `${Math.round(rate * 100)}% platform commission`;

  return (
    <div className="flex flex-col justify-between gap-5 rounded-xl border border-line bg-surface p-5">
      <div className="flex items-start justify-between gap-3">
        <span className="text-label-sm text-steel">Net after commission</span>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-light text-accent">
          <Icon size="sm">account_balance</Icon>
        </span>
      </div>
      <div>
        <p className="font-display text-headline-md text-ink tabular-nums sm:text-headline-lg">
          {net === null ? "—" : formatCurrency(net)}
        </p>
        <p className="mt-1 text-caption text-text-muted">{caption}</p>
      </div>
    </div>
  );
}
