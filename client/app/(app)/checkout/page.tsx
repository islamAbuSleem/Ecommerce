"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/components/cart/CartContext";
import { useAuth } from "@/components/auth/AuthContext";
import { ordersService } from "@/services/orders.service";
import { paymentsService } from "@/services/payments.service";
import { shippingService } from "@/services/shipping.service";
import { Icon } from "@/components/ui/components/Icon";
import { Button } from "@/components/ui/components/Button";
import { DELIVERY_METHODS, formatPrice } from "./components/delivery-methods";
import { CheckoutSteps } from "./components/CheckoutSteps";
import { CheckoutGuard } from "./guard";
import { CartReview } from "./components/CartReview";
import {
  ShippingForm,
  type ShippingErrors,
  type ShippingField,
  type ShippingValues,
} from "./components/ShippingForm";
import {
  PaymentForm,
  validateCard,
  type CardErrors,
  type CardField,
  type CardValues,
} from "./components/PaymentForm";
import { OrderSummary } from "./components/OrderSummary";
import { ConfirmationView } from "./components/ConfirmationView";

const INITIAL_SHIPPING: ShippingValues = {
  fullName: "",
  address: "",
  city: "",
  zip: "",
  country: "",
  deliveryMethod: "standard",
};

const INITIAL_CARD: CardValues = {
  number: "",
  expiry: "",
  cvc: "",
};

const BACK_LINK_CLASSES =
  "inline-flex h-11 items-center gap-1.5 rounded-lg px-2 text-body-sm font-medium text-text-secondary transition-colors hover:bg-surface-secondary hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const PRIMARY_LINK_CLASSES =
  "inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-accent px-5 text-sm font-semibold text-paper-bright transition-colors hover:bg-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

function orderReference(id: string): string {
  return `#${id.slice(0, 8).toUpperCase()}`;
}

function validateShipping(values: ShippingValues): ShippingErrors {
  const errors: ShippingErrors = {};
  if (values.fullName.trim().length === 0) errors.fullName = "Full name is required.";
  if (values.address.trim().length === 0) errors.address = "Street address is required.";
  if (values.city.trim().length === 0) errors.city = "City is required.";
  if (values.zip.trim().length < 3) errors.zip = "Enter a valid postal code.";
  if (values.country.trim().length === 0) errors.country = "Select a country.";
  return errors;
}

export default function CheckoutPage() {
  return (
    <CheckoutGuard>
      <CheckoutPageInner />
    </CheckoutGuard>
  );
}

