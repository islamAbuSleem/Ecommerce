export function DashboardSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading seller dashboard"
      aria-busy="true"
      className="mx-auto w-full max-w-[1200px] px-4 pb-20 sm:px-6 lg:px-8"
    >
      <div className="border-b border-line py-5">
        <div className="h-3 w-44 animate-pulse rounded bg-paper-warm" />
        <div className="mt-4 h-9 w-72 max-w-full animate-pulse rounded bg-paper-warm" />
        <div className="mt-3 h-3 w-56 max-w-full animate-pulse rounded bg-paper-warm" />
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-xl border border-line bg-surface p-5">
            <div className="h-3 w-1/2 animate-pulse rounded bg-paper-warm" />
            <div className="mt-5 h-8 w-2/3 animate-pulse rounded bg-paper-warm" />
            <div className="mt-2 h-3 w-1/3 animate-pulse rounded bg-paper-warm" />
          </div>
        ))}
      </div>
      <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="flex flex-col gap-8 lg:col-span-8">
          <div className="rounded-xl border border-line bg-surface p-5">
            <div className="h-4 w-1/4 animate-pulse rounded bg-paper-warm" />
            <div className="mt-3 h-6 w-1/3 animate-pulse rounded bg-paper-warm" />
          </div>
          <div className="overflow-hidden rounded-xl border border-line bg-surface">
            <div className="h-11 border-b border-line bg-paper-warm" />
            <div className="space-y-px p-px">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-14 animate-pulse bg-paper-warm/60" />
              ))}
            </div>
          </div>
        </div>
        <div className="lg:col-span-4">
          <div className="rounded-xl border border-line bg-surface p-5">
            <div className="h-4 w-1/3 animate-pulse rounded bg-paper-warm" />
            <div className="mt-4 space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-16 animate-pulse rounded-lg bg-paper-warm" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
