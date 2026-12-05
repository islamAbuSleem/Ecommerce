import { Icon } from "@/components/ui/components/Icon";

const STEPS: { id: string; label: string }[] = [
  { id: "cart", label: "Cart" },
  { id: "details", label: "Delivery & payment" },
  { id: "confirmation", label: "Confirmation" },
];

type Props = {
  current: number;
  paymentsEnabled?: boolean;
};

export function CheckoutSteps({ current, paymentsEnabled = true }: Props) {
  return (
    <nav aria-label="Checkout steps" className="border-y border-line">
      <ol className="grid grid-cols-3">
        {STEPS.map((step, index) => {
          const label =
            step.id === "details" && !paymentsEnabled ? "Delivery" : step.label;
          const completed = index < current;
          const active = index === current;
          const markerTone = active
            ? "border-accent bg-accent text-paper-bright"
            : completed
              ? "border-accent bg-accent-light text-accent"
              : "border-line bg-surface text-steel";
          const labelTone = active
            ? "text-ink"
            : completed
              ? "text-accent"
              : "text-steel";

          return (
            <li
              key={step.id}
              aria-current={active ? "step" : undefined}
              className="flex min-w-0 items-center gap-2 py-4 pr-2 sm:gap-3 sm:pr-4"
            >
              <span
                aria-hidden="true"
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-caption font-semibold tabular-nums ${markerTone}`}
              >
                {completed ? <Icon size="sm">check</Icon> : `0${index + 1}`}
              </span>
              <span
                className={`min-w-0 text-caption font-semibold uppercase leading-tight tracking-[0.08em] sm:text-label-sm ${labelTone}`}
              >
                {label}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
