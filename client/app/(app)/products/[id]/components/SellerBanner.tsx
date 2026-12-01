import type { Product } from "@/services/products.service";
import { isVerifiedSeller } from "@/components/products/sellers";
import { Icon } from "@/components/ui/components/Icon";

function sellerInitials(name: string | null | undefined): string {
  if (!name) return "?";
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function SellerBanner({ product }: { product: Product }) {
  const name = product.seller?.fullName ?? "Independent seller";
  const verified = product.seller != null && isVerifiedSeller(product.seller.sellerStatus);

  return (
    <section aria-labelledby="seller-heading" className="rounded-xl border border-line bg-surface p-5">
      <h2 id="seller-heading" className="font-display text-headline-sm text-ink">
        Seller
      </h2>

      <div className="mt-3 flex items-center gap-3">
        <span
          aria-hidden="true"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line bg-accent-light font-display text-headline-sm text-accent"
        >
          {sellerInitials(product.seller?.fullName)}
        </span>
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 font-display text-headline-sm text-ink">
            <span className="truncate">{name}</span>
            {verified && (
              <Icon size="sm" filled className="shrink-0 text-accent">
                verified
              </Icon>
            )}
          </p>
          <p className="text-body-sm text-text-secondary">
            {verified ? "Approved seller" : "Independent seller"}
          </p>
        </div>
      </div>

      <p className="mt-4 border-t border-line pt-4 text-caption text-text-muted">
        {verified
          ? "This seller's application was reviewed and approved by the marketplace."
          : "Marketplace reviews every seller application before approval."}
      </p>
    </section>
  );
}
