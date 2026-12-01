import { Icon } from "@/components/ui/components/Icon";

type Props = {
  label: string;
  value: string;
  icon: string;
  iconChip: string;
  caption: string;
};

export function MetricCard({ label, value, icon, iconChip, caption }: Props) {
  return (
    <div className="flex flex-col justify-between gap-5 rounded-xl border border-line bg-surface p-5">
      <div className="flex items-start justify-between gap-3">
        <span className="text-label-sm text-steel">{label}</span>
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${iconChip}`}
        >
          <Icon size="sm">{icon}</Icon>
        </span>
      </div>
      <div>
        <div className="font-display text-headline-md text-ink tabular-nums sm:text-headline-lg">{value}</div>
        <p className="mt-1 text-caption text-text-muted">{caption}</p>
      </div>
    </div>
  );
}
