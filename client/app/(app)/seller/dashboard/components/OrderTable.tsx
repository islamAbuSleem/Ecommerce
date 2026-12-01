import type { SellerOrder } from "@/services/seller.service";
import {
  formatCurrency,
  formatOrderDate,
  orderItemLine,
  orderQuantity,
  orderReference,
} from "./dashboardConfig";
import { OrderStatusPill } from "./OrderStatusPill";

export function OrderTable({ orders }: { orders: SellerOrder[] }) {
  return (
    <table className="w-full border-collapse text-left">
      <caption className="sr-only">
        Order queue: each order reference, date, line items, your amount and status.
      </caption>
      <thead>
        <tr className="border-b border-line bg-paper-warm">
          <th scope="col" className="px-5 py-3 text-label-sm text-steel">
            Order
          </th>
          <th scope="col" className="px-4 py-3 text-label-sm text-steel">
            Items
          </th>
          <th scope="col" className="px-4 py-3 text-right text-label-sm text-steel">
            Your amount
          </th>
          <th scope="col" className="px-5 py-3 text-label-sm text-steel">
            Status
          </th>
        </tr>
      </thead>
      <tbody>
        {orders.map((order) => (
          <tr
            key={order.id}
            className="border-b border-line-soft transition-colors last:border-0 hover:bg-paper-warm"
          >
            <td className="whitespace-nowrap px-5 py-3.5">
              <div className="font-display text-headline-sm text-ink">
                {orderReference(order)}
              </div>
              <div className="text-caption text-steel">{formatOrderDate(order.createdAt)}</div>
            </td>
            <td className="px-4 py-3.5">
              <div className="max-w-[260px] truncate text-body-sm font-medium text-ink">
                {orderItemLine(order)}
              </div>
              <div className="text-caption text-steel">
                {orderQuantity(order)} units across {order.itemCount}{" "}
                {order.itemCount === 1 ? "line" : "lines"}
              </div>
            </td>
            <td className="whitespace-nowrap px-4 py-3.5 text-right text-body-sm font-semibold text-ink tabular-nums">
              {formatCurrency(order.subtotal)}
            </td>
            <td className="px-5 py-3.5">
              <OrderStatusPill status={order.status} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