function CheckoutPageInner() {
  const { items, count, total: subtotal, loading: cartLoading, updateQty, remove, clear } = useCart();
  const { user, loading: authLoading } = useAuth();
  const [step, setStep] = useState(0);
  const [shipping, setShipping] = useState<ShippingValues>(INITIAL_SHIPPING);
  const [shippingErrors, setShippingErrors] = useState<ShippingErrors>({});
  const [card, setCard] = useState<CardValues>(INITIAL_CARD);
  const [cardErrors, setCardErrors] = useState<CardErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [paymentsConfigured, setPaymentsConfigured] = useState<boolean | null>(null);
  const [shippingConfigured, setShippingConfigured] = useState<boolean | null>(null);

  useEffect(() => {
    let cancelled = false;
    void paymentsService
      .config()
      .then((config) => {
        if (!cancelled) setPaymentsConfigured(config.configured);
      })
      .catch((err: unknown) => {
        console.error("[checkout payments config]", err);
      });
    void shippingService
      .config()
      .then((config) => {
        if (!cancelled) setShippingConfigured(config.configured);
      })
      .catch((err: unknown) => {
        console.error("[checkout shipping config]", err);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const method = DELIVERY_METHODS.find((entry) => entry.id === shipping.deliveryMethod) ?? DELIVERY_METHODS[0];
  const shippingCost = method.price;
  const total = subtotal + shippingCost;

  const handleShippingChange = (field: ShippingField, value: string) => {
    setShipping((prev) => ({ ...prev, [field]: value }));
    setShippingErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleCardChange = (field: CardField, value: string) => {
    setCard((prev) => ({ ...prev, [field]: value }));
    setCardErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = () => {
    const nextShippingErrors = validateShipping(shipping);
    const nextCardErrors = validateCard(card);
    setShippingErrors(nextShippingErrors);
    setCardErrors(nextCardErrors);
    if (Object.keys(nextShippingErrors).length > 0 || Object.keys(nextCardErrors).length > 0) return;
    setSubmitting(true);
    setSubmitError(null);
    void (async () => {
      try {
        const order = await ordersService.create({
          fullName: shipping.fullName.trim(),
          address: shipping.address.trim(),
          city: shipping.city.trim(),
          zip: shipping.zip.trim(),
          country: shipping.country,
          deliveryMethod: shipping.deliveryMethod,
        });
        const cleared = await clear();
        if (!cleared) {
          setOrderId(order.id);
          setSubmitError(
            `Order ${orderReference(order.id)} placed, but we could not clear your cart. Your cart was preserved — try clearing it again.`,
          );
          return;
        }
        try {
          const session = await paymentsService.checkout(order.id);
          window.location.href = session.url;
          return;
        } catch {
        }
        setOrderId(order.id);
        setStep(2);
      } catch (err) {
        console.error("[checkout submit]", err);
        setSubmitError("We could not place your order. Try again.");
      } finally {
        setSubmitting(false);
      }
    })();
  };

  if (!authLoading && !user) {
    return (
      <div className="mx-auto w-full max-w-[1440px] px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl py-10">
          <div className="flex flex-col items-center gap-3 rounded-xl border border-line bg-surface px-6 py-12 text-center">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-light text-accent">
              <Icon size="lg">lock</Icon>
            </span>
            <h1 className="text-headline-sm text-ink">Sign in to complete your order</h1>
            <p className="max-w-sm text-body-sm text-text-secondary">
              Your cart is saved and will be waiting after you sign in.
            </p>
            <Link href="/login" className={`${PRIMARY_LINK_CLASSES} mt-1`}>
              <Icon size="sm">login</Icon>
              Sign in
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const submitLabel = submitting
    ? "Placing order…"
    : paymentsConfigured
      ? `Continue to payment · ${formatPrice(total)}`
      : `Place order · ${formatPrice(total)}`;

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 pb-20 sm:px-6 lg:px-8">
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 py-5 text-caption text-steel"
      >
        <Link href="/" className="transition-colors hover:text-accent">
          Home
        </Link>
        <Icon size="xs">chevron_right</Icon>
        <span aria-current="page" className="text-ink">
          Checkout
        </span>
      </nav>

      <header className="border-b border-line pb-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h1 className="text-headline-lg-mobile text-ink sm:text-headline-lg">Checkout</h1>
            <p className="mt-2 text-body-md text-text-secondary">
              Review your items, add delivery details and place the order. Prices are in USD.
            </p>
          </div>
          {user && (
            <p className="text-caption text-steel">
              Signed in as{" "}
              <span className="font-medium text-ink">{user.fullName ?? user.email}</span>
            </p>
          )}
        </div>
      </header>

      <div className="mt-6">
        <CheckoutSteps current={step} />
      </div>

      <div className="mt-6">
        {cartLoading || authLoading ? (
          <div
            role="status"
            aria-label="Loading checkout"
            className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8"
          >
            <div className="flex flex-col gap-6 lg:col-span-7">
              <div className="h-40 animate-pulse rounded-xl border border-line bg-surface" />
              <div className="h-72 animate-pulse rounded-xl border border-line bg-surface" />
            </div>
            <div className="lg:col-span-5">
              <div className="h-80 animate-pulse rounded-xl border border-line bg-surface" />
            </div>
          </div>
        ) : step === 2 && orderId ? (
          <ConfirmationView orderId={orderId} />
        ) : count === 0 ? (
          <div className="mx-auto max-w-xl">
            <div className="flex flex-col items-center gap-3 rounded-xl border border-line bg-surface px-6 py-12 text-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-light text-accent">
                <Icon size="lg">shopping_bag</Icon>
              </span>
              <h2 className="text-headline-sm text-ink">Your cart is empty</h2>
              <p className="max-w-sm text-body-sm text-text-secondary">
                Add a product from the directory before checking out.
              </p>
              <Link href="/products" className={`${PRIMARY_LINK_CLASSES} mt-1`}>
                <Icon size="sm">storefront</Icon>
                Browse products
              </Link>
            </div>
          </div>
        ) : step === 0 ? (
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="flex flex-col gap-4 lg:col-span-7">
              <CartReview
                items={items}
                onUpdateQty={(id, qty) => void updateQty(id, qty)}
                onRemove={(id) => void remove(id)}
              />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Link href="/products" className={BACK_LINK_CLASSES}>
                  <Icon size="md">arrow_back</Icon>
                  Continue shopping
                </Link>
                <Button type="button" onClick={() => setStep(1)} icon="arrow_forward">
                  Delivery & payment
                </Button>
              </div>
            </div>
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <OrderSummary
                items={items}
                subtotal={subtotal}
                shippingLabel={method.label}
                shippingCost={shippingCost}
                total={total}
              />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="flex flex-col gap-6 lg:col-span-7" aria-busy={submitting}>
              <CartReview
                items={items}
                onUpdateQty={(id, qty) => void updateQty(id, qty)}
                onRemove={(id) => void remove(id)}
              />
              <ShippingForm
                values={shipping}
                errors={shippingErrors}
                onChange={handleShippingChange}
                shippingConfigured={shippingConfigured}
              />
              <PaymentForm
                values={card}
                errors={cardErrors}
                onChange={handleCardChange}
                paymentsConfigured={paymentsConfigured}
              />
              {submitError && (
                <p
                  role="alert"
                  className="flex items-start gap-2 rounded-lg border border-error/40 bg-error-container p-4 text-body-sm text-on-error-container"
                >
                  <Icon size="md" className="mt-0.5 shrink-0">
                    error
                  </Icon>
                  {submitError}
                </p>
              )}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button type="button" onClick={() => setStep(0)} className={BACK_LINK_CLASSES}>
                  <Icon size="md">arrow_back</Icon>
                  Back to cart
                </button>
                <Button
                  type="button"
                  onClick={handleSubmit}
                  disabled={submitting}
                  icon={paymentsConfigured ? "lock" : "check"}
                >
                  {submitLabel}
                </Button>
              </div>
            </div>
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <OrderSummary
                items={items}
                subtotal={subtotal}
                shippingLabel={method.label}
                shippingCost={shippingCost}
                total={total}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
