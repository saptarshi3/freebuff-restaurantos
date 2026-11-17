import type {
  DiningTable,
  User,
  MenuItem,
  CustomerOrder,
  OrderItem,
  ServiceRequest,
  Bill,
  Payment,
  Activity,
  WeeklySalesPoint,
} from "@/types";

export const RESTAURANT = {
  name: "The Garden Table",
  city: "Kolkata",
  branch: "Main branch",
  brand: "TableFlow",
  tagline: "Fresh food · Kolkata",
  gstRate: 0.05,
  inviteCode: "GARDEN-TBL",
  demoOtp: "1234",
};

const now = Date.now();
const min = 60_000;

export function seedTables(): DiningTable[] {
  const statuses: Array<[DiningTable["status"], number | null]> = [
    ["OCCUPIED", 4], ["FREE", null], ["OCCUPIED", 2], ["OCCUPIED", 3],
    ["BROWSING", null], ["PAYMENT_PENDING", 4], ["OCCUPIED", 4], ["OCCUPIED", 3],
    ["OCCUPIED", 2], ["FREE", null], ["OCCUPIED", 2], ["FREE", null],
    ["OCCUPIED", 4], ["BROWSING", null], ["RESERVED", null], ["FREE", null],
    ["OCCUPIED", 3], ["FREE", null], ["OCCUPIED", 4], ["FREE", null],
    ["FREE", null], ["OCCUPIED", 2], ["FREE", null], ["FREE", null],
  ];
  const waiters = ["u-riya", "u-meera", "u-aman", "u-kabir", "u-arjun"];
  return statuses.map((s, i) => ({
    id: `T${String(i + 1).padStart(2, "0")}`,
    seats: 4,
    status: s[0],
    guests: s[1],
    waiterId: s[0] === "FREE" || s[0] === "RESERVED" ? null : waiters[i % waiters.length],
    seatedAt: s[0] === "FREE" || s[0] === "RESERVED" ? null : now - (10 + i * 4) * min,
  }));
}

export function seedUsers(): User[] {
  return [
    { id: "u-owner", name: "Arnav Ghosh", role: "owner", phone: "+91 90000 00001", status: "ACTIVE", shift: "DINNER" },
    { id: "u-riya", name: "Riya Sharma", role: "waiter", phone: "+91 98765 11111", status: "ACTIVE", shift: "DINNER" },
    { id: "u-meera", name: "Meera Nair", role: "waiter", phone: "+91 98765 22222", status: "ACTIVE", shift: "DINNER" },
    { id: "u-aman", name: "Aman Verma", role: "waiter", phone: "+91 98765 33333", status: "ACTIVE", shift: "DINNER" },
    { id: "u-kabir", name: "Kabir Roy", role: "waiter", phone: "+91 98765 44444", status: "ACTIVE", shift: "LUNCH" },
    { id: "u-arjun", name: "Arjun Patel", role: "waiter", phone: "+91 98765 55555", status: "ACTIVE", shift: "DINNER" },
    { id: "u-sara", name: "Sara Khan", role: "manager", phone: "+91 98765 66666", status: "ACTIVE", shift: "DINNER" },
    {
      id: "app-1", name: "Rahul Sen", role: "waiter", phone: "+91 98765 43210",
      email: "rahul.sen@example.com", status: "PENDING", docName: "aadhaar-rahul.pdf",
      appliedAt: now - 18 * min,
    },
    {
      id: "app-2", name: "Priya Mondal", role: "waiter", phone: "+91 98220 45678",
      email: "priya.m@example.com", status: "PENDING", docName: "id-priya.jpg",
      appliedAt: now - 42 * min,
    },
    {
      id: "app-3", name: "Amit Das", role: "waiter", phone: "+91 91230 98765",
      email: "amit.das@example.com", status: "PENDING", docName: "voter-amit.pdf",
      appliedAt: now - 65 * min,
    },
  ];
}

