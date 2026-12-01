import { Icon } from "@/components/ui/components/Icon";
import type { SellerApplicationDetail } from "@/services/admin.service";
import {
  applicantInitials,
  applicantName,
  applicationReference,
  formatCount,
  formatDateTime,
  roleLabel,
} from "../../components/adminConfig";

type Props = {
  application: SellerApplicationDetail;
};

type Field = { label: string; value: string };

export function ApplicantIdentityCard({ application }: Props) {
  const name = applicantName(application);
  const fields: Field[] = [
    { label: "Account role", value: roleLabel(application.role) },
    { label: "Account created", value: formatDateTime(application.createdAt) },
    { label: "Last updated", value: formatDateTime(application.updatedAt) },
    {
      label: "Products on file",
      value: formatCount(application.productCount, "product", "products"),
    },
    {
      label: "Reviewed by",
      value: application.reviewedByName ?? "No reviewer yet",
    },
    {
      label: "Reviewed at",
      value: application.reviewedAt ? formatDateTime(application.reviewedAt) : "Not reviewed",
    },
  ];

  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-paper-warm px-5 py-3">
        <h2 className="text-headline-sm text-ink">Applicant record</h2>
        <span className="rounded-full border border-line bg-surface px-2.5 py-0.5 text-caption text-steel">
          {applicationReference(application.id)}
        </span>
      </div>

      <div className="p-5">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-line bg-accent-light text-headline-sm text-accent lg:h-14 lg:w-14"
          >
            {applicantInitials(name)}
          </span>
          <div className="min-w-0">
            <p className="truncate text-headline-sm text-ink">{name}</p>
            <a
              href={`mailto:${application.email}`}
              className="inline-flex min-w-0 items-center gap-1.5 text-caption text-accent transition-colors hover:text-accent-dark"
            >
              <Icon size="xs">mail</Icon>
              <span className="truncate">{application.email}</span>
            </a>
          </div>
        </div>

        <dl className="mt-5 grid grid-cols-1 gap-x-6 gap-y-4 border-t border-line-soft pt-5 sm:grid-cols-2 xl:grid-cols-3">
          {fields.map((field) => (
            <div key={field.label} className="min-w-0">
              <dt className="text-caption text-steel">{field.label}</dt>
              <dd className="mt-0.5 truncate text-label-md text-ink">{field.value}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-5 flex items-start gap-2 rounded-lg border border-line-soft bg-paper-warm/50 p-3 text-caption text-text-secondary">
          <Icon size="sm" className="mt-0.5 shrink-0 text-accent">
            info
          </Icon>
          A seller application only collects an account name, email and role. There is no business
          bio, address, phone or portfolio on file, so there is nothing else to read here.
        </p>
      </div>
    </section>
  );
}
