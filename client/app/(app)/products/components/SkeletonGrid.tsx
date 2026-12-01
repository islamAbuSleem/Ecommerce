export function SkeletonGrid() {
  return (
    <div
      role="status"
      aria-label="Loading products"
      className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 xl:grid-cols-3"
    >
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="flex flex-col">
          <div className="aspect-square w-full animate-pulse rounded-lg bg-paper-deep/70" />
          <div className="space-y-2 pt-3">
            <div className="h-3 w-1/2 animate-pulse rounded bg-paper-deep/60" />
            <div className="h-4 w-4/5 animate-pulse rounded bg-paper-deep/70" />
            <div className="h-4 w-1/3 animate-pulse rounded bg-paper-deep/60" />
          </div>
        </div>
      ))}
    </div>
  );
}
