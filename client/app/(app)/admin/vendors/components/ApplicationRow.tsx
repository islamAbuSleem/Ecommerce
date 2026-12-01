import Link from "next/link";
import { Icon } from "@/components/ui/components/Icon";
import type { SellerApplicationSummary } from "@/services/admin.service";
import {
  applicantInitials,
  applicantName,
  applicationReference,
  formatCount,
  relativeTime,
  roleLabel,
} from "./adminConfig";
import { SellerStatusPill } from "./SellerStatusPill";

type Props = {
  application: SellerApplicationSummary;
};

export function ApplicationRow({ application }: Props) {
  const name = applicantName(application);

  return (
    <li className="flex flex-col gap-3 px-4 py-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-3">
        <div className="flex min-w-0 flex-1 items-start gap-3">
          <span
            aria-hidden="true"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line bg-accent-light text-label-md text-accent"
          >
            {applicantInitials(name)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-label-md text-ink">{name}</p>
            <p className="truncate text-caption text-text-secondary">{application.email}</p>
          </div>
        </div>
        <div className="shrink-0">
          <SellerStatusPill status={application.sellerStatus} />
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-x-3 gap-y-2 rounded-lg border border-line-soft bg-paper-warm/50 p-3 sm:grid-cols-4">
        <div className="min-w-0">
          <dt className="text-caption text-steel">Reference</dt>
          <dd className="truncate text-label-sm text-ink">
            {applicationReference(application.id)}
          </dd>
        </div>
        <div className="min-w-0">
          <dt className="text-caption text-steel">Account</dt>
          <dd className="truncate text-label-sm text-ink">{roleLabel(application.role)}</dd>
        </div>
        <div className="min-w-0">
          <dt className="text-caption text-steel">Applied</dt>
          <dd className="truncate text-label-sm text-ink">
            {relativeTime(application.createdAt)}
          </dd>
        </div>
        <div className="min-w-0">
          <dt className="text-caption text-steel">Listings</dt>
          <dd className="truncate text-label-sm text-ink">
            {formatCount(application.productCount, "product", "products")}
          </dd>
        </div>
      </dl>

      <Link
        href={`/admin/vendors/${application.id}`}
        className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-accent min-h-11 px-4 text-sm font-semibold text-paper-bright transition-colors hover:bg-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        Review application
        <Icon size="sm">arrow_forward</Icon>
      </Link>
    </li>
  );
}
