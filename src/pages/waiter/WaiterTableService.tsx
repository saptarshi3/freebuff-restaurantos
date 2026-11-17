import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { MobileShell, MobileBackLink } from "@/layouts/MobileShell";
import { useStore } from "@/store/useStore";
import { rupee, minAgo, ORDER_LABEL } from "@/utils/format";
import { ORDER_CHIP, STATUS_CHIP_CLASS } from "@/utils/format";
import type { OrderItem } from "@/types";

type Tab = "Order" | "Service" | "Bill";

export default function WaiterTableService() {
  const { tableId = "" } = useParams();
  const s = useStore();
  const nav = useNavigate();
  const [tab, setTab] = useState<Tab>("Order");
  const [addOpen, setAddOpen] = useState(false);
  const table = s.tableById(tableId);
  const orders = s.ordersForTable(tableId);
  const items = orders.flatMap((o) => o.items.map((i) => ({ ...i, orderId: o.id })));
  const batchCount = new Set(orders.map((o) => o.batch)).size;
  const requests = s.requestsForTable(tableId).filter((r) => r.status !== "RESOLVED");
  const bill = s.billForTable(tableId);
  const canFree = table?.status === "NEEDS_CLEANING" || table?.status === "BROWSING";

  if (!table) {
    return (
      <MobileShell>
        <MobileBackLink to="/waiter/home" label="My tables" />
        <div className="mt-10 rounded-2xl bg-gray-50 p-6 text-center text-ink-500">Table not found.</div>
      </MobileShell>
    );
  }

  const addQuickItem = (menuItemId: string) => {
    const mi = s.menu.find((m) => m.id === menuItemId)!;
    s.addToCart(tableId, {
      menuItemId, qty: 1, unitPrice: mi.price, addOnIds: [], addOnLabels: [], addOnTotal: 0,
    });
    s.createOrderBatch(tableId, s.waiterName("u-riya"));
    setAddOpen(false);
  };

  return (
    <MobileShell>
      <MobileBackLink to="/waiter/home" label="My tables" />
      <h1 className="text-4xl font-extrabold">Table {table.id}</h1>
      <div className="mt-3">
        <span className={STATUS_CHIP_CLASS[table.status]}>
          {table.status === "OCCUPIED" && table.guests ? `SEATED · ${table.guests} GUESTS` : table.status}
        </span>
      </div>
      <p className="mt-2 text-sm text-ink-500">Assigned to you · {table.seatedAt ? minAgo(table.seatedAt) : "—"}</p>

      {/* tabs */}
      <div className="mt-5 flex rounded-2xl bg-gray-100 p-1.5">
        {(["Order", "Service", "Bill"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 rounded-xl py-2.5 text-sm font-bold transition ${
              tab === t ? "bg-white text-brand-800 shadow" : "text-ink-500"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "Order" && (
        <div className="mt-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold">Guest's order</h2>
            <span className="chip-blue">{batchCount} batches</span>
          </div>
          <div className="mt-3 divide-y divide-gray-100">
            {items.length === 0 && <p className="py-4 text-sm text-ink-500">No orders yet at this table.</p>}
            {items.map((i) => (
              <div key={i.orderId + i.id} className="py-3.5">
                <div className="flex justify-between">
                  <span className="font-bold">{i.qty} × {i.name}</span>
                  <span className="font-semibold">{rupee(i.unitPrice * i.qty)}</span>
                </div>
                <div className="mt-2"><span className={ORDER_CHIP[i.status]}>{ORDER_LABEL[i.status]}</span></div>
                {i.note && <div className="mt-1 text-xs italic text-amber-700">“{i.note}”</div>}
              </div>
            ))}
          </div>
          <button className="btn-primary mt-4 w-full py-4 text-base" onClick={() => setAddOpen(true)}>
            Add items for the guest
          </button>
        </div>
      )}

      {tab === "Service" && (
        <div className="mt-6">
          <h2 className="text-xl font-extrabold">Service requests</h2>
          <div className="mt-3 flex flex-col gap-3">
            {requests.map((r) => (
              <div key={r.id} className="rounded-2xl bg-amber-50 p-4">
                <div className="font-bold">{r.message}</div>
                <div className="mt-1 text-sm text-ink-500">Table {r.tableId} · {minAgo(r.at)}</div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {r.status === "OPEN" && (
                    <button className="btn-outline py-2 text-xs" onClick={() => s.acknowledgeRequest(r.id)}>
                      Acknowledge
                    </button>
                  )}
                  <button
                    className={`${r.status === "OPEN" ? "" : "col-span-2"} btn-primary py-2 text-xs`}
                    onClick={() => s.resolveRequest(r.id)}
                  >
                    Mark resolved
                  </button>
                </div>
              </div>
            ))}
            {requests.length === 0 && (
              <div className="rounded-2xl bg-gray-50 p-4 text-sm text-ink-500">No open requests for this table.</div>
            )}
          </div>
        </div>
      )}

      {tab === "Bill" && (
        <div className="mt-6">
          <h2 className="text-xl font-extrabold">Bill</h2>
          {bill ? (
            <div className="mt-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-card">
              <div className="flex items-center justify-between">
                <div className="font-bold">{bill.id}</div>
                <span className={bill.status === "PAID" ? "chip-green" : "chip-purple"}>{bill.status}</span>
              </div>
              <div className="mt-3 divide-y divide-gray-50 text-sm">
                {bill.lines.map((l) => (
                  <div key={l.name} className="flex justify-between py-1.5">
                    <span>{l.qty} × {l.name}</span>
                    <span>{rupee(l.amount)}</span>
                  </div>
                ))}
                <div className="flex justify-between py-2 text-base font-extrabold">
                  <span>Total</span>
                  <span>{rupee(bill.total)}</span>
                </div>
              </div>
              {bill.status === "PAID" && bill.method && (
                <p className="mt-2 text-sm text-ink-500">Paid via {bill.method}</p>
              )}
            </div>
          ) : (
            <div className="mt-3 rounded-2xl bg-gray-50 p-4 text-sm text-ink-500">
              The bill hasn't been requested yet. Guests can request it from their order screen, or you can
              create one from the owner floor map.
            </div>
          )}
        </div>
      )}

      {/* finish this table */}
      <div className="mt-8 pb-6">
        <h2 className="text-xl font-extrabold">Finish this table</h2>
        <div className="mt-3 rounded-2xl bg-gray-50 p-4 text-sm text-ink-500">
          Mark the bill as paid, clean the table, then free it for the next guests.
        </div>
        {table.status === "PAYMENT_PENDING" && (
          <button
            className="btn-outline mt-3 w-full"
            onClick={() => {
              s.completeDemoPayment(tableId, "Cash");
              nav(0);
            }}
          >
            Mark bill paid at counter (cash)
          </button>
        )}
        <button
          className="btn-primary mt-3 w-full"
          disabled={!canFree}
          onClick={() => {
            if (table.status === "NEEDS_CLEANING") s.markTableCleaned(tableId);
            else if (table.status === "BROWSING") s.freeTable(tableId);
            nav("/waiter/home");
          }}
        >
          {table.status === "NEEDS_CLEANING"
            ? "Mark cleaned & free table"
            : table.status === "BROWSING"
              ? "Free browsing table"
              : "Free table after payment + cleaning"}
        </button>
      </div>

      {/* add items modal */}
      {addOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setAddOpen(false)} />
          <div className="relative z-10 max-h-[70vh] w-full max-w-[430px] overflow-y-auto rounded-t-3xl bg-white p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-extrabold">Add items — Table {tableId}</h3>
              <button onClick={() => setAddOpen(false)} className="text-ink-500">✕</button>
            </div>
            <div className="flex flex-col gap-2">
              {s.menu.filter((m) => m.available).map((m) => (
                <button
                  key={m.id}
                  className="flex items-center justify-between rounded-xl border border-gray-100 p-3 text-left hover:bg-gray-50"
                  onClick={() => addQuickItem(m.id)}
                >
                  <div>
                    <div className="font-bold">{m.name}</div>
                    <div className="text-xs text-ink-500">{m.category}</div>
                  </div>
                  <span className="font-bold text-brand-700">{rupee(m.price)}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </MobileShell>
  );
}

export type { OrderItem };
