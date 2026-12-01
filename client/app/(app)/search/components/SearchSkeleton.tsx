export function SearchSkeleton() {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 pb-20 sm:px-6 lg:px-8">
      <div className="border-b border-line pb-6 pt-6" role="status" aria-label="Loading search">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-6">
            <div className="h-9 w-64 animate-pulse rounded bg-paper-deep" />
            <div className="h-4 w-full max-w-md animate-pulse rounded bg-paper-deep/70" />
          </div>
          <div className="h-11 w-full animate-pulse rounded-lg bg-paper-deep/70 lg:col-span-6 lg:max-w-xl lg:justify-self-end" />
        </div>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="h-96 animate-pulse rounded-xl border border-line bg-surface lg:col-span-3" />
        <div className="h-96 animate-pulse rounded-xl border border-line bg-surface lg:col-span-9" />
      </div>
    </div>
  );
}
