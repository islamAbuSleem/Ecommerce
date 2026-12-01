import { Icon } from "@/components/ui/components/Icon";
import type { AdminDecision } from "@/services/admin.service";
import { DeclineConfirm } from "./DeclineConfirm";

type Props = {
  applicantName: string;
  deciding: AdminDecision | null;
  confirmingDecline: boolean;
  infoRequested: boolean;
  onApprove: () => void;
  onRequestInfo: () => void;
  onAskDecline: () => void;
  onCancelDecline: () => void;
  onConfirmDecline: () => void;
};

export function ReviewActions({
  applicantName,
  deciding,
  confirmingDecline,
  infoRequested,
  onApprove,
  onRequestInfo,
  onAskDecline,
  onCancelDecline,
  onConfirmDecline,
}: Props) {
  const busy = deciding !== null;

  if (confirmingDecline) {
    return (
      <section
        className="rounded-xl border border-line bg-surface p-5 lg:p-6"
        aria-label="Application resolution"
      >
        <DeclineConfirm
          applicantName={applicantName}
          submitting={deciding === "decline"}
          onConfirm={onConfirmDecline}
          onCancel={onCancelDecline}
        />
      </section>
    );
  }

  return (
    <section
      className="rounded-xl border border-line bg-surface p-5 lg:p-6"
      aria-label="Application resolution"
    >
      <h2 className="text-label-md text-ink">Application resolution</h2>

      <div className="mt-4 flex flex-col gap-2">
        <button
          type="button"
          disabled={busy}
          onClick={onApprove}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-paper-bright transition-colors hover:bg-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Icon size="md">assignment_turned_in</Icon>
          {deciding === "approve" ? "Approving…" : "Approve application"}
        </button>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <button
            type="button"
            disabled={busy}
            onClick={onRequestInfo}
            className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-label-md text-ink transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Icon size="sm">edit_document</Icon>
            Note what you need
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={onAskDecline}
            className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-error-container bg-error-container/40 px-3 text-label-md text-on-error-container transition-colors hover:bg-error-container/60 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Icon size="sm">block</Icon>
            Decline
          </button>
        </div>
      </div>

      {infoRequested && (
        <p className="mt-3 flex items-start gap-2 rounded-lg border border-line-soft bg-paper-warm/50 p-3 text-caption text-text-secondary">
          <Icon size="sm" className="mt-0.5 shrink-0 text-accent">
            forward_to_inbox
          </Icon>
          Marketplace has no email pipeline, so nothing was sent to the applicant. Write what you
          need in the review note — it is stored on the application when you record a decision.
        </p>
      )}

      <p className="mt-3 text-caption text-steel">
        Approving sets the account to seller and opens the seller dashboard. No onboarding email,
        payout account or store subdomain is created.
      </p>
    </section>
  );
}
