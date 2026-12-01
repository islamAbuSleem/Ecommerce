import { Icon } from "@/components/ui/components/Icon";
import { PAYOUTS_UNAVAILABLE } from "./dashboardConfig";

export function PayoutsNotConfigured() {
  return (
    <section className="rounded-xl border border-line bg-paper-warm/60 p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-headline-sm text-ink">Payouts</h2>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-0.5 text-caption text-steel">
          <span className="h-1.5 w-1.5 rounded-full bg-steel" aria-hidden="true" />
          Not configured
        </span>
      </div>
      <ul className="mt-4 flex flex-col gap-3">
        {PAYOUTS_UNAVAILABLE.map((item) => (
          <li key={item.title} className="flex items-start gap-2.5">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-steel">
              <Icon size="sm">{item.icon}</Icon>
            </span>
            <div className="min-w-0">
              <p className="text-label-md text-ink">{item.title}</p>
              <p className="mt-0.5 text-body-sm text-text-secondary">{item.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
