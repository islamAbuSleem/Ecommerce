"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/ui/components/Icon";

export function QuickSearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/products?q=${encodeURIComponent(q)}` : "/products");
  };

  return (
    <form onSubmit={submit} role="search" className="flex w-full flex-col gap-2 sm:flex-row">
      <div className="relative flex-1">
        <Icon
          size="md"
          className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-steel"
        >
          search
        </Icon>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products, departments or sellers"
          aria-label="Search products, departments or sellers"
          className="h-14 w-full rounded-lg border border-line bg-paper-bright pr-4 pl-12 text-body-md text-ink placeholder:text-steel focus:border-accent focus:ring-2 focus:ring-accent/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        />
      </div>
      <button
        type="submit"
        className="inline-flex h-14 shrink-0 items-center justify-center gap-2 rounded-lg bg-accent px-6 text-sm font-semibold text-paper-bright transition-colors hover:bg-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <Icon size="md">search</Icon>
        <span>Search</span>
      </button>
    </form>
  );
}
