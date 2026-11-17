import { MobileShell, MobileBackLink, WaiterBottomNav } from "@/layouts/MobileShell";
import { useStore } from "@/store/useStore";
import { minAgo } from "@/utils/format";

export default function WaiterRequests() {
  const s = useStore();
  const myTableIds = s.tables.filter((t) => t.waiterId === "u-riya").map((t) => t.id);
  const mine = s.requests
    .filter((r) => myTableIds.includes(r.tableId))
    .sort((a, b) => b.at - a.at);

  return (
    <MobileShell bottomNav={<WaiterBottomNav />}>
      <MobileBackLink to="/waiter/home" label="Home" />
      <h1 className="text-3xl font-extrabold">Requests</h1>
      <div className="mt-4 flex flex-col gap-3 pb-4">
        {mine.map((r) => (
          <div
            key={r.id}
            className={`rounded-2xl p-4 ${
              r.status === "RESOLVED" ? "bg-gray-50 opacity-60" : r.status === "ACKNOWLEDGED" ? "bg-blue-50" : "bg-amber-50"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="font-bold">{r.message}</div>
              <span className="chip bg-white text-ink-700">T{r.tableId.replace("T", "")}</span>
            </div>
            <div className="mt-1 text-sm text-ink-500">
              Table {r.tableId} · {minAgo(r.at)} · {r.status.toLowerCase()}
            </div>
            {r.status !== "RESOLVED" && (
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
                  Resolve
                </button>
              </div>
            )}
          </div>
        ))}
        {mine.length === 0 && (
          <div className="rounded-2xl bg-gray-50 p-4 text-sm text-ink-500">No requests at your tables right now.</div>
        )}
      </div>
    </MobileShell>
  );
}
