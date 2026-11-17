import { Link, useParams } from "react-router-dom";
import { MobileShell, MobileBackLink } from "@/layouts/MobileShell";
import { EmptyState } from "@/components/common/ui";
import { useStore } from "@/store/useStore";
import { rupee } from "@/utils/format";
import type { OrderStatus } from "@/types";

const STEPS: Array<{ key: OrderStatus; title: string; sub: string }> = [
  { key: "NEW", title: "Order received", sub: "We've sent your order to the kitchen" },
  { key: "PREPARING", title: "Being prepared", sub: "The kitchen is preparing your food" },
  { key: "READY", title: "Ready to serve", sub: "We'll let you know when it's ready" },
  { key: "SERVED", title: "Served", sub: "Enjoy your meal!" },
];
const RANK: Record<OrderStatus, number> = { NEW: 1, PREPARING: 2, READY: 3, SERVED: 4 };

export default function GuestOrders() {
  const { tableCode = "T08" } = useParams();
  const s = useStore();
  const orders = s.ordersForTable(tableCode);
  const latest = orders[0];
  const locked = s.orderingLocked(tableCode);

  if (!latest) {
    return (
      <MobileShell>
        <MobileBackLink to={`/guest/t/${tableCode}`} label="Menu" />
        <EmptyState title="No orders yet" note="Your order confirmations and live status appear here." />
        <Link to={`/guest/t/${tableCode}`} className="btn-primary mt-6 w-full">Browse the menu</Link>
      </MobileShell>
    );
  }

  const rank = RANK[latest.status];
  const pendingBill = s.billForTable(tableCode)?.status === "PENDING";

  return (
    <MobileShell>
      <MobileBackLink to={`/guest/t/${tableCode}`} label="Menu" />
      {/* confirmation header */}
      <div className="mt-2 flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-2xl text-brand-700">✓</div>
        <div>
          <h1 className="text-3xl font-extrabold">
            {rank >= 3 ? (rank === 4 ? "Served!" : "Ready to serve!") : "Order received!"}
          </h1>
          <p className="text-ink-500">Order #{latest.id} · Table {tableCode.replace("T", "0")}</p>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between rounded-2xl bg-brand-50 p-5">
        <div>
          <div className="text-sm font-semibold text-brand-900">Estimated ready in</div>
          <div className="mt-1 text-3xl font-extrabold text-brand-800">{latest.estMinutes}–{latest.estMinutes + 4} min</div>
        </div>
        <div className="max-w-[160px] text-sm text-brand-800">We'll update you as the kitchen works.</div>
      </div>

      {/* progress */}
      <h2 className="mt-7 text-xl font-extrabold">Order progress</h2>
      <div className="mt-4">
        {STEPS.map((st, idx) => {
          const done = RANK[st.key] <= rank;
          const isLast = idx === STEPS.length - 1;
          return (
            <div key={st.key} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ${
                    done ? "bg-brand-700 text-white" : "bg-gray-100 text-ink-400"
                  }`}
                >
                  {done ? "✓" : idx + 1}
                </div>
                {!isLast && <div className={`w-0.5 flex-1 ${done ? "bg-brand-200" : "bg-gray-100"}`} style={{ minHeight: 36 }} />}
              </div>
              <div className={isLast ? "pb-2" : "pb-6"}>
                <div className={`font-bold ${done ? "" : "text-ink-400"}`}>{st.title}</div>
                <div className="text-sm text-ink-500">{st.sub}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* items of latest order */}
      <div className="mt-2 rounded-2xl border border-gray-100 bg-white p-4 text-sm shadow-card">
        {latest.items.map((i) => (
          <div key={i.id} className="flex justify-between py-1.5">
            <span>{i.qty} × {i.name}</span>
            <span className="font-semibold">{rupee(i.unitPrice * i.qty)}</span>
          </div>
        ))}
      </div>

      {/* actions */}
      <div className="mt-6 flex flex-col gap-3 pb-6">
        <button
          className="rounded-2xl border border-gray-200 bg-white p-4 text-left font-bold shadow-card"
          onClick={() => s.createServiceRequest(tableCode, "WAITER_CALL", "Guest called for help")}
        >
          🛎️ Call a waiter
        </button>
        <button
          className="rounded-2xl bg-brand-50 p-4 text-left font-bold text-brand-800"
          onClick={() => s.requestTableBill(tableCode)}
          disabled={pendingBill}
        >
          {pendingBill ? "Bill requested — awaiting payment" : "Request my bill"}
        </button>
        <p className="text-center text-xs text-ink-400">
          Once you request the bill, new orders are paused until payment.
        </p>
        <Link to={`/guest/t/${tableCode}/bill`} className="btn-primary w-full py-4 text-base">
          View bill & pay
        </Link>
        <p className="text-center text-xs text-ink-400">UPI · Card · Pay at counter</p>
      </div>
    </MobileShell>
  );
}
