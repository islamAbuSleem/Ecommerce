export function AdminGuardSkeleton() {
  return (
    <div
      className="mx-auto w-full max-w-[1200px] px-4 pb-20 sm:px-6 lg:px-8"
      role="status"
      aria-label="Loading admin console"
      aria-busy="true"
    >
      <div className="py-5">
        <div className="h-3 w-40 animate-pulse rounded bg-paper-warm" />
      </div>
      <div className="border-b border-line pb-6">
        <div className="h-9 w-64 animate-pulse rounded bg-paper-warm" />
        <div className="mt-3 h-4 w-80 max-w-full animate-pulse rounded bg-paper-warm" />
      </div>
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="rounded-xl border border-line bg-surface p-5"
          >
            <div className="h-3 w-1/2 animate-pulse rounded bg-paper-warm" />
            <div className="mt-4 h-8 w-2/3 animate-pulse rounded bg-paper-warm" />
            <div className="mt-2 h-3 w-1/3 animate-pulse rounded bg-paper-warm" />
          </div>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <div className="h-64 animate-pulse rounded-xl border border-line bg-paper-warm/50 lg:col-span-7" />
        <div className="h-64 animate-pulse rounded-xl border border-line bg-paper-warm/50 lg:col-span-5" />
      </div>
    </div>
  );
}
