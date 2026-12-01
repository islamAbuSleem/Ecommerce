"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ProductCard } from "@/components/products/components/ProductCard";
import { isVerifiedSeller } from "@/components/products/sellers";
import { Input } from "@/components/ui/components/Input";
import { Button } from "@/components/ui/components/Button";
import { SkeletonGrid } from "../../products/components/SkeletonGrid";
import { Pagination } from "../../products/components/Pagination";
import { Icon } from "@/components/ui/components/Icon";
import { ApiError } from "@/services/api";
import {
  productsService,
  type Product,
  type ProductSort,
} from "@/services/products.service";
import { SEARCH_CATEGORIES, SEARCH_SORT_OPTIONS } from "./searchConfig";

const PAGE_SIZE = 12;
const SEARCH_DEBOUNCE_MS = 300;

type Sort = ProductSort;

type FilterState = {
  q: string;
  category: string;
  minPrice: string;
  maxPrice: string;
  inStock: boolean;
  freeShipping: boolean;
  verifiedSeller: boolean;
  sort: Sort;
  page: number;
};

function readInitial(sp: URLSearchParams): FilterState {
  const sort = sp.get("sort");
  return {
    q: sp.get("q") ?? "",
    category: sp.get("category") ?? "",
    minPrice: sp.get("minPrice") ?? "",
    maxPrice: sp.get("maxPrice") ?? "",
    inStock: sp.get("inStock") === "true",
    freeShipping: sp.get("freeShipping") === "true",
    verifiedSeller: sp.get("verifiedSeller") === "true",
    sort: (SEARCH_SORT_OPTIONS.some((option) => option.id === sort) ? sort : "newest") as Sort,
    page: Math.max(1, Number(sp.get("page")) || 1),
  };
}

function buildQuery(f: Omit<FilterState, "q"> & { q: string }): string {
  const params = new URLSearchParams();
  if (f.q.trim()) params.set("q", f.q.trim());
  if (f.category) params.set("category", f.category);
  if (f.minPrice) params.set("minPrice", f.minPrice);
  if (f.maxPrice) params.set("maxPrice", f.maxPrice);
  if (f.inStock) params.set("inStock", "true");
  if (f.freeShipping) params.set("freeShipping", "true");
  if (f.verifiedSeller) params.set("verifiedSeller", "true");
  if (f.sort !== "newest") params.set("sort", f.sort);
  if (f.page > 1) params.set("page", String(f.page));
  return params.toString();
}

function toggleClasses(active: boolean): string {
  return `inline-flex min-h-11 items-center rounded-lg border px-2.5 text-body-sm font-medium transition-colors ${
    active
      ? "border-accent bg-accent text-paper-bright"
      : "border-line bg-surface text-text-secondary hover:border-accent hover:text-accent"
  }`;
}

