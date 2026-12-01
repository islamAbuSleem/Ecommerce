"use client";

import type { Product } from "@/services/products.service";
import { specRows } from "./product-specs";
import { Icon } from "@/components/ui/components/Icon";

export function SpecsAccordion({ product }: { product: Product }) {
  const rows = specRows(product);

  const sections: {
    id: string;
    title: string;
    icon: string;
    body: React.ReactNode;
  }[] = [
    {
      id: "story",
      title: "Description",
      icon: "description",
      body: product.description ? (
        <p className="pb-4 text-body-sm leading-relaxed text-text-secondary">
          {product.description}
        </p>
      ) : (
        <p className="pb-4 text-body-sm text-text-muted">
          No description has been added for this item yet.
        </p>
      ),
    },
    {
      id: "specs",
      title: "Specifications",
      icon: "list_alt",
      body: (
        <dl className="pb-2">
          {rows.map(({ label, value }) => (
            <div
              key={label}
              className="flex items-center justify-between gap-4 border-t border-line-soft py-2.5"
            >
              <dt className="text-body-sm text-text-secondary">{label}</dt>
              <dd className="text-body-sm font-semibold text-ink text-right">{value}</dd>
            </div>
          ))}
        </dl>
      ),
    },
  ];

  return (
    <section aria-label="Product details" className="mt-6 border-t border-line lg:hidden">
      {sections.map(({ id, title, icon, body }, i) => (
        <details key={id} open={i === 0} className="border-b border-line">
          <summary className="flex cursor-pointer list-none items-center gap-2 py-4 text-sm font-semibold text-ink [&::-webkit-details-marker]:hidden">
            <Icon size="md" className="text-steel">
              {icon}
            </Icon>
            <span className="flex-1">{title}</span>
            <Icon size="md" className="text-steel">
              expand_more
            </Icon>
          </summary>
          {body}
        </details>
      ))}
    </section>
  );
}
