import { Icon } from "@/components/ui/components/Icon";
import { humanStatus, statusPill } from "./dashboardConfig";

export function OrderStatusPill({ status }: { status: string }) {
  const pill = statusPill(status);

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-0.5 text-label-sm ${pill.chip}`}
    >
      <Icon size="xs">{pill.icon}</Icon>
      {pill.label === "Unknown" ? humanStatus(status) : pill.label}
    </span>
  );
}
