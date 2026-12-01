"use client";

import Link from "next/link";
import { use } from "react";
import { Icon } from "@/components/ui/components/Icon";
import { AdminGuard } from "../../guard";
import { ApplicantReviewView } from "./components/ApplicantReviewView";

export default function AdminVendorReviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);

  return (
    <AdminGuard>
      <div className="mx-auto w-full max-w-[1200px] px-4 pb-20 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 py-5">
          <Link
            href="/admin/vendors"
            className="inline-flex items-center gap-1.5 text-caption text-steel transition-colors hover:text-accent"
          >
            <Icon size="xs">arrow_back</Icon>
            All applications
          </Link>
        </div>
        <ApplicantReviewView key={id} id={id} />
      </div>
    </AdminGuard>
  );
}
