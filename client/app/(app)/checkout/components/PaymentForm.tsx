import { Icon } from "@/components/ui/components/Icon";

type Props = {
  paymentsConfigured?: boolean | null;
};

export function PaymentForm({ paymentsConfigured }: Props) {
  const note =
    paymentsConfigured === false
      ? "Stripe is not configured. The order is recorded and confirmed here; no card is charged."
      : paymentsConfigured === true
        ? "After you place the order, you will be redirected to Stripe's secure checkout page. Card details are entered there and are not stored by Marketplace."
        : "Payment details are entered on Stripe's secure checkout page after the order is placed. Marketplace does not store card data.";

  return (
    <section
      aria-labelledby="checkout-payment"
      className="rounded-xl border border-line bg-surface p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line-soft pb-4">
        <h2 id="checkout-payment" className="text-headline-sm text-ink">
          Payment
        </h2>
        {paymentsConfigured === false && (
          <span className="rounded-full border border-line bg-paper-warm px-2.5 py-1 text-caption font-medium text-text-secondary">
            Not configured
          </span>
        )}
      </div>

      <div className="flex flex-col gap-4 pt-5">
        <p className="flex items-start gap-2 rounded-lg bg-paper-warm p-3 text-caption text-text-secondary">
          <Icon size="sm" className="mt-0.5 shrink-0 text-steel">
            lock
          </Icon>
          {note}
        </p>
      </div>
    </section>
  );
}
