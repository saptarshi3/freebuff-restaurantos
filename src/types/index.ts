// ---------- Core domain types ----------

export type TableStatus =
  | "FREE"
  | "BROWSING"
  | "OCCUPIED"
  | "PAYMENT_PENDING"
  | "NEEDS_CLEANING"
  | "RESERVED"
  | "OUT_OF_SERVICE";

export interface DiningTable {
  id: string; // T01…
  seats: number;
  status: TableStatus;
  waiterId: string | null;
  guests: number | null;
  seatedAt: number | null; // epoch ms when current status began
}

export type StaffRole = "owner" | "manager" | "waiter";
export type StaffStatus = "ACTIVE" | "PENDING" | "REJECTED" | "SUSPENDED";

export interface User {
  id: string;
  name: string;
  role: StaffRole;
  phone: string;
  email?: string;
  status: StaffStatus;
  docName?: string;
  appliedAt?: number;
  rejectReason?: string;
  shift?: "LUNCH" | "DINNER";
}

export type DietMarker = "VEG" | "NON_VEG";

export interface MenuVariant {
  id: string;
  label: string;
  priceDelta: number; // replaces base price if isFullPrice
  isFullPrice?: boolean;
}

export interface MenuAddOn {
  id: string;
  label: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  diet: DietMarker;
  available: boolean;
  spice: 0 | 1 | 2; // 0 mild,1 medium,2 hot default
  prepMinutes: number;
  allergens: string[];
  variants: MenuVariant[];
  addOns: MenuAddOn[];
  hue: "green" | "amber" | "blue" | "red" | "purple" | "orange";
  popular?: boolean;
  imageCaption: string;
}

export type OrderStatus = "NEW" | "PREPARING" | "READY" | "SERVED";

export interface OrderItem {
  id: string;
  menuItemId: string;
  name: string;
  qty: number;
  unitPrice: number;
  variantLabel?: string;
  spice?: string;
  addOnLabels: string[];
  note?: string;
  status: OrderStatus;
}

export interface CustomerOrder {
  id: number; // #1042
  tableId: string;
  waiterName: string;
  items: OrderItem[];
  status: OrderStatus;
  receivedAt: number;
  startedAt?: number;
  readyAt?: number;
  servedAt?: number;
  estMinutes: number;
  batch: number;
}

export interface CartLine {
  id: string;
  name: string;
  menuItemId: string;
  qty: number;
  variantId?: string;
  variantLabel?: string;
  unitPrice: number; // variant-adjusted
  spice?: string;
  addOnIds: string[];
  addOnLabels: string[];
  addOnTotal: number;
  note?: string;
}

export type PaymentMethod = "UPI" | "Cash" | "Card" | "Split";
export type BillStatus = "PENDING" | "PAID";

export interface Bill {
  id: string;
  tableId: string;
  lines: { name: string; qty: number; amount: number }[];
  subtotal: number;
  gst: number;
  total: number;
  status: BillStatus;
  method?: PaymentMethod;
  requestedAt: number;
  paidAt?: number;
}

export interface Payment {
  id: string;
  billId: string;
  tableId: string;
  method: PaymentMethod;
  amount: number;
  status: "PAID" | "PENDING";
  at: number;
}

export type RequestType = "WAITER_CALL" | "CUTLERY" | "WATER" | "BILL";
export type RequestStatus = "OPEN" | "ACKNOWLEDGED" | "RESOLVED";

export interface ServiceRequest {
  id: string;
  tableId: string;
  type: RequestType;
  message: string;
  at: number;
  status: RequestStatus;
}

export type ActivityKind =
  | "NEW_ORDER"
  | "BILL_REQUEST"
  | "WAITER_CALL"
  | "PAYMENT"
  | "CLEANED"
  | "STAFF";

export interface Activity {
  id: string;
  kind: ActivityKind;
  title: string;
  detail: string;
  at: number;
}

export interface WeeklySalesPoint {
  day: string;
  value: number;
}
