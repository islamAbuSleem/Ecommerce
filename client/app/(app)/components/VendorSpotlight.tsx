import Link from "next/link";
import { Icon } from "@/components/ui/components/Icon";

export type SpotlightSeller = {
  name: string;
  verified: boolean;
  productCount: number;
  avgRating: number | null;
  initials: string;
};

export function VendorSpotlight({ seller }: { seller: SpotlightSeller | null }) {
  if (!seller) return null;

  return (
    <section id="spotlight" aria-labelledby="spotlight-heading" className="border-t border-line py-10 lg:py-14">
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <h2 id="spotlight-heading" className="text-headline-lg text-ink">
            Featured seller
          </h2>
          <p className="mt-2 max-w-sm text-body-sm text-text-secondary">
            The seller with the most listings in the current top-rated selection.
          </p>
          <Link
            href={`/products?q=${encodeURIComponent(seller.name)}`}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-accent min-h-11 px-4 text-sm font-semibold text-paper-bright transition-colors hover:bg-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span>Browse their products</span>
            <Icon size="md">arrow_forward</Icon>
          </Link>
        </div>

        <div className="lg:col-span-8">
          <div className="flex items-start gap-4 border-b border-line pb-5">
            <span
              aria-hidden="true"
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-line bg-accent-light font-display text-headline-sm text-accent"
            >
              {seller.initials}
            </span>
            <div className="min-w-0">
              <p className="font-display text-headline-md text-ink">{seller.name}</p>
              <p className="mt-1 flex items-center gap-1.5 text-body-sm text-text-secondary">
                {seller.verified && (
                  <Icon size="sm" filled className="text-accent">
                    verified
                  </Icon>
                )}
                <span>{seller.verified ? "Approved seller" : "Independent seller"}</span>
              </p>
            </div>
          </div>

          <dl className="grid grid-cols-1 divide-y divide-line border-b border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="py-4 sm:pr-4">
              <dt className="text-body-sm text-text-secondary">Listings</dt>
              <dd className="mt-1 font-display text-headline-md text-ink">{seller.productCount}</dd>
            </div>
            <div className="py-4 sm:px-4">
              <dt className="text-body-sm text-text-secondary">Average rating</dt>
              <dd className="mt-1 font-display text-headline-md text-ink">
                {seller.avgRating != null ? seller.avgRating.toFixed(1) : "—"}
              </dd>
            </div>
            <div className="py-4 sm:pl-4">
              <dt className="text-body-sm text-text-secondary">Seller status</dt>
              <dd className="mt-1 font-display text-headline-md text-ink">
                {seller.verified ? "Approved" : "—"}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
