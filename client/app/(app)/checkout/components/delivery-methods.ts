export type DeliveryMethodId = "standard" | "express";

export type DeliveryMethod = {
  id: DeliveryMethodId;
  label: string;
  description: string;
  eta: string;
  price: number;
  icon: string;
};

export const DELIVERY_METHODS: DeliveryMethod[] = [
  {
    id: "standard",
    label: "Standard delivery",
    description: "Included with every order",
    eta: "3–5 business days",
    price: 0,
    icon: "local_shipping",
  },
  {
    id: "express",
    label: "Express delivery",
    description: "Flat marketplace rate",
    eta: "1–2 business days",
    price: 12,
    icon: "bolt",
  },
];

export function formatPrice(value: number): string {
  return `$${value.toFixed(2)}`;
}
