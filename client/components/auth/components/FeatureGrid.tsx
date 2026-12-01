import { Icon } from "@/components/ui/components/Icon";

const FEATURES = [
  {
    icon: "storefront",
    title: "Approved sellers",
    caption: "Sellers are reviewed before they can list products.",
    tint: "bg-accent-light text-accent",
  },
  {
    icon: "inventory_2",
    title: "Live stock",
    caption: "Every listing shows the current stock and price.",
    tint: "bg-paper-deep text-ink-soft",
  },
  {
    icon: "receipt_long",
    title: "One order",
    caption: "Buy from several sellers in a single checkout.",
    tint: "bg-steel-light text-ink-soft",
  },
];

export function FeatureGrid() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {FEATURES.map(({ icon, title, caption, tint }) => (
        <div
          key={title}
          className="flex flex-col gap-2 rounded-lg border border-line bg-surface p-3.5"
        >
          <div className={`flex h-8 w-8 items-center justify-center rounded-md ${tint}`}>
            <Icon size="md">{icon}</Icon>
          </div>
          <span className="text-sm font-semibold text-ink">{title}</span>
          <span className="text-caption text-text-secondary">{caption}</span>
        </div>
      ))}
    </div>
  );
}
