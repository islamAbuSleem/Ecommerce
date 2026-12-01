import { Icon } from "@/components/ui/components/Icon";

type Props = {
  label: string;
  value: string;
  icon: string;
  iconChip: string;
  caption?: string;
};

export function KpiCard({ label, value, icon, iconChip, caption }: Props) {
  return (
    <div className="flex flex-col rounded-xl border border-line bg-surface p-5">
      <div className="flex items-start justify-between gap-3">
        <span className="text-caption text-steel">{label}</span>
        <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${iconChip}`}>
          <Icon size="sm">{icon}</Icon>
        </span>
      </div>
      <p className="mt-4 font-display text-headline-lg text-ink tabular-nums">{value}</p>
      {caption ? <p className="mt-1 text-caption text-text-secondary">{caption}</p> : null}
    </div>
  );
}
