import type { AdminApplicationFilter } from "@/services/admin.service";
import { APPLICATION_FILTERS } from "./adminConfig";

type Props = {
  value: AdminApplicationFilter;
  onChange: (filter: AdminApplicationFilter) => void;
  disabled: boolean;
};

export function ApplicationStatusFilter({ value, onChange, disabled }: Props) {
  return (
    <div
      role="group"
      aria-label="Filter applications by review status"
      className="flex w-full max-w-full items-center gap-1 overflow-x-auto rounded-lg border border-line bg-surface p-1 sm:w-fit"
    >
      {APPLICATION_FILTERS.map((entry) => {
        const active = value === entry.id;
        return (
          <button
            key={entry.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(entry.id)}
            disabled={disabled && !active}
            className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-3.5 text-label-sm transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
              active
                ? "bg-accent text-paper-bright"
                : "text-text-secondary hover:bg-paper-warm hover:text-ink"
            }`}
          >
            {entry.label}
          </button>
        );
      })}
    </div>
  );
}
