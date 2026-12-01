"use client";

import { useEffect, useMemo, useState } from "react";
import { productsService, type Product } from "@/services/products.service";
import { isVerifiedSeller } from "@/components/products/sellers";
import { Hero, type HeroFeatured } from "./components/Hero";
import { TrustRibbon } from "./components/TrustRibbon";
import { CategoryGrid } from "./components/CategoryGrid";
import { TrendingSection } from "./components/TrendingSection";
import { VendorSpotlight, type SpotlightSeller } from "./components/VendorSpotlight";
import { TrustBar } from "./components/TrustBar";

function initialsFor(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "IM";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function deriveSpotlight(items: Product[]): SpotlightSeller | null {
  const groups = new Map<string, { name: string; verified: boolean; ratings: number[]; count: number }>();
  for (const item of items) {
    const key = item.seller?.id ?? `name:${item.seller?.fullName ?? "independent"}`;
    const name = item.seller?.fullName ?? "Independent seller";
    const entry = groups.get(key) ?? {
      name,
      verified: false,
      ratings: [],
      count: 0,
    };
    entry.name = name;
    entry.count += 1;
    if (isVerifiedSeller(item.seller?.sellerStatus)) entry.verified = true;
    if (typeof item.ratingAvg === "number") entry.ratings.push(item.ratingAvg);
    groups.set(key, entry);
  }
  let best: { name: string; verified: boolean; ratings: number[]; count: number } | null = null;
  let bestCount = 0;
  for (const entry of groups.values()) {
    const count = entry.count;
    if (count > bestCount) {
      best = entry;
      bestCount = count;
    }
  }
  if (!best) return null;
  const avg =
    best.ratings.length > 0
      ? best.ratings.reduce((a, b) => a + b, 0) / best.ratings.length
      : null;
  return {
    name: best.name,
    verified: best.verified,
    productCount: bestCount,
    avgRating: avg,
    initials: initialsFor(best.name),
  };
}

function toHeroFeatured(item: Product): HeroFeatured {
  return {
    id: item.id,
    name: item.name,
    category: item.category,
    price: item.price,
    image: item.images[0] ?? null,
    sellerName: item.seller?.fullName ?? null,
    sellerVerified: isVerifiedSeller(item.seller?.sellerStatus),
    stock: item.stock,
    freeShipping: item.freeShipping,
  };
}

export default function Home() {
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [slow, setSlow] = useState(false);
  const [retryKey, setRetryKey] = useState(0);
  const [activePill, setActivePill] = useState("all");

  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(() => {
      if (!cancelled) setSlow(true);
    }, 5000);

    productsService
      .list({ sort: "rating", limit: 8 })
      .then((res) => {
        if (cancelled) return;
        setItems(res.items);
        setLoading(false);
        setSlow(false);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        console.error("[home trending]", err);
        setError("Something went wrong. Try again.");
        setLoading(false);
        setSlow(false);
      })
      .finally(() => {
        clearTimeout(timer);
      });

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [retryKey]);

  useEffect(() => {
    if (!loading) return;
    const timer = setTimeout(() => setSlow(true), 5000);
    return () => {
      clearTimeout(timer);
      setSlow(false);
    };
  }, [loading]);

  const filtered = useMemo(() => {
    switch (activePill) {
      case "verified":
        return items.filter((p) => isVerifiedSeller(p.seller?.sellerStatus));
      case "top-rated":
        return items.filter((p) => (p.ratingAvg ?? 0) >= 4.8);
      case "shipping":
        return items.filter((p) => p.freeShipping);
      default:
        return items;
    }
  }, [items, activePill]);

  const spotlight = useMemo(() => deriveSpotlight(items), [items]);
  const featured = useMemo(() => (items[0] ? toHeroFeatured(items[0]) : null), [items]);

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 pb-16 sm:px-6 lg:px-8">
      <div className="pt-4 lg:pt-6">
        <Hero featured={featured} loading={loading} error={error} />
      </div>
      <TrustRibbon />
      <CategoryGrid />
      {loading && slow && (
        <p className="mt-4 text-caption text-steel">
          The server may be waking up. This can take up to a minute.
        </p>
      )}
      <TrendingSection
        products={filtered}
        loading={loading}
        error={error}
        activePill={activePill}
        onPillChange={setActivePill}
        onRetry={() => {
          setLoading(true);
          setError(null);
          setSlow(false);
          setRetryKey((k) => k + 1);
        }}
      />
      {spotlight && <VendorSpotlight seller={spotlight} />}
      <TrustBar />
    </div>
  );
}
