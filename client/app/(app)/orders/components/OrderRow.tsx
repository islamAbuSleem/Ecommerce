import Link from "next/link";
import type { Order } from "@/services/orders.service";
import { Icon } from "@/components/ui/components/Icon";
import { OrderStatusPill } from "./OrderStatusPill";
import {
  formatCurrency,
  formatOrderDate,
  lineItemsSummary,
  orderReference,
  totalQuantity,
} from "./ordersConfig";

export function OrderRow({ order }: { order: Order }) {
  const itemCount = totalQuantity(order);

  return (
    <li className="border-b border-line-soft last:border-0">
      <Link
        href={`/orders/${order.id}`}
        className="group flex flex-col gap-3 px-4 py-4 transition-colors hover:bg-paper-warm"
      >
        <span className="flex items-start justify-between gap-3">
          <span className="min-w-0">
            <span className="block font-display text-headline-sm text-ink transition-colors group-hover:text-accent">
              {orderReference(order)}
            </span>
            <span className="mt-1 block text-caption text-steel">
              {formatOrderDate(order.createdAt)} · {itemCount}{" "}
              {itemCount === 1 ? "item" : "items"}
            </span>
          </span>
          <OrderStatusPill status={order.status} />
        </span>

        <span className="block truncate text-body-sm text-text-secondary">
          {lineItemsSummary(order)}
        </span>

        <span className="flex items-center justify-between gap-3 border-t border-line-soft pt-3">
          <span className="font-display text-headline-sm text-ink tabular-nums">
            {formatCurrency(order.total)}
          </span>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent">
            View order
            <Icon size="sm">arrow_forward</Icon>
          </span>
        </span>
      </Link>
    </li>
  );
}
