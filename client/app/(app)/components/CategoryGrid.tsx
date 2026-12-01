import Link from "next/link";
import { Icon } from "@/components/ui/components/Icon";

// Static config mirroring the desktop mock taxonomy. Labels are the
// category query values sent to /products (exact-match on the BE).
const DEPARTMENTS: { label: string; note: string }[] = [
  { label: "Ceramics", note: "Tableware, vessels and small studio objects." },
  { label: "Leather Goods", note: "Bags, wallets and everyday carry." },
  { label: "Desk Tech", note: "Keyboards, stands and workspace tools." },
  { label: "Studio Wood", note: "Furniture, boards and turned pieces." },
  { label: "Fine Jewelry", note: "Rings, necklaces and small-batch pieces." },
  { label: "Woven Textile", note: "Throws, cloth and woven home goods." },
];

export function CategoryGrid() {
  return (
    <section aria-labelledby="departments-heading" className="py-10 lg:py-14">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
        <h2 id="departments-heading" className="text-headline-lg text-ink">
          Shop by department
        </h2>
        <Link
          href="/products"
          className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-accent transition-colors hover:text-accent-dark"
        >
          <span>All products</span>
          <Icon size="sm">arrow_forward</Icon>
        </Link>
      </div>
      <ul className="grid grid-cols-1 md:grid-cols-2">
        {DEPARTMENTS.map(({ label, note }, i) => (
          <li
            key={label}
            className="border-b border-line md:[&:nth-child(odd)]:border-r"
          >
            <Link
              href={`/products?category=${encodeURIComponent(label)}`}
              className="group flex items-baseline gap-4 py-5 md:px-4"
            >
              <span className="w-7 shrink-0 text-label-sm text-steel tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-headline-md text-ink transition-colors group-hover:text-accent">
                  {label}
                </span>
                <span className="mt-1 block text-body-sm text-text-secondary">{note}</span>
              </span>
              <Icon
                size="md"
                className="shrink-0 text-steel transition-transform group-hover:translate-x-1 group-hover:text-accent"
              >
                arrow_forward
              </Icon>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
