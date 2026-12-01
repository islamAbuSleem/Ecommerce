"use client";

import { Icon } from "@/components/ui/components/Icon";
import type { SellerRange } from "@/services/seller.service";
import { RANGE_OPTIONS } from "./dashboardConfig";

type Props = {
  value: SellerRange;
  onChange: (range: SellerRange) => void;
};

export function DateRangeControl({ value, onChange }: Props) {
  return (
    <div className="flex w-full flex-col gap-1.5 sm:w-auto">
      <label htmlFor="seller-reporting-period" className="sr-only">
        Reporting period
      </label>
      <div className="flex min-h-11 items-center gap-2 rounded-lg border border-line bg-surface px-3">
        <Icon size="sm" className="text-steel">
          calendar_today
        </Icon>
        <select
          id="seller-reporting-period"
          aria-describedby="seller-reporting-help"
          value={value}
          onChange={(e) => onChange(e.target.value as SellerRange)}
          className="h-11 cursor-pointer bg-transparent pr-1 text-sm font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {RANGE_OPTIONS.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
        <Icon size="xs" className="text-steel">
          expand_more
        </Icon>
      </div>
      <p id="seller-reporting-help" className="text-caption text-text-muted">
        Applies to the sales and order figures. Stock levels are always current.
      </p>
    </div>
  );
}
