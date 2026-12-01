import { Icon } from "@/components/ui/components/Icon";

export function TrackingPlaceholder() {
  return (
    <section
      aria-labelledby="tracking-heading"
      className="rounded-xl border border-line bg-paper-warm p-5"
    >
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-steel">
          <Icon size="lg">local_shipping</Icon>
        </span>
        <div className="min-w-0">
          <h2 id="tracking-heading" className="text-headline-sm text-ink">
            Carrier tracking not set up yet
          </h2>
          <p className="mt-1.5 text-body-sm text-text-secondary">
            This order is placed and stays Pending. Live carrier tracking and delivery milestones
            will appear here once shipping is connected.
          </p>
          <span className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-2 py-1 text-caption text-steel">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-steel" />
            Tracking not connected
          </span>
        </div>
      </div>
    </section>
  );
}
