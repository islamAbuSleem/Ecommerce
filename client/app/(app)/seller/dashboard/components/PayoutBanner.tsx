import { Icon } from "@/components/ui/components/Icon";

export function PayoutBanner() {
  return (
    <section className="rounded-xl border border-line bg-surface p-5">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-paper-warm text-steel">
          <Icon size="md">account_balance_wallet</Icon>
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-headline-sm text-ink">Payouts</h2>
            <span className="rounded-full bg-paper-warm px-2.5 py-0.5 text-caption font-semibold text-steel">
              Not configured
            </span>
          </div>
          <p className="mt-1 text-body-sm text-text-secondary">
            No payout account is connected to this seller account, so there is no available balance
            or transfer schedule. The net figure above is a marketplace total, not a payable
            amount.
          </p>
        </div>
      </div>
    </section>
  );
}
