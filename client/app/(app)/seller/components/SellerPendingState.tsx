import Link from "next/link";
import { Icon } from "@/components/ui/components/Icon";
import {
  NEUTRAL_SELLER_STATUS_COPY,
  SELLER_STATUS_COPY,
  type SellerStatusCopy,
} from "../dashboard/components/dashboardConfig";

export function SellerPendingState({ status }: { status: string | null }) {
  const copy: SellerStatusCopy = (status && SELLER_STATUS_COPY[status]) || NEUTRAL_SELLER_STATUS_COPY;

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6">
      <div className="flex flex-col items-center gap-4 rounded-xl border border-line bg-surface px-6 py-12 text-center sm:px-10">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-light text-accent">
          <Icon size="lg">{copy.icon}</Icon>
        </span>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${copy.chip}`}
        >
          <Icon size="xs">shield</Icon>
          {copy.label}
        </span>
        <h1 className="font-display text-headline-md text-ink">{copy.title}</h1>
        <p className="max-w-md text-body-md text-text-secondary">{copy.body}</p>
        <Link
          href="/products"
          className="mt-2 inline-flex items-center gap-2 rounded-lg border border-line bg-surface min-h-11 px-4 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
        >
          <Icon size="sm">storefront</Icon>
          Browse the marketplace
        </Link>
      </div>
    </div>
  );
}
