import { business } from "@/data/business";
import type { Product } from "@/data/products";
import { formatGHS } from "./format";

export type Fulfillment = "pickup" | "delivery" | "no-contact";
export type PaymentMethod = "cash-nfc" | "momo";

export type CheckoutDetails = {
  fulfillment: Fulfillment;
  payment: PaymentMethod;
  name: string;
  phone: string;
  landmark: string;
  note: string;
};

export const fulfillmentOptions: { id: Fulfillment; label: string; hint: string }[] = [
  {
    id: "pickup",
    label: "In-Store Pickup",
    hint: "Collect at Step Inn, Opposite Presby Park",
  },
  {
    id: "delivery",
    label: "Standard Local Delivery",
    hint: "Delivered to your door in Dormaa Ahenkro",
  },
  {
    id: "no-contact",
    label: "No-Contact Delivery",
    hint: "Left safely at your door — no hand-off",
  },
];

export const paymentOptions: { id: PaymentMethod; label: string; hint: string }[] = [
  {
    id: "cash-nfc",
    label: "Pay on Delivery / Pickup",
    hint: "Cash or NFC mobile payment",
  },
  {
    id: "momo",
    label: "Mobile Money",
    hint: "MTN MoMo · Telecel Cash · ATMoney",
  },
];

export function needsAddress(fulfillment: Fulfillment) {
  return fulfillment !== "pickup";
}

export type OrderLine = { product: Product; quantity: number };

export function buildOrderMessage(lines: OrderLine[], subtotal: number, details: CheckoutDetails) {
  const fulfillment = fulfillmentOptions.find((o) => o.id === details.fulfillment);
  const payment = paymentOptions.find((o) => o.id === details.payment);

  const items = lines
    .map(
      ({ product, quantity }, i) =>
        `${i + 1}. ${product.name} (${product.unit}) × ${quantity} — ${formatGHS(product.price * quantity)}`,
    )
    .join("\n");

  const fulfillmentLine =
    details.fulfillment === "pickup"
      ? `${fulfillment?.label} (Opposite Presby Park)`
      : fulfillment?.label ?? "";

  const paymentLine =
    details.payment === "momo"
      ? "Mobile Money (MTN MoMo / Telecel Cash / ATMoney)"
      : "Pay on Delivery/Pickup (Cash / NFC)";

  const parts = [
    `Hello ${business.name}! I'd like to place an order.`,
    "",
    "*ORDER*",
    items,
    "",
    `*Subtotal: ${formatGHS(subtotal)}*`,
    needsAddress(details.fulfillment) ? "_Delivery fee to be confirmed._" : "",
    "",
    "*FULFILLMENT*",
    fulfillmentLine,
    "",
    "*PAYMENT*",
    paymentLine,
    "",
    "*CUSTOMER*",
    `Name: ${details.name.trim()}`,
    `Phone: ${details.phone.trim()}`,
    needsAddress(details.fulfillment)
      ? `Delivery landmark/area: ${details.landmark.trim()}, ${business.address.locality}`
      : "",
    details.note.trim() ? `Note: ${details.note.trim()}` : "",
  ];

  return parts
    .filter((line, i, arr) => !(line === "" && arr[i - 1] === ""))
    .join("\n")
    .trim();
}

export function getWhatsAppUrl(message: string) {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Accepts 0XXXXXXXXX or +233XXXXXXXXX (spaces/dashes ignored). */
export function isValidGhanaPhone(phone: string) {
  const cleaned = phone.replace(/[\s-]/g, "");
  return /^(?:\+233|233|0)\d{9}$/.test(cleaned);
}
