import { Icon } from "@/components/ui/components/Icon";
import type { CartItem } from "@/components/cart/CartContext";
import { formatPrice } from "./delivery-methods";

type Props = {
  items: CartItem[];
  subtotal: number;
  shippingLabel: string;
  shippingCost: number;
  total: number;
};

export function OrderSummary({ items, subtotal, shippingLabel, shippingCost, total }: Props) {
  const itemCount = items.reduce((sum, line) => sum + line.qty, 0);

  return (
    <section
      aria-labelledby="checkout-summary"
      className="overflow-hidden rounded-xl border border-line bg-surface"
    >
      <div className="border-b border-line px-5 py-4">
        <h2 id="checkout-summary" className="text-headline-sm text-ink">
          Order summary
        </h2>
      </div>

      <div className="px-5 py-4">
        <ul className="flex flex-col gap-2.5">
          {items.map(({ product, qty }) => (
            <li
              key={product.id}
              className="flex items-baseline justify-between gap-3 text-body-sm"
            >
              <span className="min-w-0 text-text-secondary">
                <span className="block truncate text-ink">{product.name}</span>
                <span className="text-caption tabular-nums text-steel">Qty {qty}</span>
              </span>
              <span className="shrink-0 font-medium tabular-nums text-ink">
                {formatPrice(product.price * qty)}
              </span>
            </li>
          ))}
        </ul>

        <dl className="mt-4 space-y-2 border-t border-line-soft pt-4 text-body-sm">
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-text-secondary">
              Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"})
            </dt>
            <dd className="tabular-nums text-ink">{formatPrice(subtotal)}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-text-secondary">{shippingLabel}</dt>
            <dd className={`tabular-nums ${shippingCost === 0 ? "text-accent" : "text-ink"}`}>
              {shippingCost === 0 ? "Free" : formatPrice(shippingCost)}
            </dd>
          </div>
        </dl>

        <div className="mt-4 flex items-baseline justify-between gap-3 border-t border-line pt-4">
          <span className="text-label-md text-ink">Total</span>
          <span className="font-display text-headline-md tabular-nums text-ink">
            {formatPrice(total)}
          </span>
        </div>

        <p className="mt-4 flex items-start gap-2 rounded-lg bg-paper-warm p-3 text-caption text-text-secondary">
          <Icon size="sm" className="mt-0.5 shrink-0 text-steel">
            inventory_2
          </Icon>
          Stock is checked again when you place the order.
        </p>
      </div>
    </section>
  );
}
