type Props = {
  title?: string;
  subtitle?: string;
  className?: string;
  children: React.ReactNode;
  layout?: "default" | "split";
  brandPanel?: React.ReactNode;
};

export function AuthCard({
  title,
  subtitle,
  className = "",
  children,
  layout = "default",
  brandPanel,
}: Props) {
  const isSplit = layout === "split";

  if (isSplit) {
    return (
      <div className={`mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12 ${className}`}>
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {brandPanel && (
            <div className="hidden rounded-xl border border-line bg-paper-warm p-8 lg:col-span-5 lg:flex lg:p-10">
              {brandPanel}
            </div>
          )}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="mx-auto w-full max-w-[520px] rounded-xl border border-line bg-surface p-6 sm:p-8 lg:p-10">
              {children}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`mx-auto w-full max-w-md px-4 py-12 ${className}`}>
      <div className="rounded-xl border border-line bg-surface p-6 sm:p-8">
        {title && (
          <div className="mb-6 flex flex-col gap-2">
            <h1 className="font-display text-headline-md text-ink">{title}</h1>
            {subtitle && <p className="text-body-md text-text-secondary">{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </div>
  );
}
