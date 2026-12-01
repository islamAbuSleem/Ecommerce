export function SellerGuardSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading seller workspace"
      aria-busy="true"
      className="mx-auto w-full max-w-[1200px] px-4 pb-20 sm:px-6 lg:px-8"
    >
      <div className="border-b border-line py-5">
        <div className="h-3 w-40 animate-pulse rounded bg-paper-warm" />
        <div className="mt-4 h-9 w-64 max-w-full animate-pulse rounded bg-paper-warm" />
        <div className="mt-3 h-3 w-52 max-w-full animate-pulse rounded bg-paper-warm" />
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-xl border border-line bg-surface p-5">
            <div className="h-3 w-1/2 animate-pulse rounded bg-paper-warm" />
            <div className="mt-4 h-8 w-2/3 animate-pulse rounded bg-paper-warm" />
            <div className="mt-2 h-3 w-1/3 animate-pulse rounded bg-paper-warm" />
          </div>
        ))}
      </div>
      <div className="mt-8 overflow-hidden rounded-xl border border-line bg-surface">
        <div className="h-11 border-b border-line bg-paper-warm" />
        <div className="space-y-px p-px">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-16 animate-pulse bg-paper-warm/60" />
          ))}
        </div>
      </div>
    </div>
  );
}
