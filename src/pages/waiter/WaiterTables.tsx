import { useNavigate } from "react-router-dom";
import { MobileShell, MobileBackLink, WaiterBottomNav } from "@/layouts/MobileShell";
import { StatusChip } from "@/components/common/ui";
import { useStore } from "@/store/useStore";

export default function WaiterTables() {
  const s = useStore();
  const nav = useNavigate();
  const myTables = s.tables.filter((t) => t.waiterId === "u-riya");
  const others = s.tables.filter((t) => t.waiterId !== "u-riya" && t.status !== "FREE");

  return (
    <MobileShell bottomNav={<WaiterBottomNav />}>
      <MobileBackLink to="/waiter/home" label="Home" />
      <h1 className="text-3xl font-extrabold">My tables</h1>
      <div className="mt-4 flex flex-col gap-3">
        {myTables.map((t) => (
          <button
            key={t.id}
            onClick={() => nav(`/waiter/tables/${t.id}`)}
            className="flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-4 text-left shadow-card"
          >
            <div>
              <div className="text-xl font-extrabold">{t.id}</div>
              <div className="text-sm text-ink-500">{t.guests ?? 0} guests</div>
            </div>
            <StatusChip status={t.status} />
          </button>
        ))}
        {myTables.length === 0 && <p className="text-sm text-ink-500">No tables assigned yet.</p>}
      </div>

      <h2 className="mt-8 text-lg font-extrabold text-ink-500">Other active tables</h2>
      <div className="mt-3 flex flex-col gap-3 pb-4">
        {others.map((t) => (
          <div key={t.id} className="flex items-center justify-between rounded-2xl bg-gray-50 p-4">
            <div>
              <div className="text-lg font-bold">{t.id}</div>
              <div className="text-sm text-ink-500">{t.waiterId ? s.waiterName(t.waiterId) : "—"}</div>
            </div>
            <StatusChip status={t.status} />
          </div>
        ))}
      </div>
    </MobileShell>
  );
}
