import { useState } from "react";
import { PageHeader, EmptyState } from "@/components/common/ui";
import { useStore } from "@/store/useStore";
import { rupee, timeAgo, ORDER_LABEL, ORDER_CHIP } from "@/utils/format";
import { Link } from "react-router-dom";
import type { OrderStatus } from "@/types";

const FILTERS: Array<{ key: "all" | OrderStatus; label: string }> = [
  { key: "all", label: "All orders" },
  { key: "NEW", label: ORDER_LABEL.NEW },
  { key: "PREPARING", label: ORDER_LABEL.PREPARING },
  { key: "READY", label: ORDER_LABEL.READY },
  { key: "SERVED", label: ORDER_LABEL.SERVED },
];

export default function Orders() {
  const s = useStore();
  const [filter, setFilter] = useState<"all" | OrderStatus>("all");
  const orders = [...s.orders]
    .sort((a, b) => b.receivedAt - a.receivedAt)
    .filter((o) => filter === "all" || o.status === filter);

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader title="Orders" subtitle="Every order across the floor, newest first." />

      <div className="mt-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              filter === f.key ? "bg-brand-100 text-brand-800" : "bg-white text-ink-700 border border-gray-100 hover:bg-gray-50"
            }`}
          >
            {f.label}
            {f.key !== "all" && (
              <span className="ml-2 text-xs text-ink-500">
                {s.orders.filter((o) => o.status === f.key).length}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {orders.length === 0 ? (
          <EmptyState title="No orders here" note="New guest orders appear instantly." />
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {orders.map((o) => (
              <div key={o.id} className="card p-5">
                <div className="flex items-center justify-between">
                  <div className="text-lg font-extrabold">#{o.id}</div>
                  <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-bold">{o.tableId}</span>
                </div>
                <div className="mt-1 text-sm text-ink-500">
                  Waiter {o.waiterName} · batch {o.batch} · {timeAgo(o.receivedAt)}
                </div>
                <div className="mt-2"><span className={ORDER_CHIP[o.status]}>{ORDER_LABEL[o.status]}</span></div>
                <div className="mt-3 divide-y divide-gray-50 text-sm">
                  {o.items.map((i) => (
                    <div key={i.id} className="flex justify-between py-1.5">
                      <span>{i.qty} × {i.name}</span>
                      <span className="font-semibold">{rupee(i.unitPrice * i.qty)}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex justify-between border-t border-gray-100 pt-3 text-sm font-bold">
                  <span>Total</span>
                  <span>{rupee(o.items.reduce((a, i) => a + i.unitPrice * i.qty, 0))}</span>
                </div>
                <Link to={`/waiter/tables/${o.tableId}`} className="mt-3 inline-block text-sm font-bold text-brand-700">
                  Open table →
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
