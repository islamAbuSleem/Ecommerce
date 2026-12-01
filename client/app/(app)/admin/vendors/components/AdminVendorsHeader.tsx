"use client";

import Link from "next/link";
import { Icon } from "@/components/ui/components/Icon";
import { useAuth } from "@/components/auth/AuthContext";
import { formatCount } from "./adminConfig";

type Props = {
  total: number;
  filterLabel: string;
};

export function AdminVendorsHeader({ total, filterLabel }: Props) {
  const { user } = useAuth();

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
        <Link href="/admin/dashboard" className="transition-colors hover:text-accent">
          Admin
        </Link>
        <Icon size="xs">chevron_right</Icon>
        <span aria-current="page" className="text-ink">
          Vendor approvals
        </span>
      </nav>

      <header className="flex flex-col gap-4 border-b border-line pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-headline-lg-mobile text-ink sm:text-headline-lg">
              Seller applications
            </h1>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-0.5 text-caption text-steel">
              <Icon size="xs">shield_person</Icon>
              {filterLabel}
            </span>
          </div>
          <p className="mt-2 max-w-2xl text-body-md text-text-secondary">
            {formatCount(total, "application", "applications")} in this view · signed in as{" "}
            {user?.email}
          </p>
        </div>
        <Link
          href="/products"
          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-line bg-surface min-h-11 px-4 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
        >
          Browse marketplace
          <Icon size="sm">open_in_new</Icon>
        </Link>
      </header>
    </div>
  );
}
