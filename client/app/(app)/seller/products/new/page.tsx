"use client";

import Link from "next/link";
import { Icon } from "@/components/ui/components/Icon";
import { SellerGuard } from "../../guard";
import { ProductForm } from "../components/ProductForm";

export default function NewProductPage() {
  return (
    <SellerGuard>
      <div className="mx-auto w-full max-w-[1200px] px-4 pb-20 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 overflow-x-auto py-5 text-caption text-steel"
        >
          <Link href="/seller/dashboard" className="whitespace-nowrap transition-colors hover:text-accent">
            Seller workspace
          </Link>
          <Icon size="xs">chevron_right</Icon>
          <span aria-current="page" className="whitespace-nowrap text-ink">
            New product
          </span>
        </nav>

        <header className="border-b border-line pb-6">
          <h1 className="font-display text-headline-lg-mobile text-ink sm:text-headline-lg">
            Add a new product
          </h1>
          <p className="mt-2 max-w-2xl text-body-md text-text-secondary">
            These details become your public listing. Product images are added as hosted URLs.
          </p>
        </header>

        <div className="mt-6">
          <ProductForm mode="create" />
        </div>
      </div>
    </SellerGuard>
  );
}
