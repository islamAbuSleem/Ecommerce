export function DashboardSkeleton() {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 pb-20 sm:px-6 lg:px-8">
      <div
        role="status"
        className="flex flex-col gap-4 py-5"
        aria-label="Loading platform analytics"
      >
        <div className="h-3 w-40 animate-pulse rounded bg-paper-warm" />
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
          <div className="flex flex-col gap-2">
            <div className="h-9 w-60 animate-pulse rounded bg-paper-warm" />
            <div className="h-4 w-80 max-w-full animate-pulse rounded bg-paper-warm" />
          </div>
          <div className="h-9 w-64 animate-pulse rounded-lg border border-line bg-paper-warm/50" />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-28 animate-pulse rounded-xl border border-line bg-paper-warm/50" />
          ))}
        </div>
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-7">
            <div className="h-64 animate-pulse rounded-xl border border-line bg-paper-warm/50" />
            <div className="h-56 animate-pulse rounded-xl border border-line bg-paper-warm/50" />
          </div>
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="h-48 animate-pulse rounded-xl border border-line bg-paper-warm/50" />
            <div className="h-40 animate-pulse rounded-xl border border-line bg-paper-warm/50" />
          </div>
        </div>
      </div>
    </div>
  );
}
