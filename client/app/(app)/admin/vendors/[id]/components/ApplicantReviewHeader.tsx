import Link from "next/link";
import { Icon } from "@/components/ui/components/Icon";
import type { SellerApplicationDetail } from "@/services/admin.service";
import {
  applicantInitials,
  applicantName,
  applicationReference,
  formatCount,
  relativeTime,
} from "../../components/adminConfig";
import { SellerStatusPill } from "../../components/SellerStatusPill";

type Props = {
  application: SellerApplicationDetail;
};

export function ApplicantReviewHeader({ application }: Props) {
  const name = applicantName(application);

  return (
    <div className="rounded-xl border border-line bg-surface p-5 lg:p-6">
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 overflow-x-auto whitespace-nowrap text-caption text-steel"
      >
        <Link href="/admin/dashboard" className="transition-colors hover:text-accent">
          Admin
        </Link>
        <Icon size="xs">chevron_right</Icon>
        <Link href="/admin/vendors" className="transition-colors hover:text-accent">
          Vendor approvals
        </Link>
        <Icon size="xs">chevron_right</Icon>
        <span aria-current="page" className="text-ink">
          {name}
        </span>
      </nav>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span
            aria-hidden="true"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-line bg-accent-light text-headline-sm text-accent lg:h-14 lg:w-14"
          >
            {applicantInitials(name)}
          </span>
          <div className="min-w-0">
            <h1 className="truncate text-headline-md text-ink">{name}</h1>
            <p className="mt-1 truncate text-caption text-text-secondary">
              {application.email} · {applicationReference(application.id)} · applied{" "}
              {relativeTime(application.createdAt)}
            </p>
            <p className="mt-0.5 truncate text-caption text-steel">
              {formatCount(application.productCount, "product", "products")} already listed
            </p>
          </div>
        </div>
        <SellerStatusPill status={application.sellerStatus} size="md" />
      </div>
    </div>
  );
}
