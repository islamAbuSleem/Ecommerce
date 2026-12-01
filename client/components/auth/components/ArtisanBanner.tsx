import { Icon } from "@/components/ui/components/Icon";

export function ArtisanBanner() {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-line bg-paper-warm p-4">
      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-surface text-accent">
        <Icon size="md">storefront</Icon>
      </span>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-ink">Selling on Marketplace</p>
        <p className="mt-1 text-caption text-text-secondary">
          New seller accounts start as pending until an administrator reviews them.
          Products can be listed after approval.
        </p>
      </div>
    </div>
  );
}
