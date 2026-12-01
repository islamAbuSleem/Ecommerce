"use client";

import Image from "next/image";
import Link from "next/link";
import { useAuth } from "@/components/auth/AuthContext";
import { Icon } from "@/components/ui/components/Icon";
import { QuickSearchBar } from "./QuickSearchBar";

export type HeroFeatured = {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string | null;
  sellerName: string | null;
  sellerVerified: boolean;
  stock: number;
  freeShipping: boolean;
};

const FACTS: { value: string; label: string }[] = [
  { value: "6", label: "Departments across the catalog" },
  { value: "Approved", label: "Sellers reviewed before listing" },
  { value: "Live", label: "Stock counts on every item" },
];

function stockLabel(stock: number): string {
  if (stock <= 0) return "Out of stock";
  if (stock <= 5) return `Only ${stock} left`;
  return "In stock";
}

export function Hero({
  featured = null,
  loading = false,
}: {
  featured?: HeroFeatured | null;
  loading?: boolean;
}) {
  const { user } = useAuth();
  const ctaHref = user ? "/products" : "/register";

  return (
    <section
      aria-labelledby="home-heading"
      className="rounded-xl border border-line bg-paper-bright p-5 sm:p-8 lg:p-10"
    >
      <QuickSearchBar />

      <div className="mt-8 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-7">
          <h1
            id="home-heading"
            className="text-display-lg-mobile text-ink lg:text-display-lg"
          >
            Shop the whole store,
            <br className="hidden sm:inline" />{" "}
            <span className="text-accent italic">floor by floor.</span>
          </h1>
          <p className="mt-4 max-w-xl text-body-md text-text-secondary">
            Marketplace is a multi-vendor directory where approved independent sellers list
            real products with live stock and clear prices. Browse six departments, compare
            across sellers, and check out in one order.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href={ctaHref}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-paper-bright transition-colors hover:bg-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>{user ? "Browse the catalog" : "Create an account"}</span>
              <Icon size="md">arrow_forward</Icon>
            </Link>
            <Link
              href="/#spotlight"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>Featured seller</span>
              <Icon size="md" className="text-steel">
                storefront
              </Icon>
            </Link>
          </div>

          <ul className="mt-8 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:flex-wrap sm:gap-x-10">
            {FACTS.map(({ value, label }) => (
              <li key={label} className="min-w-0 sm:max-w-[11rem]">
                <span className="block font-display text-headline-md text-ink">{value}</span>
                <span className="mt-1 block text-body-sm text-text-secondary">{label}</span>
              </li>
            ))}
          </ul>
        </div>

        {featured ? (
          <div className="lg:col-span-5">
            <article className="group">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-paper-warm">
                {featured.image ? (
                  <Image
                    src={featured.image}
                    alt={featured.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    preload
                  />
                ) : (
                  <span className="flex h-full w-full items-center justify-center text-body-sm text-steel">
                    No image
                  </span>
                )}
                {featured.sellerVerified && (
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-md bg-paper-bright px-2 py-1 text-caption font-semibold text-accent">
                    <Icon size="xs" filled>
                      verified
                    </Icon>
                    Approved seller
                  </span>
                )}
              </div>
              <div className="mt-4 flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-headline-sm text-ink">
                    <Link
                      href={`/products/${featured.id}`}
                      className="transition-colors hover:text-accent"
                    >
                      {featured.name}
                    </Link>
                  </p>
                  <p className="mt-1 text-body-sm text-text-secondary">
                    {featured.category}
                    {featured.sellerName ? ` · ${featured.sellerName}` : ""}
                  </p>
                  <p className="mt-1 text-caption text-text-muted">
                    {stockLabel(featured.stock)}
                    {featured.freeShipping ? " · Free shipping" : ""}
                  </p>
                </div>
                <p className="shrink-0 text-right font-display text-headline-sm text-ink">
                  ${featured.price.toFixed(2)}
                </p>
              </div>
            </article>
          </div>
        ) : (
          <div className="lg:col-span-5" aria-hidden={loading ? undefined : true}>
            <div className="aspect-[4/3] rounded-lg border border-line bg-paper-warm" />
            <div className="mt-4 h-5 w-2/3 rounded bg-paper-warm" />
            <div className="mt-2 h-4 w-1/2 rounded bg-paper-warm" />
            {!loading && <span className="sr-only">Featured product unavailable</span>}
          </div>
        )}
      </div>
    </section>
  );
}
