import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, IndianRupee, MessageSquare, ReceiptText, Sparkles } from "lucide-react";
import { PageHeader, SectionCard, StatusChip, Modal, HUE_BG } from "@/components/common/ui";
import { useStore } from "@/store/useStore";
import { rupee, minAgo, STATUS_TILE } from "@/utils/format";
import type { DiningTable } from "@/types";

const LEGEND: Array<{ label: string; cls: string }> = [
  { label: "Ready", cls: "chip-green" },
  { label: "Seated", cls: "chip-red" },
  { label: "Bill due", cls: "chip-purple" },
  { label: "Cleaning", cls: "chip-amber" },
];

export default function Floor() {
  const s = useStore();
  const nav = useNavigate();
  const [selectedId, setSelectedId] = useState<string | null>("T08");
  const [seatOpen, setSeatOpen] = useState(false);
  const [seatGuests, setSeatGuests] = useState(2);
  const [seatWaiterId, setSeatWaiterId] = useState<string | null>(null);
  const [assignOpen, setAssignOpen] = useState(false);

  const selected = selectedId ? s.tableById(selectedId) : undefined;
  const ready = s.tables.filter((t) => t.status === "FREE").length;
  const needAttention = s.tables.filter((t) => ["PAYMENT_PENDING", "NEEDS_CLEANING"].includes(t.status)).length;

  const orders = selected ? s.ordersForTable(selected.id) : [];
  const lineItems = orders.flatMap((o) => o.items.map((i) => ({ ...i, orderId: o.id })));
  const total = lineItems.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);
  const bill = selected ? s.billForTable(selected.id) : undefined;

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Floor & tables"
        subtitle="See which tables are ready, busy, or need attention."
        action={
          <div className="flex items-center gap-3">
            <select className="input w-auto py-2.5">
              <option>Dinner shift</option>
              <option>Lunch shift</option>
            </select>
            <button className="btn-primary" onClick={() => s.addTable(4)}>
              <Plus className="h-4 w-4" /> Add table
            </button>
          </div>
        }
      />

      {/* mini stats */}
      <div className="mt-6 grid max-w-2xl gap-4 sm:grid-cols-3">
        <MiniStat value={s.tables.length} label="Total tables" />
        <MiniStat value={ready} label="Ready to seat" />
        <MiniStat value={needAttention} label="Need attention" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        {/* map */}
        <div className="card p-6 xl:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold">Main dining area</h2>
              <p className="text-sm text-ink-500">Tap a table to see its details</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {LEGEND.map((l) => (
                <span key={l.label} className={l.cls}>{l.label}</span>
              ))}
            </div>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5">
            {s.tables.map((t) => (
              <button
                key={t.id}
                onClick={() => setSelectedId(t.id)}
                className={`rounded-xl border p-3 text-left transition hover:shadow-md ${
                  STATUS_TILE[t.status]
                } ${selectedId === t.id ? "ring-2 ring-brand-700 ring-offset-2" : ""}`}
              >
                <div className="font-bold">{t.id}</div>
                <div className="mt-1.5"><StatusChip status={t.status} /></div>
                <div className="mt-1.5 text-xs text-ink-500">
                  {t.status === "OCCUPIED" && t.guests ? `${t.guests} guests` : `${t.seats} seats`}
                </div>
              </button>
            ))}
          </div>
          <p className="mt-5 text-xs text-ink-500">
            Tip: A QR scan is only a browsing hold. A table becomes occupied when a guest orders or a
            waiter seats them.
          </p>
        </div>

        {/* selected table panel */}
        <div className="card h-fit p-6">
          <div className="text-xs font-bold uppercase tracking-wide text-ink-400">Selected table</div>
          {selected ? (
            <>
              <h2 className="mt-1 text-3xl font-extrabold">{selected.id}</h2>
              <div className="mt-2">
                <span className={statusPill(selected)}>
                  {labelFor(selected)}
                </span>
              </div>
              <p className="mt-3 text-sm text-ink-500">{statusNote(selected)}</p>
              <div className="mt-4 grid grid-cols-2 gap-3 border-y border-gray-100 py-4 text-sm">
                <div>
                  <div className="text-ink-400">Assigned waiter</div>
                  <div className="font-bold">{selected.waiterId ? s.waiterName(selected.waiterId) : "—"}</div>
                </div>
                <div>
                  <div className="text-ink-400">Time at table</div>
                  <div className="font-bold">{selected.seatedAt ? minAgo(selected.seatedAt) : "—"}</div>
                </div>
              </div>

              <h3 className="mt-4 font-bold">Current order</h3>
              {lineItems.length ? (
                <div className="mt-2 divide-y divide-gray-100 text-sm">
                  {lineItems.map((i) => (
                    <div key={i.orderId + i.id} className="flex justify-between py-2">
                      <span>{i.qty} × {i.name}</span>
                      <span className="font-semibold">{rupee(i.unitPrice * i.qty)}</span>
                    </div>
                  ))}
                  <div className="flex justify-between bg-gray-50 px-3 py-2.5 font-bold">
                    <span>Current total</span>
                    <span>{rupee(total)}</span>
                  </div>
                </div>
              ) : (
                <p className="mt-2 text-sm text-ink-500">No orders yet at this table.</p>
              )}

              {bill && (
                <div className="mt-3 rounded-xl bg-purple-50 p-3 text-sm">
                  <div className="font-semibold text-purple-800">
                    Bill {bill.id} · {bill.status === "PAID" ? `Paid (${rupee(bill.total)})` : `Due ${rupee(bill.total)}`}
                  </div>
                </div>
              )}

              <div className="mt-4 grid grid-cols-2 gap-3">
                <button className="btn-primary" onClick={() => nav("/owner/orders")}>View order</button>
                <button className="btn-outline" onClick={() => setAssignOpen(true)}>Assign waiter</button>
                <button className="btn-outline col-span-2 bg-purple-50 text-purple-800 hover:bg-purple-100"
                  onClick={() => {
                    if (selected.status === "OCCUPIED") s.requestTableBill(selected.id);
                  }}
                  disabled={selected.status !== "OCCUPIED"}>
                  <IndianRupee className="h-4 w-4" /> Create bill
                </button>
              </div>
              <button
                className="btn-outline mt-3 w-full"
                onClick={() => setSeatOpen(true)}
                disabled={!["FREE", "BROWSING"].includes(selected.status)}
              >
                Seat guests
              </button>

              <div className="mt-4 rounded-xl bg-amber-50 p-4 text-sm">
                <div className="font-bold text-amber-700">When can I free this table?</div>
                <p className="mt-1 text-ink-700">
                  Only after the bill is paid and the table has been cleaned.
                </p>
                {selected.status === "NEEDS_CLEANING" && (
                  <button className="btn-primary mt-3 w-full" onClick={() => s.markTableCleaned(selected.id)}>
                    <Sparkles className="h-4 w-4" /> Mark cleaned → FREE
                  </button>
                )}
              </div>
            </>
          ) : (
            <p className="mt-2 text-sm text-ink-500">Select a table on the map to view details.</p>
          )}
        </div>
      </div>

      {/* seat modal */}
      <Modal open={seatOpen} onClose={() => setSeatOpen(false)} title={`Seat guests at ${selected?.id ?? ""}`}>
        <label className="text-sm font-semibold">Number of guests</label>
        <input
          type="number" min={1} max={selected?.seats ?? 4} value={seatGuests}
          onChange={(e) => setSeatGuests(Number(e.target.value))}
          className="input mt-2"
        />
        <label className="mt-4 block text-sm font-semibold">Assign waiter</label>
        <select className="input mt-2" onChange={(e) => setSeatWaiterId(e.target.value || null)} defaultValue={selected?.waiterId ?? ""}>
          <option value="">— Unassigned —</option>
          {s.activeStaff().filter((u) => u.role === "waiter").map((u) => (
            <option key={u.id} value={u.id}>{u.name}</option>
          ))}
        </select>
        <button
          className="btn-primary mt-5 w-full"
          onClick={() => {
            if (selected) s.seatGuests(selected.id, seatGuests, seatWaiterId ?? selected.waiterId);
            setSeatOpen(false);
          }}
        >
          Confirm & seat
        </button>
      </Modal>

      {/* assign modal */}
      <Modal open={assignOpen} onClose={() => setAssignOpen(false)} title={`Assign waiter to ${selected?.id ?? ""}`}>
        <div className="flex flex-col gap-2">
          {s.activeStaff().filter((u) => u.role === "waiter").map((u) => (
            <button
              key={u.id}
              className="btn-outline justify-start"
              onClick={() => {
                if (selected) s.assignWaiter(selected.id, u.id);
                setAssignOpen(false);
              }}
            >
              <MessageSquare className="h-4 w-4" /> {u.name}
            </button>
          ))}
        </div>
      </Modal>
    </div>
  );
}

