"use client";

import Link from "next/link";
import { useAuth } from "@/components/auth/AuthContext";
import { Icon } from "@/components/ui/components/Icon";

export function StudioHeader() {
  const { user } = useAuth();
  const studioName = user?.fullName || user?.email || "Your seller account";

  return (
    <div>
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 py-5 text-caption text-steel"
      >
        <Link href="/" className="transition-colors hover:text-accent">
          Home
        </Link>
        <Icon size="xs">chevron_right</Icon>
        <span>Seller workspace</span>
        <Icon size="xs">chevron_right</Icon>
        <span aria-current="page" className="text-ink">
          Dashboard
        </span>
      </nav>

      <header className="flex flex-col gap-4 border-b border-line pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-display text-headline-lg-mobile text-ink sm:text-headline-lg">
              Seller dashboard
            </h1>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-success-lightest px-2.5 py-1 text-xs font-semibold text-success-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
              Approved seller
            </span>
          </div>
          <p className="mt-2 text-body-md text-text-secondary">
            {studioName}
            {user?.fullName && user?.email ? <> · {user.email}</> : null}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface min-h-11 px-4 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
          >
            Browse marketplace
            <Icon size="sm">open_in_new</Icon>
          </Link>
          <Link
            href="/seller/products/new"
            className="inline-flex items-center gap-2 rounded-lg bg-accent min-h-11 px-4 text-sm font-semibold text-paper-bright transition-colors hover:bg-accent-dark"
          >
            <Icon size="sm">add</Icon>
            Add product
          </Link>
        </div>
      </header>
    </div>
  );
}
