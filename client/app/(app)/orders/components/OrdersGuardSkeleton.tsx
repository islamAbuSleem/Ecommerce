export function OrdersGuardSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading your orders"
      className="mx-auto w-full max-w-[1200px] px-4 pb-20 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col gap-3 py-6">
        <div className="h-9 w-52 animate-pulse rounded bg-paper-warm" />
        <div className="h-4 w-80 max-w-full animate-pulse rounded bg-paper-warm" />
      </div>
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="h-10 border-b border-line bg-paper-warm" />
        {[0, 1, 2].map((row) => (
          <div
            key={row}
            className="flex items-center justify-between gap-4 border-b border-line-soft px-5 py-4 last:border-0"
          >
            <div className="flex flex-col gap-2">
              <div className="h-4 w-28 animate-pulse rounded bg-paper-warm" />
              <div className="h-3 w-40 max-w-full animate-pulse rounded bg-paper-warm" />
            </div>
            <div className="h-5 w-16 animate-pulse rounded bg-paper-warm" />
          </div>
        ))}
      </div>
    </div>
  );
}
