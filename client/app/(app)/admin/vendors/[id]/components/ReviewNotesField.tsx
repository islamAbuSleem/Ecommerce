import type { RefObject } from "react";
import { Icon } from "@/components/ui/components/Icon";
import { MAX_REVIEW_NOTE_LENGTH, relativeTime } from "../../components/adminConfig";

export const REVIEW_NOTE_ERROR_ID = "review-note-error";
export const REVIEW_NOTE_HINT_ID = "review-note-hint";

type Props = {
  value: string;
  error?: string;
  reviewedByName: string | null;
  reviewedAt: string | null;
  disabled: boolean;
  inputRef: RefObject<HTMLTextAreaElement | null>;
  onChange: (value: string) => void;
};

export function ReviewNotesField({
  value,
  error,
  reviewedByName,
  reviewedAt,
  disabled,
  inputRef,
  onChange,
}: Props) {
  return (
    <section
      className="rounded-xl border border-line bg-surface p-5 lg:p-6"
      aria-labelledby="review-notes-heading"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h2
          id="review-notes-heading"
          className="flex items-center gap-2 text-headline-sm text-ink"
        >
          <Icon size="md" className="text-accent">
            lock
          </Icon>
          Review note
        </h2>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper-warm px-2.5 py-0.5 text-caption text-steel">
          <Icon size="xs">shield</Icon>
          Internal only
        </span>
      </div>

      <div className="mt-4 flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor="review-note" className="text-label-md text-ink">
            Note for the review record
          </label>
          <span className="text-caption text-steel">
            {value.length} / {MAX_REVIEW_NOTE_LENGTH}
          </span>
        </div>
        <textarea
          id="review-note"
          rows={4}
          ref={inputRef}
          value={value}
          maxLength={MAX_REVIEW_NOTE_LENGTH}
          onChange={(event) => onChange(event.target.value)}
          disabled={disabled}
          placeholder="What you checked, why you reached this decision, anything the next admin needs."
          aria-invalid={Boolean(error)}
          aria-describedby={error ? REVIEW_NOTE_ERROR_ID : REVIEW_NOTE_HINT_ID}
          className="w-full resize-y rounded-lg border border-line bg-paper-warm/40 p-3.5 text-body-md leading-relaxed text-ink placeholder:text-steel focus:border-accent focus:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent focus:ring-2 focus:ring-accent/20 disabled:cursor-not-allowed disabled:opacity-70"
        />
        {error ? (
          <span id={REVIEW_NOTE_ERROR_ID} role="alert" className="text-caption text-error">
            {error}
          </span>
        ) : (
          <span id={REVIEW_NOTE_HINT_ID} className="text-caption text-steel">
            Saved onto the application when you record a decision. Declining needs a reason.
          </span>
        )}
      </div>

      <p className="mt-4 flex items-center gap-2 rounded-lg border border-line-soft bg-paper-warm/50 p-3 text-caption text-text-secondary">
        <Icon size="sm" className="shrink-0 text-accent">
          history
        </Icon>
        {reviewedAt
          ? `Last reviewed by ${reviewedByName ?? "an admin"} ${relativeTime(reviewedAt)}.`
          : "No reviewer has touched this application yet."}
      </p>
    </section>
  );
}
