export function stockChip(stock: number | null | undefined): string | null {
  if (stock == null) return null;
  if (stock <= 0) return "Out of stock";
  if (stock <= 5) return "Low stock";
  return null;
}

export function stockChipClass(stock: number | null | undefined): string {
  if (stock == null) return "";
  if (stock <= 0) return "border border-line bg-paper-bright text-text-secondary";
  return "border border-warning-lightest bg-warning-lightest text-warning";
}

export function stockSubline(product: { stock?: number | null; freeShipping?: boolean }): {
  text: string;
  className: string;
} {
  if (product.stock != null && product.stock <= 0)
    return { text: "Out of stock", className: "text-text-muted" };
  if (product.freeShipping) return { text: "Free shipping", className: "text-text-secondary" };
  if (product.stock == null) return { text: "Stock not listed", className: "text-text-muted" };
  if (product.stock <= 5)
    return { text: `Only ${product.stock} left`, className: "text-accent" };
  return { text: "In stock", className: "text-text-secondary" };
}

export function StockBadge({ stock }: { stock: number | null | undefined }) {
  const chip = stockChip(stock);
  if (!chip) return null;

  return (
    <span
      className={`rounded-full px-2 py-0.5 text-xs font-semibold ${stockChipClass(stock)}`}
    >
      {chip}
    </span>
  );
}