function MiniStat({ value, label }: { value: number; label: string }) {
  return (
    <div className="card p-5">
      <div className="text-3xl font-extrabold">{value}</div>
      <div className="mt-1 text-sm text-ink-500">{label}</div>
    </div>
  );
}

function labelFor(t: DiningTable): string {
  if (t.status === "OCCUPIED" && t.guests) return `Seated · ${t.guests} guests`;
  const map: Record<string, string> = {
    FREE: "Ready to seat", BROWSING: "Browsing menu", PAYMENT_PENDING: "Bill due",
    NEEDS_CLEANING: "Needs cleaning", RESERVED: "Reserved", OUT_OF_SERVICE: "Out of service",
    OCCUPIED: "Seated",
  };
  return map[t.status];
}

function statusPill(t: DiningTable): string {
  const map: Record<string, string> = {
    OCCUPIED: "chip-red", FREE: "chip-green", BROWSING: "chip-blue",
    PAYMENT_PENDING: "chip-purple", NEEDS_CLEANING: "chip-amber",
    RESERVED: "chip-orange", OUT_OF_SERVICE: "chip bg-gray-100 text-gray-500",
  };
  return map[t.status];
}

function statusNote(t: DiningTable): string {
  const map: Record<string, string> = {
    OCCUPIED: "Guests have placed an order. This table is being served.",
    FREE: "Table is ready for the next guests.",
    BROWSING: "Guests scanned the QR and are browsing the menu.",
    PAYMENT_PENDING: "The bill was requested. Waiting for payment.",
    NEEDS_CLEANING: "Payment received. This table needs cleaning before the next guests.",
    RESERVED: "Held for a booking or walk-in.",
    OUT_OF_SERVICE: "Disabled by the owner.",
  };
  return map[t.status];
}
