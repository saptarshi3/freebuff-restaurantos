import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, ChevronDown } from "lucide-react";
import { PageHeader, EmptyState } from "@/components/common/ui";
import { useStore } from "@/store/useStore";
import { timeAgo } from "@/utils/format";
import type { CustomerOrder, OrderStatus } from "@/types";

const COLUMNS: Array<{
  key: OrderStatus;
  title: string;
  sub: string;
  btn: string;
  btnCls: string;
  strip: (o: CustomerOrder) => string;
  stripCls: string;
  next: OrderStatus;
}> = [
  {
    key: "NEW", title: "New orders", sub: "Accept to start cooking",
    btn: "Accept order", btnCls: "bg-blue-700 hover:bg-blue-800", next: "PREPARING",
    strip: (o) => `Received ${timeAgo(o.receivedAt)}`, stripCls: "bg-blue-50 text-blue-700",
  },
  {
    key: "PREPARING", title: "Preparing", sub: "Cooking is in progress",
    btn: "Mark ready", btnCls: "bg-orange-600 hover:bg-orange-700", next: "READY",
    strip: (o) => `Started ${o.startedAt ? timeAgo(o.startedAt) : "just now"} · Est. ${o.estMinutes} min`,
    stripCls: "bg-amber-50 text-amber-700",
  },
  {
    key: "READY", title: "Ready to serve", sub: "Waiting for the waiter",
    btn: "Mark served", btnCls: "bg-brand-700 hover:bg-brand-800", next: "SERVED",
    strip: (o) => `Ready ${o.readyAt ? timeAgo(o.readyAt) : "just now"}`, stripCls: "bg-brand-50 text-brand-800",
  },
];

function beep() {
  try {
    const Ctx = window.AudioContext;
    const ctx = new Ctx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.frequency.value = 880;
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    osc.start();
    osc.stop(ctx.currentTime + 0.25);
  } catch { /* audio unavailable */ }
}

