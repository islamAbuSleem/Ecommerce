"use client";

import { useRef, useState } from "react";
import type { Product } from "@/services/products.service";
import { specRows } from "./product-specs";

type TabId = "story" | "specs";

const TABS: { id: TabId; label: string }[] = [
  { id: "story", label: "Description" },
  { id: "specs", label: "Specifications" },
];

export function ProductTabs({ product }: { product: Product }) {
  const [active, setActive] = useState<TabId>("story");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const rows = specRows(product);

  const focusTab = (index: number) => {
    const id = TABS[index]?.id;
    if (!id) return;
    setActive(id);
    tabRefs.current[index]?.focus();
  };

  const handleTabKeyDown = (e: React.KeyboardEvent, index: number) => {
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (index + 1) % TABS.length;
    else if (e.key === "ArrowLeft") next = (index - 1 + TABS.length) % TABS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = TABS.length - 1;
    if (next != null) {
      e.preventDefault();
      focusTab(next);
    }
  };

  return (
    <section aria-label="Product details" className="hidden lg:block">
      <div
        role="tablist"
        aria-label="Product information"
        className="flex items-center gap-6 border-b border-line"
      >
        {TABS.map(({ id, label }, index) => {
          const selected = active === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              id={`product-tab-${id}`}
              aria-selected={selected}
              aria-controls={`product-panel-${id}`}
              tabIndex={selected ? 0 : -1}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              onKeyDown={(e) => handleTabKeyDown(e, index)}
              onClick={() => setActive(id)}
              className={`-mb-px border-b-2 px-1 py-3 text-sm font-semibold transition-colors ${
                selected
                  ? "border-accent text-accent"
                  : "border-transparent text-text-secondary hover:text-ink"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div className="pt-5">
        {active === "story" ? (
          <div
            role="tabpanel"
            id="product-panel-story"
            aria-labelledby="product-tab-story"
          >
            {product.description ? (
              <p className="max-w-[68ch] text-body-md leading-relaxed text-text-secondary">
                {product.description}
              </p>
            ) : (
              <p className="text-body-md text-text-muted">
                No description has been added for this item yet.
              </p>
            )}
          </div>
        ) : (
          <div
            role="tabpanel"
            id="product-panel-specs"
            aria-labelledby="product-tab-specs"
          >
            <dl className="max-w-2xl divide-y divide-line border-t border-line">
              {rows.map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-body-sm text-text-secondary">{label}</dt>
                  <dd className="text-body-sm font-semibold text-ink text-right">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </section>
  );
}
