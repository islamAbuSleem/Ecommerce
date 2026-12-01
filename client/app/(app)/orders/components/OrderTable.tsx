import Link from "next/link";
import type { Order } from "@/services/orders.service";
import { Icon } from "@/components/ui/components/Icon";
import { OrderStatusPill } from "./OrderStatusPill";
import {
  formatCurrency,
  formatOrderDate,
  lineItemsSummary,
  orderReference,
} from "./ordersConfig";

export function OrderTable({ orders }: { orders: Order[] }) {
  return (
    <table className="w-full border-collapse text-left">
      <caption className="sr-only">
        Your purchase ledger, newest first: order reference, date placed, line items, total and
        status for each order.
      </caption>
      <thead>
        <tr className="border-b border-line bg-paper-warm">
          <th scope="col" className="w-14 px-4 py-3 text-label-sm text-steel">
            <span className="sr-only">Row</span>No.
          </th>
          <th scope="col" className="px-4 py-3 text-label-sm text-steel">
            Order
          </th>
          <th scope="col" className="px-4 py-3 text-label-sm text-steel">
            Placed
          </th>
          <th scope="col" className="px-4 py-3 text-label-sm text-steel">
            Items
          </th>
          <th scope="col" className="px-4 py-3 text-right text-label-sm text-steel">
            Total
          </th>
          <th scope="col" className="px-4 py-3 text-label-sm text-steel">
            Status
          </th>
          <th scope="col" className="px-4 py-3 text-right text-label-sm text-steel">
            <span className="sr-only">Details</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {orders.map((order, index) => (
          <tr
            key={order.id}
            className="border-b border-line-soft transition-colors last:border-0 hover:bg-paper-warm"
          >
            <td className="px-4 py-3 text-caption text-steel tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </td>
            <td className="whitespace-nowrap px-4 py-3 font-display text-headline-sm text-ink">
              {orderReference(order)}
            </td>
            <td className="whitespace-nowrap px-4 py-3 text-body-sm text-text-secondary">
              {formatOrderDate(order.createdAt)}
            </td>
            <td className="max-w-[22rem] truncate px-4 py-3 text-body-sm text-text-secondary">
              {lineItemsSummary(order)}
            </td>
            <td className="whitespace-nowrap px-4 py-3 text-right text-body-sm font-semibold text-ink tabular-nums">
              {formatCurrency(order.total)}
            </td>
            <td className="px-4 py-3">
              <OrderStatusPill status={order.status} />
            </td>
            <td className="px-4 py-3 text-right">
              <Link
                href={`/orders/${order.id}`}
                className="inline-flex items-center gap-1 whitespace-nowrap text-sm font-semibold text-accent transition-colors hover:text-accent-dark"
              >
                Details
                <Icon size="sm">arrow_forward</Icon>
              </Link>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
