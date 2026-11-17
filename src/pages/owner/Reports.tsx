import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { PageHeader, SectionCard } from "@/components/common/ui";
import { useStore } from "@/store/useStore";
import { rupee } from "@/utils/format";

export default function Reports() {
  const s = useStore();
  const methodData = ["UPI", "Cash", "Card"].map((m) => ({
    method: m,
    value: s.payments.filter((p) => p.status === "PAID" && p.method === m).reduce((a, p) => a + p.amount, 0),
  }));
  const topDishes = Object.values(
    s.orders
      .flatMap((o) => o.items)
      .reduce<Record<string, { name: string; qty: number; revenue: number }>>((acc, i) => {
        acc[i.menuItemId] ??= { name: i.name, qty: 0, revenue: 0 };
        acc[i.menuItemId].qty += i.qty;
        acc[i.menuItemId].revenue += i.qty * i.unitPrice;
        return acc;
      }, {})
  )
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 6);

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader title="Reports" subtitle="A simple read-out of sales, payments and popular dishes." />
      <p className="mt-3 max-w-3xl rounded-xl bg-blue-50 p-4 text-sm text-blue-800">
        This page is an inferred extension — the Figma set does not include a reports screen, so the
        owner dashboard design language has been extended here.
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <SectionCard title="Sales this week" subtitle={`Total ${rupee(s.weeklySales.reduce((a, b) => a + b.value, 0))}`}>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={s.weeklySales}>
                <CartesianGrid vertical={false} stroke="#F3F4F6" />
                <XAxis dataKey="day" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip formatter={(v: number | string) => rupee(Number(v))} />
                <Bar dataKey="value" fill="#166B4A" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard title="Payments by method" subtitle="Today, simulated">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={methodData}>
                <CartesianGrid vertical={false} stroke="#F3F4F6" />
                <XAxis dataKey="method" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip formatter={(v: number | string) => rupee(Number(v))} />
                <Legend />
                <Bar dataKey="value" name="Collected" fill="#2E8B62" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>
      </div>

      <SectionCard title="Most popular dishes" subtitle="Across all orders in the demo period" className="mt-6">
        <div className="divide-y divide-gray-100">
          {topDishes.map((d) => (
            <div key={d.name} className="flex items-center justify-between py-3">
              <div>
                <div className="font-bold">{d.name}</div>
                <div className="text-sm text-ink-500">{d.qty} sold</div>
              </div>
              <div className="font-extrabold">{rupee(d.revenue)}</div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
