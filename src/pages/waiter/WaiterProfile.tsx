import { MobileShell, WaiterBottomNav } from "@/layouts/MobileShell";
import { useStore } from "@/store/useStore";
import { timeOfDayGreeting } from "@/utils/format";

export default function WaiterProfile() {
  const s = useStore();
  const me = s.users.find((u) => u.id === "u-riya")!;
  const myTables = s.tables.filter((t) => t.waiterId === me.id);

  return (
    <MobileShell bottomNav={<WaiterBottomNav />}>
      <div className="mt-6 flex flex-col items-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-700 text-2xl font-extrabold text-white">
          {me.name.split(" ").map((p) => p[0]).join("")}
        </div>
        <h1 className="mt-4 text-2xl font-extrabold">{me.name}</h1>
        <p className="text-ink-500">Waiter · {me.shift} shift</p>
        <span className="chip-green mt-2">{me.status}</span>
      </div>

      <div className="mt-8 rounded-2xl bg-gray-50 p-4 text-sm">
        <div className="flex justify-between py-1.5"><span className="text-ink-500">Phone</span><span className="font-semibold">{me.phone}</span></div>
        <div className="flex justify-between py-1.5"><span className="text-ink-500">Assigned tables</span><span className="font-semibold">{myTables.length}</span></div>
        <div className="flex justify-between py-1.5"><span className="text-ink-500">Restaurant</span><span className="font-semibold">The Garden Table</span></div>
      </div>

      <div className="mt-8 rounded-2xl border border-gray-100 p-4 text-sm text-ink-500 shadow-card">
        Need to change your assigned tables? Ask the owner from the floor map, or use the invite flow to
        join a new restaurant.
      </div>
      <a href="/demo" className="btn-outline mt-6 w-full">Switch role</a>
    </MobileShell>
  );
}
