export function VendorsSkeleton() {
  return (
    <div
      className="overflow-hidden rounded-xl border border-line bg-surface"
      role="status"
      aria-label="Loading seller applications"
      aria-busy="true"
    >
      <div className="border-b border-line bg-paper-warm px-5 py-3">
        <div className="h-4 w-1/3 animate-pulse rounded bg-paper-deep" />
      </div>
      <div className="p-5">
        <div className="h-3 w-1/4 animate-pulse rounded bg-paper-warm" />
        <div className="mt-4 flex gap-2 overflow-hidden">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-8 w-24 shrink-0 animate-pulse rounded-lg bg-paper-warm" />
          ))}
        </div>
        <ul className="mt-4 space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <li
              key={i}
              className="h-24 animate-pulse rounded-lg border border-line-soft bg-paper-warm/40"
            />
          ))}
        </ul>
      </div>
    </div>
  );
}
