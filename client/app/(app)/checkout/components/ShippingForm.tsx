import { Input } from "@/components/ui/components/Input";
import { Icon } from "@/components/ui/components/Icon";
import { DELIVERY_METHODS, formatPrice, type DeliveryMethodId } from "./delivery-methods";

export type ShippingValues = {
  fullName: string;
  address: string;
  city: string;
  zip: string;
  country: string;
  deliveryMethod: DeliveryMethodId;
};

export type ShippingErrors = Partial<
  Record<"fullName" | "address" | "city" | "zip" | "country", string>
>;

export type ShippingField = keyof ShippingValues;

const TEXT_FIELDS: {
  name: Exclude<ShippingField, "deliveryMethod" | "country">;
  id: string;
  label: string;
  placeholder: string;
  autoComplete: string;
  icon: string;
}[] = [
  {
    name: "fullName",
    id: "checkout-full-name",
    label: "Full name",
    placeholder: "Your full name",
    autoComplete: "name",
    icon: "person",
  },
  {
    name: "address",
    id: "checkout-address",
    label: "Street address",
    placeholder: "Street and apartment",
    autoComplete: "street-address",
    icon: "home",
  },
  {
    name: "city",
    id: "checkout-city",
    label: "City",
    placeholder: "City",
    autoComplete: "address-level2",
    icon: "location_city",
  },
  {
    name: "zip",
    id: "checkout-zip",
    label: "Postal code",
    placeholder: "Postal code",
    autoComplete: "postal-code",
    icon: "markunread_mailbox",
  },
];

const COUNTRIES: { code: string; label: string }[] = [
  { code: "US", label: "United States" },
  { code: "CA", label: "Canada" },
  { code: "GB", label: "United Kingdom" },
  { code: "DE", label: "Germany" },
  { code: "FR", label: "France" },
  { code: "AE", label: "United Arab Emirates" },
];

type Props = {
  values: ShippingValues;
  errors: ShippingErrors;
  onChange: (field: ShippingField, value: string) => void;
  shippingConfigured?: boolean | null;
};

export function ShippingForm({ values, errors, onChange, shippingConfigured }: Props) {
  return (
    <section
      aria-labelledby="checkout-shipping"
      className="rounded-xl border border-line bg-surface p-5 sm:p-6"
    >
      <div className="border-b border-line-soft pb-4">
        <h2 id="checkout-shipping" className="text-headline-sm text-ink">
          Delivery details
        </h2>
        <p className="mt-1 text-body-sm text-text-secondary">
          We use this address to deliver the order.
        </p>
      </div>

      <div className="flex flex-col gap-4 pt-5">
        {TEXT_FIELDS.slice(0, 2).map((field) => (
          <Input
            key={field.name}
            id={field.id}
            label={field.label}
            placeholder={field.placeholder}
            autoComplete={field.autoComplete}
            icon={field.icon}
            value={values[field.name]}
            error={errors[field.name]}
            onChange={(event) => onChange(field.name, event.target.value)}
          />
        ))}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {TEXT_FIELDS.slice(2).map((field) => (
            <Input
              key={field.name}
              id={field.id}
              label={field.label}
              placeholder={field.placeholder}
              autoComplete={field.autoComplete}
              icon={field.icon}
              value={values[field.name]}
              error={errors[field.name]}
              onChange={(event) => onChange(field.name, event.target.value)}
            />
          ))}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="checkout-country" className="text-label-sm text-text-secondary">
            Country
          </label>
          <select
            id="checkout-country"
            autoComplete="country"
            value={values.country}
            aria-invalid={errors.country ? true : undefined}
            aria-describedby={errors.country ? "checkout-country-error" : undefined}
            onChange={(event) => onChange("country", event.target.value)}
            className={`h-11 w-full rounded-lg border bg-surface px-3.5 text-body-md text-ink transition-colors focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent focus:ring-2 focus:ring-accent/20 ${
              errors.country ? "border-error" : "border-line"
            }`}
          >
            <option value="">Select country</option>
            {COUNTRIES.map((country) => (
              <option key={country.code} value={country.code}>
                {country.label}
              </option>
            ))}
          </select>
          {errors.country && (
            <span id="checkout-country-error" role="alert" className="text-xs text-error">
              {errors.country}
            </span>
          )}
        </div>

        <fieldset className="border-t border-line-soft pt-5">
          <legend className="text-label-sm uppercase tracking-[0.12em] text-steel">
            Delivery method
          </legend>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {DELIVERY_METHODS.map((method) => {
              const selected = values.deliveryMethod === method.id;

              return (
                <label
                  key={method.id}
                  className={`flex cursor-pointer flex-col gap-1.5 rounded-lg border p-4 transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent ${
                    selected
                      ? "border-accent bg-accent-light"
                      : "border-line bg-surface hover:border-accent"
                  }`}
                >
                  <span className="flex items-start justify-between gap-3">
                    <span className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="delivery_method"
                        value={method.id}
                        checked={selected}
                        onChange={() => onChange("deliveryMethod", method.id)}
                        className="h-4 w-4 shrink-0 cursor-pointer accent-accent"
                      />
                      <Icon size="md" className="text-accent">
                        {method.icon}
                      </Icon>
                      <span className="text-label-md text-ink">{method.label}</span>
                    </span>
                    <span className="shrink-0 text-label-md tabular-nums text-ink">
                      {method.price === 0 ? "Free" : formatPrice(method.price)}
                    </span>
                  </span>
                  <span className="pl-6 text-caption text-text-secondary">
                    {method.description} · Estimated {method.eta}
                  </span>
                </label>
              );
            })}
          </div>
          <p className="mt-3 flex items-start gap-2 text-caption text-text-secondary">
            <Icon size="sm" className="mt-0.5 shrink-0 text-steel">
              info
            </Icon>
            {shippingConfigured === false
              ? "Delivery rates are set by the marketplace. Live carrier rates and tracking are not connected yet."
              : "Delivery rates are set by the marketplace."}
          </p>
        </fieldset>
      </div>
    </section>
  );
}
