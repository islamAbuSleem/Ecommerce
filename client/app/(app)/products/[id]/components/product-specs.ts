import type { Product } from "@/services/products.service";

export function specRows(product: Product): { label: string; value: string }[] {
  return [
    { label: "Department", value: product.category },
    {
      label: "Availability",
      value: product.stock > 0 ? `${product.stock} in stock` : "Out of stock",
    },
    {
      label: "Shipping",
      value: product.freeShipping ? "Free shipping" : "Calculated at checkout",
    },
    { label: "Seller", value: product.seller?.fullName ?? "Independent seller" },
  ];
}