export function seedMenu(): MenuItem[] {
  return [
    {
      id: "m-paneer-tikka", name: "Paneer tikka", description: "Smoky cottage cheese cubes, marinated in yoghurt and house spices.",
      category: "Starters", price: 230, diet: "VEG", available: true, spice: 1, prepMinutes: 18,
      allergens: ["Dairy"], hue: "amber", popular: true, imageCaption: "Fresh from the tandoor",
      variants: [
        { id: "v-half", label: "Half", priceDelta: 130, isFullPrice: true },
        { id: "v-full", label: "Full", priceDelta: 230, isFullPrice: true },
      ],
      addOns: [{ id: "a-cheese", label: "Extra cheese", price: 30 }, { id: "a-mint", label: "Mint chutney", price: 20 }],
    },
    {
      id: "m-veg-biryani", name: "Veg biryani", description: "Fragrant rice with seasonal vegetables.",
      category: "Main course", price: 260, diet: "VEG", available: true, spice: 1, prepMinutes: 25,
      allergens: ["Dairy", "Nuts"], hue: "green", popular: true, imageCaption: "Slow-dum cooked",
      variants: [], addOns: [{ id: "a-raita", label: "Extra raita", price: 40 }],
    },
    {
      id: "m-chicken-curry", name: "Chicken curry", description: "Slow-cooked curry with house spices.",
      category: "Main course", price: 320, diet: "NON_VEG", available: true, spice: 2, prepMinutes: 28,
      allergens: ["Dairy"], hue: "red", popular: true, imageCaption: "House special masala",
      variants: [], addOns: [{ id: "a-rice", label: "Steamed rice", price: 90 }],
    },
    {
      id: "m-butter-naan", name: "Butter naan", description: "Soft tandoor-baked bread.",
      category: "Breads", price: 45, diet: "VEG", available: true, spice: 0, prepMinutes: 8,
      allergens: ["Gluten", "Dairy"], hue: "blue", imageCaption: "Straight from the tandoor",
      variants: [], addOns: [],
    },
    {
      id: "m-tandoori-roti", name: "Tandoori roti", description: "Whole-wheat roti from the clay oven.",
      category: "Breads", price: 30, diet: "VEG", available: true, spice: 0, prepMinutes: 8,
      allergens: ["Gluten"], hue: "blue", imageCaption: "Wholesome and warm",
      variants: [], addOns: [],
    },
    {
      id: "m-dal-makhani", name: "Dal makhani", description: "Black lentils simmered overnight with butter.",
      category: "Main course", price: 240, diet: "VEG", available: true, spice: 1, prepMinutes: 20,
      allergens: ["Dairy"], hue: "purple", imageCaption: "Overnight slow-cooked",
      variants: [], addOns: [],
    },
    {
      id: "m-masala-chaas", name: "Masala chaas", description: "Chilled spiced buttermilk.",
      category: "Drinks", price: 50, diet: "VEG", available: false, spice: 0, prepMinutes: 4,
      allergens: ["Dairy"], hue: "purple", imageCaption: "Served chilled",
      variants: [], addOns: [],
    },
    {
      id: "m-filter-coffee", name: "Filter coffee", description: "South Indian style strong coffee.",
      category: "Drinks", price: 60, diet: "VEG", available: true, spice: 0, prepMinutes: 6,
      allergens: ["Dairy"], hue: "orange", imageCaption: "Frothy and hot",
      variants: [], addOns: [],
    },
    {
      id: "m-gulab-jamun", name: "Gulab jamun", description: "Warm sweet dumplings in cardamom syrup.",
      category: "Desserts", price: 90, diet: "VEG", available: true, spice: 0, prepMinutes: 5,
      allergens: ["Dairy", "Gluten"], hue: "amber", imageCaption: "Served warm",
      variants: [], addOns: [{ id: "a-icecream", label: "Vanilla ice cream", price: 50 }],
    },
    {
      id: "m-paneer-roll", name: "Paneer roll", description: "Grilled paneer wrapped in a flaky paratha.",
      category: "Starters", price: 180, diet: "VEG", available: true, spice: 1, prepMinutes: 14,
      allergens: ["Gluten", "Dairy"], hue: "green", imageCaption: "Grilled to order",
      variants: [], addOns: [],
    },
    {
      id: "m-masala-dosa", name: "Masala dosa", description: "Crispy rice crepe with potato filling.",
      category: "Main course", price: 190, diet: "VEG", available: true, spice: 1, prepMinutes: 15,
      allergens: [], hue: "amber", imageCaption: "Crispy golden dosa",
      variants: [], addOns: [],
    },
    {
      id: "m-jeera-rice", name: "Jeera rice", description: "Basmati rice tempered with cumin.",
      category: "Main course", price: 120, diet: "VEG", available: true, spice: 0, prepMinutes: 12,
      allergens: ["Dairy"], hue: "orange", imageCaption: "Fluffy and fragrant",
      variants: [], addOns: [],
    },
  ];
}

