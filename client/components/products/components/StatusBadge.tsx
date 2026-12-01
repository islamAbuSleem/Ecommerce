export function StatusBadge({ status }: { status: "active" | "inactive" | "deleted" }) {
  return (
    <span
      className={`rounded-full border px-2 py-0.5 text-xs font-semibold ${
        status === "active"
          ? "border-success-light bg-success-lightest text-success-foreground"
          : "border-line bg-paper-bright text-text-secondary"
      }`}
    >
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}
