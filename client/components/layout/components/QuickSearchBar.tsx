"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/ui/components/Icon";

export function QuickSearchBar({ className = "" }: { className?: string }) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
  };

  return (
    <form
      onSubmit={submit}
      role="search"
      className={`flex w-full items-center gap-2 ${className}`}
    >
      <div className="relative min-w-0 flex-1">
        <Icon
          size="sm"
          className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-steel"
        >
          search
        </Icon>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products, departments or sellers"
          aria-label="Search the catalog"
          className="h-11 w-full rounded-md border border-line bg-paper-bright pr-3 pl-9 text-body-sm text-ink placeholder:text-steel focus:border-accent focus:ring-2 focus:ring-accent/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        />
      </div>
      <button
        type="submit"
        aria-label="Search"
        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-accent text-paper-bright transition-colors hover:bg-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <Icon size="md">search</Icon>
      </button>
    </form>
  );
}
