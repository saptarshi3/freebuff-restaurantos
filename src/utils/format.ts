import type { TableStatus, OrderStatus } from "@/types";

export const rupee = (n: number): string =>
  "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 2 });

export const rupee2 = (n: number): string =>
  "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function timeAgo(at: number): string {
  const s = Math.max(1, Math.floor((Date.now() - at) / 1000));
  if (s < 60) return `${s} sec ago`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} hr ago`;
  return `${Math.floor(h / 24)} d ago`;
}

export function minAgo(at: number): string {
  const m = Math.max(0, Math.floor((Date.now() - at) / 60000));
  return `${m} min`;
}

export function timeOfDayGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

export function longDate(d = new Date()): string {
  return d.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// ---------- Table state machine ----------

const ALLOWED: Record<TableStatus, TableStatus[]> = {
  FREE: ["BROWSING", "RESERVED", "OUT_OF_SERVICE"],
  BROWSING: ["OCCUPIED", "FREE", "OUT_OF_SERVICE"],
  OCCUPIED: ["PAYMENT_PENDING", "OUT_OF_SERVICE"],
  PAYMENT_PENDING: ["NEEDS_CLEANING", "OUT_OF_SERVICE"],
  NEEDS_CLEANING: ["FREE", "OUT_OF_SERVICE"],
  RESERVED: ["FREE", "BROWSING", "OCCUPIED", "OUT_OF_SERVICE"],
  OUT_OF_SERVICE: ["FREE"],
};

export function canTransition(from: TableStatus, to: TableStatus): boolean {
  return ALLOWED[from].includes(to);
}

export function assertTransition(from: TableStatus, to: TableStatus): void {
  if (!canTransition(from, to)) {
    throw new Error(`Invalid table transition ${from} → ${to}`);
  }
}

export const STATUS_LABEL: Record<TableStatus, string> = {
  FREE: "Ready",
  BROWSING: "Browsing",
  OCCUPIED: "Seated",
  PAYMENT_PENDING: "Bill due",
  NEEDS_CLEANING: "Cleaning",
  RESERVED: "Reserved",
  OUT_OF_SERVICE: "Out of service",
};

export const STATUS_CHIP_CLASS: Record<TableStatus, string> = {
  FREE: "chip-green",
  BROWSING: "chip-blue",
  OCCUPIED: "chip-red",
  PAYMENT_PENDING: "chip-purple",
  NEEDS_CLEANING: "chip-amber",
  RESERVED: "chip-orange",
  OUT_OF_SERVICE: "chip bg-gray-100 text-gray-500",
};

export const STATUS_DOT: Record<TableStatus, string> = {
  FREE: "bg-green-600",
  BROWSING: "bg-blue-600",
  OCCUPIED: "bg-red-500",
  PAYMENT_PENDING: "bg-purple-600",
  NEEDS_CLEANING: "bg-amber-500",
  RESERVED: "bg-orange-500",
  OUT_OF_SERVICE: "bg-gray-400",
};

export const STATUS_TILE: Record<TableStatus, string> = {
  FREE: "bg-brand-50 border-brand-100",
  BROWSING: "bg-blue-50 border-blue-100",
  OCCUPIED: "bg-red-50 border-red-100",
  PAYMENT_PENDING: "bg-purple-50 border-purple-100",
  NEEDS_CLEANING: "bg-amber-50 border-amber-100",
  RESERVED: "bg-orange-50 border-orange-100",
  OUT_OF_SERVICE: "bg-gray-50 border-gray-200",
};

export const ORDER_LABEL: Record<OrderStatus, string> = {
  NEW: "Order received",
  PREPARING: "Preparing",
  READY: "Ready to serve",
  SERVED: "Served",
};

export const ORDER_CHIP: Record<OrderStatus, string> = {
  NEW: "chip-blue",
  PREPARING: "chip-amber",
  READY: "chip-green",
  SERVED: "chip bg-brand-100 text-brand-800",
};

export const GST_RATE = 0.05;
