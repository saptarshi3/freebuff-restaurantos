import { useState } from "react";
import { PageHeader, Modal, EmptyState } from "@/components/common/ui";
import { useStore } from "@/store/useStore";
import { rupee, rupee2, timeAgo, GST_RATE } from "@/utils/format";
import type { PaymentMethod } from "@/types";

export default function Billing() {
  const s = useStore();
  const [paying, setPaying] = useState<string | null>(null);
  const [method, setMethod] = useState<PaymentMethod>("UPI");
  const bills = [...s.bills].sort((a, b) => b.requestedAt - a.requestedAt);
  const outstanding = bills.filter((b) => b.status === "PENDING");

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader title="Billing" subtitle="Bills for every table — collect pending payments at the counter." />

      {outstanding.length > 0 && (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {outstanding.map((b) => (
            <div key={b.id} className="card border border-purple-100 bg-purple-50/40 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-extrabold">{b.id} · Table {b.tableId}</div>
                  <div className="text-sm text-ink-500">Requested {timeAgo(b.requestedAt)}</div>
                </div>
                <span className="chip-purple">Pending</span>
              </div>
              <div className="mt-3 divide-y divide-gray-100 text-sm">
                {b.lines.map((l) => (
                  <div key={l.name} className="flex justify-between py-1.5">
                    <span>{l.qty} × {l.name}</span>
                    <span className="font-semibold">{rupee(l.amount)}</span>
                  </div>
                ))}
                <div className="flex justify-between py-1.5 text-ink-500">
                  <span>GST ({Math.round(GST_RATE * 100)}%)</span>
                  <span>{rupee2(b.gst)}</span>
                </div>
                <div className="flex justify-between py-2 font-extrabold">
                  <span>Total</span>
                  <span>{rupee2(b.total)}</span>
                </div>
              </div>
              <button className="btn-primary mt-2 w-full" onClick={() => setPaying(b.id)}>
                Collect payment
              </button>
            </div>
          ))}
        </div>
      )}
      {outstanding.length === 0 && (
        <div className="mt-6">
          <EmptyState icon="✅" title="No pending bills" note="When guests request their bill it appears here for collection." />
        </div>
      )}

      <h2 className="mt-8 text-xl font-bold">Bill ledger</h2>
      <div className="card mt-4 overflow-x-auto p-6">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="text-left text-xs font-bold uppercase tracking-wide text-ink-400">
              <th className="pb-3">Bill</th>
              <th className="pb-3">Table</th>
              <th className="pb-3">Items</th>
              <th className="pb-3">Subtotal</th>
              <th className="pb-3">GST</th>
              <th className="pb-3">Total</th>
              <th className="pb-3">Method</th>
              <th className="pb-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {bills.map((b) => (
              <tr key={b.id}>
                <td className="py-3 font-bold">{b.id}</td>
                <td className="py-3">{b.tableId}</td>
                <td className="py-3 text-ink-500">{b.lines.reduce((a, l) => a + l.qty, 0)}</td>
                <td className="py-3">{rupee(b.subtotal)}</td>
                <td className="py-3">{rupee(b.gst)}</td>
                <td className="py-3 font-bold">{rupee2(b.total)}</td>
                <td className="py-3">{b.method ?? "—"}</td>
                <td className="py-3">
                  <span className={b.status === "PAID" ? "chip-green" : "chip-purple"}>{b.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={!!paying} onClose={() => setPaying(null)} title="Collect payment">
        <div className="flex flex-col gap-2">
          {(["UPI", "Cash", "Card", "Split"] as PaymentMethod[]).map((m) => (
            <button
              key={m}
              onClick={() => setMethod(m)}
              className={`rounded-xl border px-4 py-3 text-left font-semibold transition ${
                method === m ? "border-brand-700 bg-brand-50 text-brand-800" : "border-gray-200 hover:bg-gray-50"
              }`}
            >
              {m} {m === "Split" && <span className="text-xs font-normal text-ink-500">— split across methods (simulated)</span>}
            </button>
          ))}
        </div>
        <button
          className="btn-primary mt-5 w-full"
          onClick={() => {
            if (paying) s.completeDemoPayment(s.bills.find((b) => b.id === paying)!.tableId, method);
            setPaying(null);
          }}
        >
          Mark paid · simulated
        </button>
      </Modal>
    </div>
  );
}
