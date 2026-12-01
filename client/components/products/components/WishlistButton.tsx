"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/components/Icon";

export function WishlistButton() {
  const [wishlisted, setWishlisted] = useState(false);

  return (
    <button
      aria-label={wishlisted ? "Remove from wishlist" : "Save to wishlist"}
      aria-pressed={wishlisted}
      type="button"
      onClick={() => setWishlisted((v) => !v)}
      className={`absolute top-2 right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper-bright transition-colors ${
        wishlisted ? "text-error" : "text-steel hover:text-ink"
      }`}
    >
      <Icon size="sm" filled={wishlisted}>
        favorite
      </Icon>
    </button>
  );
}
