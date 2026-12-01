import Link from "next/link";
import { Icon } from "@/components/ui/components/Icon";

export function TrustBar() {
  return (
    <section
      aria-labelledby="sell-heading"
      className="mt-10 rounded-xl border border-line bg-paper-warm p-6 lg:p-8"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 id="sell-heading" className="text-headline-md text-ink">
            Sell through the directory
          </h2>
          <p className="mt-2 text-body-sm text-text-secondary">
            Independent sellers apply for approval, then list products, manage stock and follow
            orders and earnings from a seller dashboard.
          </p>
        </div>
        <Link
          href="/register"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-ink min-h-11 px-5 text-sm font-semibold text-paper-bright transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span>Apply to sell</span>
          <Icon size="md">arrow_forward</Icon>
        </Link>
      </div>
    </section>
  );
}
