import { Icon } from "@/components/ui/components/Icon";

type Props = {
  page: number;
  totalPages: number;
  total: number;
  count: number;
  onChange: (next: number) => void;
};

export function Pagination({ page, totalPages, total, count, onChange }: Props) {
  return (
    <nav
      aria-label="Product pages"
      className="mt-8 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between"
    >
      <span className="text-body-sm text-text-secondary">
        Showing <span className="font-semibold text-ink">{count}</span> of{" "}
        <span className="font-semibold text-ink">{total}</span>{" "}
        {total === 1 ? "product" : "products"}
      </span>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onChange(Math.max(1, page - 1))}
          disabled={page <= 1}
          aria-label="Previous page"
          className="flex h-11 items-center gap-1 rounded-lg border border-line bg-surface px-3 text-body-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Icon size="sm">arrow_back</Icon>
          <span>Previous</span>
        </button>
        <span aria-current="page" className="px-3 text-body-sm text-steel">
          Page <span className="font-semibold text-ink">{page}</span> of {totalPages}
        </span>
        <button
          type="button"
          onClick={() => onChange(Math.min(totalPages, page + 1))}
          disabled={page >= totalPages}
          aria-label="Next page"
          className="flex h-11 items-center gap-1 rounded-lg border border-line bg-surface px-3 text-body-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
        >
          <span>Next</span>
          <Icon size="sm">arrow_forward</Icon>
        </button>
      </div>
    </nav>
  );
}