function mkItem(o: Partial<OrderItem> & { name: string; qty: number; unitPrice: number }): OrderItem {
  return {
    id: o.id ?? Math.random().toString(36).slice(2, 9),
    menuItemId: o.menuItemId ?? "m-x",
    name: o.name,
    qty: o.qty,
    unitPrice: o.unitPrice,
    variantLabel: o.variantLabel,
    spice: o.spice,
    addOnLabels: o.addOnLabels ?? [],
    note: o.note,
    status: o.status ?? "NEW",
  };
}

export function seedOrders(): CustomerOrder[] {
  return [
    {
      id: 1038, tableId: "T03", waiterName: "Meera", status: "PREPARING",
      receivedAt: now - 12 * min, startedAt: now - 8 * min, estMinutes: 12, batch: 1,
      items: [
        mkItem({ menuItemId: "m-chicken-curry", name: "Chicken curry", qty: 2, unitPrice: 320, status: "PREPARING" }),
        mkItem({ menuItemId: "m-tandoori-roti", name: "Tandoori roti", qty: 3, unitPrice: 30, status: "PREPARING" }),
      ],
    },
    {
      id: 1039, tableId: "T11", waiterName: "Kabir", status: "PREPARING",
      receivedAt: now - 9 * min, startedAt: now - 5 * min, estMinutes: 7, batch: 1,
      items: [
        mkItem({ menuItemId: "m-dal-makhani", name: "Dal makhani", qty: 1, unitPrice: 240, status: "PREPARING" }),
        mkItem({ menuItemId: "m-jeera-rice", name: "Jeera rice", qty: 2, unitPrice: 120, status: "PREPARING" }),
      ],
    },
    {
      id: 1035, tableId: "T02", waiterName: "Riya", status: "READY",
      receivedAt: now - 16 * min, startedAt: now - 12 * min, readyAt: now - 1 * min, estMinutes: 15, batch: 1,
      items: [
        mkItem({ menuItemId: "m-masala-dosa", name: "Masala dosa", qty: 1, unitPrice: 190, status: "READY" }),
        mkItem({ menuItemId: "m-filter-coffee", name: "Filter coffee", qty: 2, unitPrice: 60, status: "READY" }),
      ],
    },
    {
      id: 1036, tableId: "T06", waiterName: "Aman", status: "READY",
      receivedAt: now - 18 * min, startedAt: now - 14 * min, readyAt: now - 3 * min, estMinutes: 15, batch: 1,
      items: [mkItem({ menuItemId: "m-paneer-roll", name: "Paneer roll", qty: 2, unitPrice: 180, status: "READY" })],
    },
    {
      id: 1040, tableId: "T08", waiterName: "Riya", status: "SERVED",
      receivedAt: now - 30 * min, startedAt: now - 26 * min, readyAt: now - 12 * min, servedAt: now - 8 * min,
      estMinutes: 18, batch: 1,
      items: [
        mkItem({ menuItemId: "m-butter-naan", name: "Butter naan", qty: 1, unitPrice: 45, status: "SERVED" }),
        mkItem({ menuItemId: "m-masala-chaas", name: "Masala chaas", qty: 1, unitPrice: 50, status: "SERVED" }),
      ],
    },
    {
      id: 1041, tableId: "T17", waiterName: "Arjun", status: "SERVED",
      receivedAt: now - 34 * min, servedAt: now - 10 * min, estMinutes: 20, batch: 1,
      items: [mkItem({ menuItemId: "m-gulab-jamun", name: "Gulab jamun", qty: 3, unitPrice: 90, status: "SERVED" })],
    },
  ];
}