export default function KitchenOrders() {
  const s = useStore();
  const [filter, setFilter] = useState<"all" | string>("all");
  const [sound, setSoundLocal] = useState(s.soundOn);
  const prevNew = useRef(s.kitchenCounts().newCount);

  // sound on new orders
  useEffect(() => {
    const n = s.kitchenCounts().newCount;
    if (n > prevNew.current && s.soundOn) beep();
    prevNew.current = n;
  });

  const orders = s.orders
    .filter((o) => o.status !== "SERVED")
    .filter((o) => filter === "all" || o.tableId === filter)
    .sort((a, b) => a.receivedAt - b.receivedAt);
  const counts = s.kitchenCounts();
  const tableOptions = Array.from(new Set(s.orders.map((o) => o.tableId)));

  return (
    <div className="flex min-h-screen bg-surface">
      {/* lightweight sidebar */}
      <aside className="sticky top-0 hidden h-screen w-[220px] shrink-0 flex-col justify-between border-r border-gray-100 bg-white px-5 py-6 lg:flex">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-600 text-lg font-bold text-white">K</div>
            <div>
              <div className="text-lg font-extrabold">Kitchen</div>
              <div className="text-[10px] font-semibold text-ink-500">ORDER QUEUE</div>
            </div>
          </div>
          <nav className="mt-6 flex flex-col gap-1">
            <a className="rounded-xl bg-orange-50 px-4 py-3 text-sm font-semibold text-orange-700">Orders</a>
            <a href="/owner/dashboard" className="rounded-xl px-4 py-3 text-sm font-semibold text-ink-700 hover:bg-gray-50">← Owner overview</a>
            <a href="/demo" className="rounded-xl px-4 py-3 text-sm font-semibold text-ink-700 hover:bg-gray-50">Switch role</a>
          </nav>
        </div>
        <div className="text-sm text-ink-500">Help & support</div>
      </aside>

      <main className="min-w-0 flex-1 px-4 py-6 md:px-8">
        <PageHeader
          title="Kitchen orders"
          subtitle="Know what to cook next and what is ready to serve."
          action={
            <div className="flex items-center gap-3">
              <button className="btn-outline" onClick={() => { setSoundLocal(!sound); s.toggleSound(); }}>
                {sound ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />} Sound {sound ? "on" : "off"}
              </button>
              <div className="relative">
                <select className="input w-auto appearance-none py-2.5 pr-10" value={filter} onChange={(e) => setFilter(e.target.value)}>
                  <option value="all">All orders</option>
                  {tableOptions.map((t) => <option key={t} value={t}>Table {t}</option>)}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
              </div>
            </div>
          }
        />

        {/* counters */}
        <div className="mt-6 grid max-w-3xl gap-4 sm:grid-cols-3">
          <Counter value={counts.newCount} label="New orders" bg="bg-blue-100" text="text-blue-700" />
          <Counter value={counts.preparing} label="Being prepared" bg="bg-amber-100" text="text-amber-600" />
          <Counter value={counts.ready} label="Ready to serve" bg="bg-brand-100" text="text-brand-800" />
        </div>

        {/* board */}
        {orders.length === 0 ? (
          <div className="mt-6"><EmptyState icon="🍳" title="The queue is clear" note="New guest orders appear here automatically." /></div>
        ) : (
          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            {COLUMNS.map((col) => {
              const colOrders = orders.filter((o) => o.status === col.key);
              return (
                <div key={col.key} className="card p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className={`h-8 w-1.5 rounded-full ${col.key === "NEW" ? "bg-blue-700" : col.key === "PREPARING" ? "bg-orange-600" : "bg-brand-700"}`} />
                      <div>
                        <h2 className="text-lg font-extrabold">{col.title}</h2>
                        <p className="text-xs text-ink-500">{col.sub}</p>
                      </div>
                    </div>
                    <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-bold">{colOrders.length} orders</span>
                  </div>

                  <div className="mt-4 flex flex-col gap-4">
                    {colOrders.map((o) => (
                      <div key={o.id} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-card">
                        <div className="flex items-center justify-between">
                          <div className="text-lg font-extrabold">#{o.id}</div>
                          <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-bold">{o.tableId}</span>
                        </div>
                        <div className="mt-1 text-sm text-ink-500">Table {o.tableId} · {o.waiterName}</div>
                        <div className="mt-3 divide-y divide-gray-50">
                          {o.items.map((i) => (
                            <div key={i.id} className="py-1.5 text-sm">
                              <div className="flex justify-between">
                                <span>{i.qty} × {i.name}</span>
                              </div>
                              {i.note && <div className="text-xs italic text-amber-700">“{i.note}”</div>}
                            </div>
                          ))}
                        </div>
                        <div className={`mt-3 rounded-lg px-3 py-2 text-xs font-semibold ${col.stripCls}`}>
                          {col.strip(o)}
                        </div>
                        <button
                          className={`mt-3 w-full rounded-xl py-2.5 text-sm font-bold text-white transition ${col.btnCls}`}
                          onClick={() => s.setOrderStatus(o.id, col.next)}
                        >
                          {col.btn}
                        </button>
                      </div>
                    ))}
                    {colOrders.length === 0 && (
                      <div className="rounded-xl border border-dashed border-gray-200 p-6 text-center text-sm text-ink-400">
                        Nothing here right now
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <p className="mt-6 text-sm text-ink-500">
          Orders update automatically. If an item is unavailable, mark it out of stock so customers cannot order it.
        </p>
      </main>
    </div>
  );
}

function Counter({ value, label, bg, text }: { value: number; label: string; bg: string; text: string }) {
  return (
    <div className="card flex items-center gap-4 p-5">
      <div className={`flex h-11 w-11 items-center justify-center rounded-full ${bg} text-sm font-extrabold ${text}`}>
        {value}
      </div>
      <div>
        <div className={`text-2xl font-extrabold ${text}`}>{value}</div>
        <div className="text-sm text-ink-500">{label}</div>
      </div>
    </div>
  );
}
