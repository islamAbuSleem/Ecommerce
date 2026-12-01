import Link from "next/link";
import type { SellerApplicationSummary } from "@/services/admin.service";
import {
  applicantInitials,
  applicantName,
  applicationReference,
  formatCount,
  formatDateTime,
  relativeTime,
  roleLabel,
} from "./adminConfig";
import { SellerStatusPill } from "./SellerStatusPill";

type Props = {
  applications: SellerApplicationSummary[];
};

export function ApplicationTable({ applications }: Props) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full border-collapse text-left text-body-sm text-ink">
        <thead>
          <tr className="border-b border-line bg-paper-warm text-label-sm text-steel">
            <th scope="col" className="px-5 py-3 font-medium">
              Applicant
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Reference
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Account
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Applied
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Listings
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Status
            </th>
            <th scope="col" className="px-5 py-3 font-medium">
              <span className="sr-only">Review</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line-soft">
          {applications.map((application) => {
            const name = applicantName(application);
            return (
              <tr key={application.id} className="transition-colors hover:bg-paper-warm/60">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-accent-light text-label-sm text-accent"
                    >
                      {applicantInitials(name)}
                    </span>
                    <div className="min-w-0">
                      <div className="max-w-[200px] truncate font-semibold text-ink">
                        {name}
                      </div>
                      <div className="max-w-[200px] truncate text-caption text-text-secondary">
                        {application.email}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3.5 font-medium text-accent">
                  {applicationReference(application.id)}
                </td>
                <td className="px-4 py-3.5">{roleLabel(application.role)}</td>
                <td className="px-4 py-3.5">
                  <div className="font-medium text-ink">{relativeTime(application.createdAt)}</div>
                  <div className="text-caption text-steel">
                    {formatDateTime(application.createdAt)}
                  </div>
                </td>
                <td className="px-4 py-3.5">
                  {formatCount(application.productCount, "product", "products")}
                </td>
                <td className="px-4 py-3.5">
                  <SellerStatusPill status={application.sellerStatus} />
                </td>
                <td className="px-5 py-3.5 text-right">
                  <Link
                    href={`/admin/vendors/${application.id}`}
                    className="inline-flex min-h-11 shrink-0 items-center rounded-lg border border-line bg-surface px-2.5 text-label-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    Review
                  </Link>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