export function seedRequests(): ServiceRequest[] {
  return [
    { id: "req-1", tableId: "T08", type: "WAITER_CALL", message: "Guest called for help", at: now - 2 * min, status: "OPEN" },
    { id: "req-2", tableId: "T08", type: "CUTLERY", message: "Guest asked for extra cutlery", at: now - 6 * min, status: "OPEN" },
    { id: "req-3", tableId: "T11", type: "WATER", message: "Guest asked for water", at: now - 9 * min, status: "ACKNOWLEDGED" },
    { id: "req-4", tableId: "T03", type: "WAITER_CALL", message: "Guest called for help", at: now - 15 * min, status: "RESOLVED" },
  ];
}

export function seedBills(): Bill[] {
  return [
    {
      id: "BILL-1044", tableId: "T12", subtotal: 800, gst: 40, total: 840, status: "PAID",
      method: "Cash", requestedAt: now - 40 * min, paidAt: now - 38 * min,
      lines: [{ name: "Veg biryani", qty: 2, amount: 520 }, { name: "Gulab jamun", qty: 2, amount: 180 }, { name: "Filter coffee", qty: 2, amount: 120 }],
    },
    {
      id: "BILL-1045", tableId: "T19", subtotal: 1190, gst: 60, total: 1250, status: "PAID",
      method: "Card", requestedAt: now - 30 * min, paidAt: now - 28 * min,
      lines: [{ name: "Chicken curry", qty: 2, amount: 640 }, { name: "Butter naan", qty: 4, amount: 180 }, { name: "Paneer tikka", qty: 2, amount: 260 }, { name: "Masala chaas", qty: 2, amount: 100 }],
    },
    {
      id: "BILL-1046", tableId: "T20", subtotal: 514, gst: 26, total: 540, status: "PAID",
      method: "UPI", requestedAt: now - 25 * min, paidAt: now - 23 * min,
      lines: [{ name: "Masala dosa", qty: 2, amount: 380 }, { name: "Filter coffee", qty: 2, amount: 120 }],
    },
  ];
}

export function seedPayments(): Payment[] {
  return [
    { id: "pay-1", billId: "BILL-1044", tableId: "T12", method: "Cash", amount: 840, status: "PAID", at: now - 38 * min },
    { id: "pay-2", billId: "BILL-1045", tableId: "T19", method: "Card", amount: 1250, status: "PAID", at: now - 28 * min },
    { id: "pay-3", billId: "BILL-1046", tableId: "T20", method: "UPI", amount: 540, status: "PAID", at: now - 23 * min },
    { id: "pay-4", billId: "BILL-1040", tableId: "T08", method: "UPI", amount: 620, status: "PENDING", at: now - 5 * min },
  ];
}

export function seedActivity(): Activity[] {
  return [
    { id: "act-1", kind: "NEW_ORDER", title: "New order received", detail: "Table 08 · 2 items", at: now - 2 * min },
    { id: "act-2", kind: "BILL_REQUEST", title: "A guest asked for the bill", detail: "Table 12 · ₹840 total", at: now - 3 * min },
    { id: "act-3", kind: "WAITER_CALL", title: "Waiter needed at a table", detail: "Table 04 · Not yet acknowledged", at: now - 5 * min },
    { id: "act-4", kind: "PAYMENT", title: "Payment received", detail: "Table 06 · UPI · ₹1,250", at: now - 8 * min },
  ];
}

export function seedWeeklySales(): WeeklySalesPoint[] {
  return [
    { day: "Tue", value: 21400 },
    { day: "Wed", value: 26800 },
    { day: "Thu", value: 23100 },
    { day: "Fri", value: 30450 },
    { day: "Sat", value: 28900 },
    { day: "Sun", value: 33200 },
    { day: "Mon", value: 20650 },
  ];
}
