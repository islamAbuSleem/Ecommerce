"use client";

import Link from "next/link";
import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ProductCard } from "@/components/products/components/ProductCard";
import { isVerifiedSeller } from "@/components/products/sellers";
import { Input } from "@/components/ui/components/Input";
import { Button } from "@/components/ui/components/Button";
import { SkeletonGrid } from "./components/SkeletonGrid";
import { FilterSidebar } from "./components/FilterSidebar";
import { Pagination } from "./components/Pagination";
import { ApiError } from "@/services/api";
import {
  productsService,
  type ListParams,
  type Product,
  type ProductSort,
} from "@/services/products.service";
import { Icon } from "@/components/ui/components/Icon";

const FILTER_PILLS: { id: string; label: string; params: Partial<ListParams> }[] = [
  { id: "all", label: "All Items", params: {} },
  { id: "under100", label: "Under $100", params: { maxPrice: 100 } },
  { id: "verified", label: "Verified Sellers", params: { verifiedSeller: true } },
  { id: "shipping", label: "Free Shipping", params: { freeShipping: true } },
  { id: "rating", label: "4.5+ Stars", params: { minRating: 4.5 } },
];

// Design-system rule: TEXT labels, no emojis (mock shows emoji here).
// Labels must match the BE seed taxonomy verbatim (exact-match filtering).
const CATEGORY_TAGS: { id: string; label: string }[] = [
  { id: "Ceramics", label: "Ceramics" },
  { id: "Leather Goods", label: "Leather Goods" },
  { id: "Desk Tech", label: "Desk Tech" },
  { id: "Studio Wood", label: "Studio Wood" },
  { id: "Fine Jewelry", label: "Fine Jewelry" },
  { id: "Woven Textile", label: "Woven Textile" },
];

const SORT_OPTIONS: { id: ProductSort; label: string }[] = [
  { id: "newest", label: "Newest" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
  { id: "rating", label: "Top Rated" },
];

const PAGE_SIZE = 12;
const SEARCH_DEBOUNCE_MS = 300;

type Density = "comfortable" | "compact";

const DENSITY_OPTIONS: { id: Density; label: string; icon: string }[] = [
  { id: "comfortable", label: "Comfortable view", icon: "grid_view" },
  { id: "compact", label: "Compact view", icon: "density_small" },
];

const VALID_SORTS: ProductSort[] = ["newest", "price-asc", "price-desc", "rating"];

function getInitialSort(raw: string | null): ProductSort {
  return VALID_SORTS.includes(raw as ProductSort) ? (raw as ProductSort) : "newest";
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<SkeletonGrid />}>
      <ProductsPageContent />
    </Suspense>
  );
}

