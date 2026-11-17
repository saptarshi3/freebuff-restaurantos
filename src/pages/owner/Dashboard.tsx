import { Link, useNavigate } from "react-router-dom";
import {
  IndianRupee, AlignLeft, Grid3X3, TrendingUp, Plus, UserPlus, ReceiptText, ArrowRight,
  CircleCheck, BadgeIndianRupee, Bell,
} from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { PageHeader, StatCard, SectionCard, HUE_BG } from "@/components/common/ui";
import { useStore } from "@/store/useStore";
import { rupee, timeOfDayGreeting, longDate, timeAgo, STATUS_TILE, STATUS_LABEL, STATUS_DOT } from "@/utils/format";
import type { ActivityKind } from "@/types";

const ACT_ICON: Record<ActivityKind, React.ReactNode> = {
  NEW_ORDER: <Plus className="h-5 w-5 text-blue-600" />,
  BILL_REQUEST: <BadgeIndianRupee className="h-5 w-5 text-purple-600" />,
  WAITER_CALL: <span className="text-lg font-extrabold text-amber-600">!</span>,
  PAYMENT: <CircleCheck className="h-5 w-5 text-green-600" />,
  CLEANED: <CircleCheck className="h-5 w-5 text-green-600" />,
  STAFF: <UserPlus className="h-5 w-5 text-brand-700" />,
};

export default function OwnerDashboard() {
  const nav = useNavigate();
  const s = useStore();
  const sales = s.weeklySales;
  const last = sales[6].value;
  const prev = sales[5].value;
  const deltaPct = prev ? Math.round(((last - prev) / prev) * 100) : 0;
  const weekTotal = sales.reduce((a, b) => a + b.value, 0);
  const tables = s.tables.slice(0, 12);
  const inUse = s.tablesInUse();

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        title={`${timeOfDayGreeting()} 👋`}
        subtitle="Here's how your restaurant is doing today."
        action={
          <div className="flex items-center gap-3">
            <div className="hidden rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium sm:block">
              {longDate()}
            </div>
            <button className="relative rounded-full bg-brand-50 p-2.5 text-brand-800" onClick={() => nav("/owner/orders")}>
              <Bell className="h-5 w-5" />
              {s.openRequests().length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-red-500" />
              )}
            </button>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 font-bold text-brand-800">
              A
            </div>
          </div>
        }
      />

      {/* Stats */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={<IndianRupee className="h-4 w-4" />}
          label="Today's sales"
          value={rupee(s.todaySales())}
          sub={<span className="font-semibold text-green-700">↑ {Math.abs(deltaPct)}% vs. yesterday</span>}
        />
        <StatCard
          icon={<AlignLeft className="h-4 w-4" />}
          label="Orders today"
          value={s.ordersToday()}
          sub={`${s.orders.filter((o) => o.status !== "SERVED").length} orders are being prepared`}
          tone="blue"
        />
        <StatCard
          icon={<Grid3X3 className="h-4 w-4" />}
          label="Tables in use"
          value={`${inUse} / ${s.tables.length}`}
          sub={`${s.tables.filter((t) => t.status === "FREE").length} tables are ready`}
          tone="amber"
        />
        <StatCard
          icon={<TrendingUp className="h-4 w-4" />}
          label="Average bill"
          value={rupee(s.avgBill())}
          sub="Across today's orders"
          tone="purple"
        />
      </div>

      {/* Chart + live tables */}
      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        <div className="card p-6 lg:col-span-3">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-xl font-bold">Sales at a glance</h2>
              <p className="text-sm text-ink-500">Your sales over the last 7 days</p>
            </div>
            <span className="chip-green">This week</span>
          </div>
          <div className="mt-2 text-4xl font-extrabold tracking-tight">{rupee(weekTotal)}</div>
          <div className="text-sm font-semibold text-green-700">
            +{deltaPct}% compared with previous week
          </div>
          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sales} margin={{ top: 8, right: 8, bottom: 0, left: -18 }}>
                <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: "#6B7280", fontSize: 12 }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fill: "#9CA3AF", fontSize: 11 }} />
                <Tooltip
                  cursor={{ fill: "rgba(22,107,74,0.06)" }}
                  formatter={(v: number | string) => [rupee(Number(v)), "Sales"]}
                />
                <Bar dataKey="value" radius={[8, 8, 0, 0]} fill="#CDE7D8" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-6 lg:col-span-2">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-xl font-bold">Your tables, right now</h2>
              <p className="text-sm text-ink-500">A quick look at what's happening on the floor</p>
            </div>
            <span className="chip-green">{inUse} in use</span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {tables.map((t) => (
              <Link
                to="/owner/floor"
                key={t.id}
                className={`rounded-xl border p-3 transition hover:shadow-sm ${STATUS_TILE[t.status]}`}
              >
                <div className="font-bold">{t.id}</div>
                <div className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-ink-700">
                  <span className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT[t.status]}`} />
                  {STATUS_LABEL[t.status]}
                </div>
              </Link>
            ))}
          </div>
          <Link to="/owner/floor" className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-brand-700">
            See all {s.tables.length} tables <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Attention + quick actions */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="card p-6 lg:col-span-2">
          <h2 className="text-xl font-bold">What needs your attention</h2>
          <p className="text-sm text-ink-500">Live updates from your restaurant</p>
          <div className="mt-4 divide-y divide-gray-100">
            {s.activity.slice(0, 5).map((a) => (
              <div key={a.id} className="flex items-center gap-4 py-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-50">
                  {ACT_ICON[a.kind]}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-semibold">{a.title}</div>
                  <div className="truncate text-sm text-ink-500">{a.detail}</div>
                </div>
                <div className="text-xs text-ink-400">{timeAgo(a.at)}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <h2 className="text-xl font-bold">Quick actions</h2>
          <p className="text-sm text-ink-500">Get common tasks done faster</p>
          <div className="mt-4 flex flex-col gap-3">
            <QuickAction
              icon={<Plus className="h-5 w-5" />}
              title="Add a menu item"
              sub="Update your food menu"
              onClick={() => nav("/owner/menu")}
              bg="bg-brand-50"
            />
            <QuickAction
              icon={<UserPlus className="h-5 w-5" />}
              title="Invite a team member"
              sub="Add a waiter or manager"
              onClick={() => nav("/owner/team")}
              bg="bg-blue-50"
            />
            <QuickAction
              icon={<ReceiptText className="h-5 w-5" />}
              title="Create a bill"
              sub="Make a bill for a table"
              onClick={() => nav("/owner/billing")}
              bg="bg-purple-50"
            />
            <QuickAction
              icon={<Grid3X3 className="h-5 w-5" />}
              title="View floor"
              sub="Open the live table map"
              onClick={() => nav("/owner/floor")}
              bg="bg-amber-50"
            />
          </div>
          <p className="mt-4 text-xs text-ink-500">
            Tip: Keep table statuses up to date so your team always knows what to do next.
          </p>
        </div>
      </div>
    </div>
  );
}

function QuickAction({
  icon, title, sub, onClick, bg,
}: {
  icon: React.ReactNode;
  title: string;
  sub: string;
  onClick: () => void;
  bg: string;
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-3 rounded-xl bg-gray-50 p-3.5 text-left transition hover:bg-gray-100"
    >
      <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${bg} text-ink-900`}>{icon}</span>
      <span>
        <span className="block text-sm font-bold">{title}</span>
        <span className="block text-xs text-ink-500">{sub}</span>
      </span>
    </button>
  );
}