export function SearchPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [q, setQ] = useState(() => readInitial(searchParams).q);
  const [debouncedQ, setDebouncedQ] = useState(() => readInitial(searchParams).q.trim());
  const [category, setCategory] = useState(() => readInitial(searchParams).category);
  const [minPrice, setMinPrice] = useState(() => readInitial(searchParams).minPrice);
  const [maxPrice, setMaxPrice] = useState(() => readInitial(searchParams).maxPrice);
  const [inStock, setInStock] = useState(() => readInitial(searchParams).inStock);
  const [freeShipping, setFreeShipping] = useState(() => readInitial(searchParams).freeShipping);
  const [verifiedSeller, setVerifiedSeller] = useState(() => readInitial(searchParams).verifiedSeller);
  const [sort, setSort] = useState<Sort>(() => readInitial(searchParams).sort);
  const [page, setPage] = useState(() => readInitial(searchParams).page);
  const [items, setItems] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [slow, setSlow] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const timer = setTimeout(() => {
      setDebouncedQ(q.trim());
      setPage(1);
      setLoading(true);
      setError(null);
    }, SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [q]);

  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(() => {
      if (!cancelled) setSlow(true);
    }, 5000);

    productsService
      .list({
        q: debouncedQ || undefined,
        category: category || undefined,
        minPrice: minPrice ? Number(minPrice) : undefined,
        maxPrice: maxPrice ? Number(maxPrice) : undefined,
        inStock: inStock || undefined,
        freeShipping: freeShipping || undefined,
        verifiedSeller: verifiedSeller || undefined,
        sort,
        page,
        limit: PAGE_SIZE,
      })
      .then((res) => {
        if (cancelled) return;
        setItems(res.items);
        setTotal(res.total);
        setLoading(false);
        setSlow(false);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        console.error("[search]", err);
        const status = err instanceof ApiError ? err.status : undefined;
        setError(
          status === 400
            ? "Those filters didn't work. Try clearing them and try again."
            : "Something went wrong. Try again.",
        );
        setLoading(false);
        setSlow(false);
      });

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [debouncedQ, category, minPrice, maxPrice, inStock, freeShipping, verifiedSeller, sort, page, retryKey]);

  useEffect(() => {
    const qs = buildQuery({ q: debouncedQ, category, minPrice, maxPrice, inStock, freeShipping, verifiedSeller, sort, page });
    const current = window.location.search.replace(/^\?/, "");
    if (qs !== current) {
      router.replace(`/search${qs ? `?${qs}` : ""}`);
    }
  }, [debouncedQ, category, minPrice, maxPrice, inStock, freeShipping, verifiedSeller, sort, page, router]);

  const toggleCategory = (target: string) => {
    setCategory((prev) => {
      const list = prev ? prev.split(",").map((entry) => entry.trim()).filter(Boolean) : [];
      const next = list.includes(target)
        ? list.filter((entry) => entry !== target)
        : [...list, target];
      return next.join(",");
    });
    setPage(1);
    setLoading(true);
    setError(null);
  };

  const resetAll = () => {
    setQ("");
    setDebouncedQ("");
    setCategory("");
    setMinPrice("");
    setMaxPrice("");
    setInStock(false);
    setFreeShipping(false);
    setVerifiedSeller(false);
    setSort("newest");
    setPage(1);
    setLoading(true);
    setError(null);
  };

  useEffect(() => {
    if (!loading) return;
    const timer = setTimeout(() => setSlow(true), 5000);
    return () => {
      clearTimeout(timer);
      setSlow(false);
    };
  }, [loading]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const hasFilters = Boolean(
    debouncedQ || category || minPrice || maxPrice || inStock || freeShipping || verifiedSeller,
  );
  const activeCategories = category.split(",").map((entry) => entry.trim()).filter(Boolean);

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 pb-20 sm:px-6 lg:px-8">
      <header className="border-b border-line pb-6 pt-6">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="max-w-2xl lg:col-span-6">
            <h1 className="text-headline-lg-mobile text-ink sm:text-headline-lg">
              Search the directory
            </h1>
            <p className="mt-2 text-body-md text-text-secondary">
              Search products, categories and sellers. Narrow the list by price, stock, seller
              status and shipping.
            </p>
          </div>

          <div className="relative w-full lg:col-span-6 lg:max-w-xl lg:justify-self-end">
            <Input
              icon="search"
              value={q}
              onChange={(event) => setQ(event.target.value)}
              placeholder="Search products, categories or sellers…"
              aria-label="Search products"
              className="pr-11"
            />
            {q && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQ("")}
                className="absolute right-0 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-md text-steel transition-colors hover:bg-paper-warm hover:text-ink"
              >
                <Icon size="md">close</Icon>
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        <aside className="lg:col-span-3">
          <div className="flex flex-col rounded-xl border border-line bg-surface p-5 lg:sticky lg:top-24">
            <div className="flex items-center justify-between gap-3 border-b border-line-soft pb-4">
              <h2 className="text-label-sm uppercase tracking-[0.12em] text-steel">Refine</h2>
              {hasFilters && (
                <button
                  type="button"
                  onClick={resetAll}
                  className="inline-flex min-h-11 items-center text-body-sm font-medium text-accent underline-offset-4 hover:underline"
                >
                  Reset
                </button>
              )}
            </div>

            <div className="flex flex-col gap-5 pt-4">
              <div role="group" aria-label="Departments">
                <h3 className="text-label-sm uppercase tracking-[0.12em] text-steel">
                  Departments
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {SEARCH_CATEGORIES.map((cat) => {
                    const active = activeCategories.includes(cat);
                    return (
                      <button
                        key={cat}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleCategory(cat)}
                        className={toggleClasses(active)}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div role="group" aria-label="Price" className="border-t border-line-soft pt-5">
                <h3 className="text-label-sm uppercase tracking-[0.12em] text-steel">Price</h3>
                <div className="mt-2.5 flex items-center gap-2">
                  <input
                    type="number"
                    min={0}
                    value={minPrice}
                    onChange={(event) => {
                      setMinPrice(event.target.value);
                      setPage(1);
                    }}
                    placeholder="Min"
                    aria-label="Minimum price"
                    className="h-11 w-full rounded-lg border border-line bg-surface px-2.5 text-body-sm text-ink placeholder:text-steel focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent focus:ring-2 focus:ring-accent/20"
                  />
                  <span className="text-steel">–</span>
                  <input
                    type="number"
                    min={0}
                    value={maxPrice}
                    onChange={(event) => {
                      setMaxPrice(event.target.value);
                      setPage(1);
                    }}
                    placeholder="Max"
                    aria-label="Maximum price"
                    className="h-11 w-full rounded-lg border border-line bg-surface px-2.5 text-body-sm text-ink placeholder:text-steel focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent focus:ring-2 focus:ring-accent/20"
                  />
                </div>
              </div>

              <div role="group" aria-label="Show only" className="border-t border-line-soft pt-5">
                <h3 className="text-label-sm uppercase tracking-[0.12em] text-steel">
                  Show only
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    aria-pressed={inStock}
                    onClick={() => {
                      setInStock(!inStock);
                      setPage(1);
                    }}
                    className={toggleClasses(inStock)}
                  >
                    In stock
                  </button>
                  <button
                    type="button"
                    aria-pressed={verifiedSeller}
                    onClick={() => {
                      setVerifiedSeller(!verifiedSeller);
                      setPage(1);
                    }}
                    className={toggleClasses(verifiedSeller)}
                  >
                    Verified sellers
                  </button>
                  <button
                    type="button"
                    aria-pressed={freeShipping}
                    onClick={() => {
                      setFreeShipping(!freeShipping);
                      setPage(1);
                    }}
                    className={toggleClasses(freeShipping)}
                  >
                    Free shipping
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-2 border-t border-line-soft pt-5">
                <label
                  htmlFor="search-sort"
                  className="text-label-sm uppercase tracking-[0.12em] text-steel"
                >
                  Sort by
                </label>
                <select
                  id="search-sort"
                  value={sort}
                  onChange={(event) => {
                    setSort(event.target.value as Sort);
                    setPage(1);
                  }}
                  className="h-11 rounded-lg border border-line bg-surface px-3 text-body-sm font-medium text-ink focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent focus:ring-2 focus:ring-accent/20"
                >
                  {SEARCH_SORT_OPTIONS.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </aside>

        <section className="lg:col-span-9" aria-live="polite" aria-busy={loading}>
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line-soft pb-3">
            <p className="text-body-sm text-text-secondary">
              <span className="mr-1 text-headline-sm font-semibold text-ink">
                {loading ? "—" : total}
              </span>
              {total === 1 ? "result" : "results"}
              {debouncedQ && (
                <span>
                  {" "}
                  for <span className="font-medium text-ink">“{debouncedQ}”</span>
                </span>
              )}
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex min-h-11 items-center text-body-sm font-medium text-accent underline-offset-4 hover:underline"
              >
                Clear all filters
              </button>
            )}
          </div>

          <div className="pt-5">
            {loading ? (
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
                <p className="text-headline-sm text-ink">We couldn&apos;t run that search</p>
                <p className="max-w-sm text-body-sm text-text-secondary">{error}</p>
                <Button
                  type="button"
                  variant="primary"
                  className="mt-1"
                  onClick={() => {
                    setError(null);
                    setRetryKey((key) => key + 1);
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
                <p className="text-headline-sm text-ink">No products found</p>
                <p className="max-w-sm text-body-sm text-text-secondary">
                  Try a different search term, or clear a department or filter.
                </p>
                {hasFilters && (
                  <Button type="button" variant="secondary" className="mt-1" onClick={resetAll}>
                    Clear filters
                  </Button>
                )}
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 xl:grid-cols-3">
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
                  onChange={(next) => {
                    setPage(next);
                    setLoading(true);
                    setError(null);
                  }}
                />
              </>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
