import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { MobileShell, MobileBackLink } from "@/layouts/MobileShell";
import { VegDot, HUE_BG } from "@/components/common/ui";
import { useStore } from "@/store/useStore";
import { rupee, timeOfDayGreeting } from "@/utils/format";

const CATS = ["Popular", "Starters", "Main course", "Breads", "Drinks", "Desserts"];

export default function GuestMenu() {
  const { tableCode = "T08" } = useParams();
  const s = useStore();
  const nav = useNavigate();
  const [cat, setCat] = useState("Popular");
  const [q, setQ] = useState("");

  // QR scan creates a browsing session (never auto-occupies)
  useMemo(() => {
    s.createTableSession(tableCode);
  }, [tableCode]);

  const locked = s.orderingLocked(tableCode);
  const cart = s.cartTotals(tableCode);
  const items = s.menu
    .filter((m) => (cat === "Popular" ? m.popular : m.category === cat))
    .filter((m) => m.name.toLowerCase().includes(q.toLowerCase()));

  return (
    <MobileShell
      footer={
        cart.count > 0 ? (
          <div className="flex items-center justify-between rounded-2xl bg-brand-hero p-4 text-white shadow-lg">
            <div>
              <div className="font-bold">{cart.count} item{cart.count > 1 ? "s" : ""} in your cart</div>
              <div className="text-lg font-extrabold">{rupee(Math.round(cart.subtotal))}</div>
            </div>
            <Link to={`/guest/t/${tableCode}/cart`} className="rounded-xl bg-brand-600 px-5 py-3 font-bold">
              View cart →
            </Link>
          </div>
        ) : undefined
      }
    >
      {/* restaurant header */}
      <div className="mt-2 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-700 text-2xl font-extrabold text-white">G</div>
          <div>
            <div className="text-xl font-extrabold">The Garden Table</div>
            <div className="text-sm text-ink-500">Fresh food · Kolkata</div>
          </div>
        </div>
        <span className="chip-green">TABLE {tableCode.replace("T", "0")}</span>
      </div>

      <h1 className="mt-8 text-4xl font-extrabold">{timeOfDayGreeting()}!</h1>
      <p className="mt-2 text-ink-500">Order from your table. No app or sign-up needed.</p>

      {locked && (
        <div className="mt-4 rounded-2xl bg-purple-50 p-4 text-sm font-semibold text-purple-800">
          Ordering is paused — a bill was requested and is awaiting payment.
          <Link to={`/guest/t/${tableCode}/bill`} className="ml-1 underline">View bill →</Link>
        </div>
      )}

      <input
        className="input mt-5"
        placeholder="Search dishes"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />

      {/* categories */}
      <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
        {CATS.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold ${
              cat === c ? "bg-brand-100 text-brand-800" : "text-ink-500"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <h2 className="mt-4 text-xl font-extrabold">{cat === "Popular" ? "Popular at this table" : cat}</h2>

      <div className="mt-3 pb-6">
        {items.length === 0 && <p className="py-6 text-center text-ink-500">No dishes in this category yet.</p>}
        {items.map((m) => (
          <div key={m.id} className="flex items-center gap-4 border-b border-gray-100 py-5">
            <Link
              to={`/guest/t/${tableCode}/item/${m.id}`}
              className={`flex h-[88px] w-[96px] shrink-0 items-center justify-center rounded-2xl text-2xl font-extrabold ${HUE_BG[m.hue]}`}
            >
              {m.diet === "VEG" ? "V" : "N"}
            </Link>
            <div className="min-w-0 flex-1">
              <Link to={`/guest/t/${tableCode}/item/${m.id}`} className="text-lg font-extrabold">
                <span className="mr-1.5 inline-block align-middle"><VegDot diet={m.diet} /></span>
                {m.name}
              </Link>
              <p className="truncate text-sm text-ink-500">{m.description}</p>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-lg font-extrabold">{rupee(m.price)}</span>
                {m.available ? (
                  <Link to={`/guest/t/${tableCode}/item/${m.id}`} className="font-bold text-brand-700">
                    View options →
                  </Link>
                ) : (
                  <span className="chip-red">Sold out</span>
                )}
              </div>
            </div>
          </div>
        ))}
        <div className="mt-6 flex justify-center">
          <Link to="/guest/book" className="text-sm font-semibold text-brand-700">Book a table for next time →</Link>
        </div>
      </div>
    </MobileShell>
  );
}
