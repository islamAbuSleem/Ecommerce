import { Icon } from "@/components/ui/components/Icon";
import { Input } from "@/components/ui/components/Input";

export type CardValues = {
  number: string;
  expiry: string;
  cvc: string;
};

export type CardErrors = Partial<Record<keyof CardValues, string>>;

export type CardField = keyof CardValues;

export function formatCardNumber(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 19);
  return digits.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
}

export function formatExpiry(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)} / ${digits.slice(2)}`;
}

export function validateCard(values: CardValues): CardErrors {
  const errors: CardErrors = {};
  const digits = values.number.replace(/\D/g, "");
  if (digits.length < 12 || digits.length > 19) {
    errors.number = "Enter a valid card number.";
  }
  const expiryDigits = values.expiry.replace(/\D/g, "");
  const month = Number(expiryDigits.slice(0, 2));
  const year = Number(expiryDigits.slice(2, 4));
  if (expiryDigits.length !== 4 || month < 1 || month > 12) {
    errors.expiry = "Use MM / YY format.";
  } else {
    const now = new Date();
    const currentYear = now.getFullYear() % 100;
    const currentMonth = now.getMonth() + 1;
    if (year < currentYear || (year === currentYear && month < currentMonth)) {
      errors.expiry = "This card has expired.";
    }
  }
  if (!/^\d{3,4}$/.test(values.cvc)) {
    errors.cvc = "Enter the 3–4 digit code.";
  }
  return errors;
}

type Props = {
  values: CardValues;
  errors: CardErrors;
  onChange: (field: CardField, value: string) => void;
  paymentsConfigured?: boolean | null;
};

export function PaymentForm({ values, errors, onChange, paymentsConfigured }: Props) {
  const note =
    paymentsConfigured === false
      ? "Card payment is not configured yet. The order is recorded and confirmed here — no card is charged."
      : paymentsConfigured === true
        ? "Card details are checked in this browser, then you continue to Stripe to pay."
        : "Card details are checked in this browser before the order is placed.";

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
        <Input
          id="card-number"
          label="Card number"
          icon="credit_card"
          type="text"
          inputMode="numeric"
          autoComplete="cc-number"
          placeholder="1234 5678 9012 3456"
          value={values.number}
          error={errors.number}
          onChange={(event) => onChange("number", formatCardNumber(event.target.value))}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            id="card-expiry"
            label="Expiration"
            type="text"
            inputMode="numeric"
            autoComplete="cc-exp"
            placeholder="MM / YY"
            value={values.expiry}
            error={errors.expiry}
            onChange={(event) => onChange("expiry", formatExpiry(event.target.value))}
          />
          <Input
            id="card-cvc"
            label="CVC"
            type="password"
            inputMode="numeric"
            autoComplete="cc-csc"
            maxLength={4}
            placeholder="123"
            value={values.cvc}
            error={errors.cvc}
            onChange={(event) => onChange("cvc", event.target.value.replace(/\D/g, "").slice(0, 4))}
          />
        </div>

        <p className="flex items-start gap-2 rounded-lg bg-paper-warm p-3 text-caption text-text-secondary">
          <Icon size="sm" className="mt-0.5 shrink-0 text-steel">
            info
          </Icon>
          {note}
        </p>
      </div>
    </section>
  );
}
