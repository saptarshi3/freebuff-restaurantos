import { useNavigate } from "react-router-dom";
import { MobileShell, WaiterBottomNav } from "@/layouts/MobileShell";
import { useStore } from "@/store/useStore";
import { timeOfDayGreeting, timeAgo } from "@/utils/format";

export default function WaiterHome() {
  const s = useStore();
  const nav = useNavigate();
  const me = s.users.find((u) => u.id === "u-riya")!;
  const myTables = s.tables.filter((t) => t.waiterId === me.id);
  const myRequests = s.requests.filter(
    (r) => r.status !== "RESOLVED" && myTables.some((t) => t.id === r.tableId)
  );
  const calls = myRequests.filter((r) => r.type === "WAITER_CALL");
  const attention = myTables.filter((t) => ["PAYMENT_PENDING", "NEEDS_CLEANING"].includes(t.status)).length;

  return (
    <MobileShell bottomNav={<WaiterBottomNav />}>
      {/* hero */}
      <div className="-mx-6 bg-brand-hero px-6 pb-6 pt-2 text-white">
        <h1 className="text-3xl font-extrabold">{timeOfDayGreeting()}, {me.name.split(" ")[0]}</h1>
        <p className="mt-1 text-sm text-brand-100">Here are your tables and tasks for this shift.</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="chip bg-brand-600 text-white">DINNER SHIFT</span>
          <span className="text-sm font-bold">{myRequests.length} new requests</span>
        </div>
      </div>

      {/* stats */}
      <div className="-mx-2 mt-4 grid grid-cols-3 gap-2">
        <div className="rounded-2xl bg-gray-50 p-4">
          <div className="text-3xl font-extrabold text-brand-800">{myTables.length}</div>
          <div className="text-xs text-ink-500">Your tables</div>
        </div>
        <div className="rounded-2xl bg-gray-50 p-4">
          <div className="text-3xl font-extrabold text-amber-600">{attention}</div>
          <div className="text-xs text-ink-500">Need attention</div>
        </div>
        <div className="rounded-2xl bg-gray-50 p-4">
          <div className="text-3xl font-extrabold text-brand-800">{calls.length}</div>
          <div className="text-xs text-ink-500">New call</div>
        </div>
      </div>

      {/* needs attention */}
      <div className="mt-7 flex items-center justify-between">
        <h2 className="text-xl font-extrabold">Needs your attention</h2>
        {myRequests.length > 0 && <span className="chip-amber">{myRequests.length} new</span>}
      </div>
      <div className="mt-3 flex flex-col gap-3">
        {myRequests.slice(0, 3).map((r) => (
          <button
            key={r.id}
            onClick={() => nav(`/waiter/tables/${r.tableId}`)}
            className="rounded-2xl bg-amber-50 p-4 text-left"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-xl font-extrabold text-amber-600">!</div>
              <div>
                <div className="font-bold">{r.message}</div>
                <div className="text-sm text-ink-500">Table {r.tableId} · {timeAgo(r.at)}</div>
              </div>
            </div>
            <div className="mt-2 text-right text-sm font-bold text-amber-700">Open →</div>
          </button>
        ))}
        {myRequests.length === 0 && (
          <div className="rounded-2xl bg-gray-50 p-4 text-sm text-ink-500">All caught up 🎉 No open requests at your tables.</div>
        )}
      </div>

      {/* tables */}
      <h2 className="mt-7 text-xl font-extrabold">Your tables</h2>
      <div className="mt-3 flex flex-col gap-3 pb-4">
        {myTables.map((t) => (
          <button
            key={t.id}
            onClick={() => nav(`/waiter/tables/${t.id}`)}
            className="rounded-2xl border border-gray-100 bg-white p-4 text-left shadow-card transition active:scale-[0.99]"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-extrabold">{t.id}</div>
                <div className="text-sm text-ink-500">
                  {t.guests ?? 0} guests · {orderState(t.id)}
                </div>
                <div className="mt-2">{waiterChip(t.id)}</div>
              </div>
              <span className="text-xl text-ink-400">→</span>
            </div>
          </button>
        ))}
        {myTables.length === 0 && (
          <div className="rounded-2xl bg-gray-50 p-4 text-sm text-ink-500">No tables assigned yet. The owner assigns tables from the floor map.</div>
        )}
      </div>
    </MobileShell>
  );
}

function orderState(tableId: string): string {
  const s = useStore.getState();
  const orders = s.orders.filter((o) => o.tableId === tableId);
  if (!orders.length) return "Browsing menu";
  if (orders.some((o) => o.status === "READY")) return "Ready to serve";
  if (orders.some((o) => o.status === "PREPARING" || o.status === "NEW")) return "Order preparing";
  return "Served";
}

function waiterChip(tableId: string) {
  const status = useStore.getState().tableById(tableId)?.status;
  const map: Record<string, string> = {
    OCCUPIED: "chip-red", PAYMENT_PENDING: "chip-purple", NEEDS_CLEANING: "chip-amber",
    BROWSING: "chip-blue", FREE: "chip-green", RESERVED: "chip-orange", OUT_OF_SERVICE: "chip bg-gray-100 text-gray-500",
  };
  const label: Record<string, string> = {
    OCCUPIED: "Needs attention", PAYMENT_PENDING: "Bill due", NEEDS_CLEANING: "Needs cleaning",
    BROWSING: "Browsing", FREE: "Ready", RESERVED: "Reserved", OUT_OF_SERVICE: "Out of service",
  };
  if (!status) return null;
  return <span className={map[status]}>{label[status]}</span>;
}