function ProductsPageContent() {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") ?? "";
  const initialCategory = searchParams.get("category");
  const initialSort = getInitialSort(searchParams.get("sort"));

  const [query, setQuery] = useState(initialQ);
  const [debouncedQ, setDebouncedQ] = useState(initialQ.trim());
  const [activePill, setActivePill] = useState("all");
  const [activeCategory, setActiveCategory] = useState<string | null>(initialCategory);
  const [sort, setSort] = useState<ProductSort>(initialSort);
  const [page, setPage] = useState(1);
  const [density, setDensity] = useState<Density>("comfortable");
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [items, setItems] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [slow, setSlow] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);
  const isFirstQueryRender = useRef(true);

  useEffect(() => {
    if (isFirstQueryRender.current) {
      isFirstQueryRender.current = false;
      return;
    }
    const t = setTimeout(() => {
      setDebouncedQ(query.trim());
      setPage(1);
      setLoading(true);
      setError(null);
    }, SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(t);
  }, [query]);

  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(() => {
      if (!cancelled) setSlow(true);
    }, 5000);

    const pill = FILTER_PILLS.find((p) => p.id === activePill);
    const params: ListParams = { sort, page, limit: PAGE_SIZE, ...pill?.params };
    if (debouncedQ) params.q = debouncedQ;
    if (activeCategory) params.category = activeCategory;
    if (maxPrice != null) params.maxPrice = maxPrice;

    productsService
      .list(params)
      .then((res) => {
        if (cancelled) return;
        setItems(res.items);
        setTotal(res.total);
        setLoading(false);
        setSlow(false);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        console.error("[products]", err);
        const status = err instanceof ApiError ? err.status : undefined;
        if (status === 400) {
          setError("Those filters didn't work. Try clearing them and try again.");
        } else {
          setError("Something went wrong. Try again.");
        }
        setLoading(false);
        setSlow(false);
      });

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [debouncedQ, activePill, activeCategory, sort, page, retryKey, maxPrice]);

  useEffect(() => {
    if (!loading) return;
    const timer = setTimeout(() => setSlow(true), 5000);
    return () => {
      clearTimeout(timer);
      setSlow(false);
    };
  }, [loading]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const hasActiveFilters =
    activePill !== "all" || activeCategory !== null || debouncedQ !== "" || maxPrice != null;
  const showSkeleton = loading && items.length === 0;

  const resetAll = () => {
    setQuery("");
    setDebouncedQ("");
    setActivePill("all");
    setActiveCategory(null);
    setSort("newest");
    setPage(1);
    setMaxPrice(null);
    setLoading(true);
    setError(null);
  };

  const selectPill = (id: string) => {
    setActivePill(id);
    if (id === "under100") setMaxPrice(null);
    setPage(1);
    setLoading(true);
    setError(null);
  };

  const toggleCategory = (id: string) => {
    setActiveCategory((prev) => (prev === id ? null : id));
    setPage(1);
    setLoading(true);
    setError(null);
  };

  const changeMaxPrice = (next: number | null) => {
    setMaxPrice(next);
    setActivePill((prev) => (prev === "under100" ? "all" : prev));
    setPage(1);
    setLoading(true);
    setError(null);
  };

  const changeSort = (next: ProductSort) => {
    setSort(next);
    setPage(1);
    setLoading(true);
    setError(null);
  };

  const changePage = (next: number) => {
    setPage(next);
    setLoading(true);
    setError(null);
  };

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 pb-20 sm:px-6 lg:px-8">
      <nav
        aria-label="Breadcrumb"
        className="flex min-h-11 items-center gap-1.5 py-2 text-caption text-steel"
      >
        <Link href="/" className="inline-flex min-h-11 items-center transition-colors hover:text-accent">
          Home
        </Link>
        <Icon size="xs">chevron_right</Icon>
        <span aria-current="page" className="text-ink">
          Products
        </span>
      </nav>

      <header className="border-b border-line pb-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h1 className="text-headline-lg-mobile text-ink sm:text-headline-lg">
              Product directory
            </h1>
            <p className="mt-2 text-body-md text-text-secondary">
              Browse products from independent sellers. Each listing shows its price, stock,
              seller status and shipping.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Grid density"
              className="hidden items-center gap-1 rounded-lg border border-line bg-surface p-1 lg:flex"
            >
              {DENSITY_OPTIONS.map(({ id, label, icon }) => {
                const pressed = density === id;
                return (
                  <button
                    key={id}
                    type="button"
                    title={label}
                    aria-label={label}
                    aria-pressed={pressed}
                    onClick={() => setDensity(id)}
                    className={`flex h-8 w-8 items-center justify-center rounded-md transition-colors ${
                      pressed
                        ? "bg-accent text-paper-bright"
                        : "text-steel hover:bg-accent-light hover:text-accent"
                    }`}
                  >
                    <Icon size="md">{icon}</Icon>
                  </button>
                );
              })}
            </div>

            <label className="flex min-h-11 items-center gap-2 rounded-lg border border-line bg-surface px-3">
              <span className="text-label-sm text-steel">Sort</span>
              <select
                aria-label="Sort products"
                value={sort}
                onChange={(e) => changeSort(e.target.value as ProductSort)}
                className="h-11 cursor-pointer bg-transparent pr-1 text-body-sm font-medium text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {SORT_OPTIONS.map(({ id, label }) => (
                  <option key={id} value={id}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="relative mt-5 w-full lg:max-w-xl">
          <Input
            icon="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products or sellers…"
            aria-label="Search products or sellers"
            className="pr-11"
          />
          {query && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setQuery("")}
              className="absolute right-0 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-md text-steel transition-colors hover:bg-paper-warm hover:text-ink"
            >
              <Icon size="md">close</Icon>
            </button>
          )}
        </div>
      </header>

      <div className="lg:hidden">
        <div
          role="group"
          aria-label="Departments"
          className="-mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-2 pt-4 sm:mx-0 sm:px-0"
        >
          <span className="shrink-0 pr-1 text-label-sm uppercase tracking-[0.12em] text-steel">
            Departments
          </span>
          {CATEGORY_TAGS.map(({ id, label }) => {
            const active = activeCategory === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => toggleCategory(id)}
                aria-pressed={active}
                className={`inline-flex min-h-11 shrink-0 items-center rounded-md border px-2.5 text-body-sm transition-colors ${
                  active
                    ? "border-accent bg-accent-light font-semibold text-accent"
                    : "border-line bg-surface text-text-secondary hover:border-accent hover:text-accent"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        <FilterSidebar
          activeCategory={activeCategory}
          activePill={activePill}
          pills={FILTER_PILLS}
          tags={CATEGORY_TAGS}
          maxPrice={maxPrice}
          onMaxPrice={changeMaxPrice}
          onToggleCategory={toggleCategory}
          onSelectPill={selectPill}
        />

        <section className="lg:col-span-9" aria-live="polite" aria-busy={loading}>
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line-soft pb-3">
            <p className="text-body-sm text-text-secondary">
              <span className="mr-1 text-headline-sm font-semibold text-ink">
                {loading ? "—" : total}
              </span>
              {total === 1 ? "product" : "products"}
              {loading && items.length > 0 && (
                <span className="ml-2 text-caption text-steel">Updating…</span>
              )}
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex min-h-11 items-center text-body-sm font-medium text-accent underline-offset-4 hover:underline"
              >
                Clear all filters
              </button>
            )}
          </div>

          {hasActiveFilters && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-caption text-steel">Applied</span>
              {activePill !== "all" && (
                <span className="inline-flex min-h-11 items-center gap-1 rounded-full border border-line bg-surface pl-3 pr-0.5 text-caption font-medium text-ink">
                  {FILTER_PILLS.find((p) => p.id === activePill)?.label}
                  <button
                    type="button"
                    aria-label="Clear filter"
                    onClick={() => selectPill("all")}
                    className="flex h-11 w-11 items-center justify-center rounded-full text-steel transition-colors hover:bg-accent-light hover:text-accent"
                  >
                    <Icon size="xs">close</Icon>
                  </button>
                </span>
              )}
              {activeCategory && (
                <span className="inline-flex min-h-11 items-center gap-1 rounded-full border border-line bg-surface pl-3 pr-0.5 text-caption font-medium text-ink">
                  {activeCategory}
                  <button
                    type="button"
                    aria-label="Clear category"
                    onClick={() => toggleCategory(activeCategory)}
                    className="flex h-11 w-11 items-center justify-center rounded-full text-steel transition-colors hover:bg-accent-light hover:text-accent"
                  >
                    <Icon size="xs">close</Icon>
                  </button>
                </span>
              )}
              {debouncedQ && (
                <span className="inline-flex min-h-11 items-center gap-1 rounded-full border border-line bg-surface pl-3 pr-0.5 text-caption font-medium text-ink">
                  “{debouncedQ}”
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => {
                      setQuery("");
                      setDebouncedQ("");
                      setPage(1);
                      setLoading(true);
                      setError(null);
                    }}
                    className="flex h-11 w-11 items-center justify-center rounded-full text-steel transition-colors hover:bg-accent-light hover:text-accent"
                  >
                    <Icon size="xs">close</Icon>
                  </button>
                </span>
              )}
              {maxPrice != null && (
                <span className="inline-flex min-h-11 items-center gap-1 rounded-full border border-line bg-surface pl-3 pr-0.5 text-caption font-medium text-ink">
                  Up to ${maxPrice}
                  <button
                    type="button"
                    aria-label="Clear max price"
                    onClick={() => changeMaxPrice(null)}
                    className="flex h-11 w-11 items-center justify-center rounded-full text-steel transition-colors hover:bg-accent-light hover:text-accent"
                  >
                    <Icon size="xs">close</Icon>
                  </button>
                </span>
              )}
            </div>
          )}

          <div className="pt-5">
            {showSkeleton ? (
              <div className="flex flex-col items-center gap-3">
                <SkeletonGrid />
                {slow && (
                  <p className="text-caption text-steel">
                    The server may be waking up. This can take up to a minute.
                  </p>
                )}
              </div>
            ) : error ? (
              <div className="flex flex-col items-center gap-3 rounded-xl border border-line bg-surface px-6 py-14 text-center">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-light text-accent">
                  <Icon size="lg">error</Icon>
                </span>
                <p className="text-headline-sm text-ink">We couldn&apos;t load the directory</p>
                <p className="max-w-sm text-body-sm text-text-secondary">{error}</p>
                <Button
                  type="button"
                  variant="primary"
                  className="mt-1"
                  onClick={() => {
                    setLoading(true);
                    setError(null);
                    setRetryKey((k) => k + 1);
                  }}
                >
                  Try again
                </Button>
              </div>
            ) : items.length === 0 ? (
              <div className="flex flex-col items-center gap-3 rounded-xl border border-line bg-surface px-6 py-14 text-center">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-light text-accent">
                  <Icon size="lg">search_off</Icon>
                </span>
                <p className="text-headline-sm text-ink">No products match these filters</p>
                <p className="max-w-sm text-body-sm text-text-secondary">
                  Try a different search term, or clear a department or filter.
                </p>
                <Button type="button" variant="secondary" className="mt-1" onClick={resetAll}>
                  Reset filters
                </Button>
              </div>
            ) : (
              <>
                <div
                  className={
                    density === "compact"
                      ? "grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4"
                      : "grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 xl:grid-cols-3"
                  }
                >
                  {items.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={{
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        image: product.images[0] ?? null,
                        sellerName: product.seller?.fullName ?? null,
                        sellerVerified: isVerifiedSeller(product.seller?.sellerStatus),
                        status: product.status,
                        stock: product.stock,
                        ratingAvg: product.ratingAvg,
                        ratingCount: product.ratingCount,
                        freeShipping: product.freeShipping,
                      }}
                    />
                  ))}
                </div>

                <Pagination
                  page={page}
                  totalPages={totalPages}
                  total={total}
                  count={items.length}
                  onChange={changePage}
                />
              </>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
