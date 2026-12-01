import { Icon } from "@/components/ui/components/Icon";
import type { SellerApplicationDetail } from "@/services/admin.service";
import {
  applicantName,
  categoryIcon,
  formatCount,
  formatCurrency,
} from "../../components/adminConfig";
import { ProductStatusPill } from "./ProductStatusPill";

type Props = {
  application: SellerApplicationDetail;
};

export function ApplicantProductsPanel({ application }: Props) {
  const products = application.products;
  const owner = applicantName(application);

  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line bg-paper-warm px-5 py-3">
        <div className="min-w-0">
          <h2 className="text-headline-sm text-ink">Catalog on file</h2>
          <p className="text-caption text-text-secondary">
            Everything {owner} has already listed on the marketplace.
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-0.5 text-caption text-steel">
          <Icon size="xs">inventory_2</Icon>
          {formatCount(products.length, "item", "items")}
        </span>
      </div>

      <div className="p-5">
        {products.length === 0 ? (
          <div className="flex flex-col items-center gap-2 rounded-lg border border-line-soft bg-paper-warm/50 px-4 py-8 text-center">
            <Icon size="lg" className="text-steel">
              inventory_2
            </Icon>
            <p className="text-body-sm text-text-secondary">
              No products on this account yet. An approved seller can list from their own dashboard.
            </p>
          </div>
        ) : (
          <ul className="flex flex-col divide-y divide-line-soft">
            {products.map((product) => (
              <li key={product.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-line bg-paper-warm text-steel"
                >
                  <Icon size="lg">{categoryIcon(product.category)}</Icon>
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-start sm:justify-between sm:gap-2">
                    <p className="min-w-0 text-label-md text-ink">{product.name}</p>
                    <span className="shrink-0 text-label-md text-ink tabular-nums">
                      {formatCurrency(product.price)}
                    </span>
                  </div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-caption text-text-secondary">
                    <span className="truncate">{product.category ?? "No category"}</span>
                    <span aria-hidden="true">·</span>
                    <span>{formatCount(product.stock, "unit", "units")} in stock</span>
                  </div>
                </div>
                <div className="shrink-0">
                  <ProductStatusPill status={product.status} />
                </div>
              </li>
            ))}
          </ul>
        )}

        <p className="mt-5 flex items-start gap-2 rounded-lg border border-line-soft bg-paper-warm/50 p-3 text-caption text-text-secondary">
          <Icon size="sm" className="mt-0.5 shrink-0 text-accent">
            percent
          </Icon>
          Prices above are the seller&apos;s own list prices. Platform commission is applied per
          order, so it is not shown against individual listings.
        </p>
      </div>
    </section>
  );
}
