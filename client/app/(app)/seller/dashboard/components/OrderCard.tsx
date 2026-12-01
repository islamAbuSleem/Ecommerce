import type { SellerOrder } from "@/services/seller.service";
import {
  formatCurrency,
  formatOrderDate,
  orderItemLine,
  orderQuantity,
  orderReference,
} from "./dashboardConfig";
import { OrderStatusPill } from "./OrderStatusPill";

export function OrderCard({ order }: { order: SellerOrder }) {
  return (
    <li className="px-4 py-4">
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <span className="font-display text-headline-sm text-ink">
                {orderReference(order)}
              </span>
              <span className="text-caption text-steel">{formatOrderDate(order.createdAt)}</span>
            </div>
            <p className="mt-0.5 text-caption text-steel">
              {order.itemCount} {order.itemCount === 1 ? "line" : "lines"}
            </p>
          </div>
          <OrderStatusPill status={order.status} />
        </div>

        <div className="flex items-center justify-between gap-3 rounded-lg bg-paper-warm px-3 py-2">
          <span className="flex min-w-0 items-center gap-2">
            <span className="flex h-6 min-w-6 shrink-0 items-center justify-center rounded bg-surface px-1.5 text-caption font-bold text-steel tabular-nums">
              {orderQuantity(order)}x
            </span>
            <span className="truncate text-caption text-text-secondary">{orderItemLine(order)}</span>
          </span>
          <span
            className="shrink-0 pl-2 text-sm font-semibold text-ink tabular-nums"
            title="Your share of this order, excluding other sellers' items"
          >
            {formatCurrency(order.subtotal)}
          </span>
        </div>
      </div>
    </li>
  );
}
