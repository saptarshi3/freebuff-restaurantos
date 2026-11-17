import { Link, useNavigate, useParams } from "react-router-dom";
import { MobileShell, MobileBackLink } from "@/layouts/MobileShell";
import { QtyStepper, EmptyState, HUE_BG } from "@/components/common/ui";
import { useStore } from "@/store/useStore";
import { rupee, rupee2, GST_RATE } from "@/utils/format";

export default function GuestCart() {
  const { tableCode = "T08" } = useParams();
  const s = useStore();
  const nav = useNavigate();
  const lines = s.cartForTable(tableCode);
  const totals = s.cartTotals(tableCode);
  const locked = s.orderingLocked(tableCode);

  const placeOrder = () => {
    const id = s.createOrderBatch(tableCode, "Riya");
    if (id) nav(`/guest/t/${tableCode}/orders`);
  };

  return (
    <MobileShell>
      <MobileBackLink to={`/guest/t/${tableCode}`} label="Menu" />
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-extrabold">Your table's cart</h1>
        <span className="chip-green">TABLE {tableCode.replace("T", "0")}</span>
      </div>

      <div className="mt-5 rounded-2xl bg-blue-50 p-5">
        <div className="font-bold text-blue-700">Everyone at this table adds to one shared cart.</div>
        <div className="mt-1 text-sm text-blue-600">Review everything before placing the order.</div>
      </div>

      <div className="mt-5 flex flex-col gap-3">
        {lines.length === 0 && (
          <EmptyState title="Your cart is empty" note="Add dishes from the menu to get started." />
        )}
        {lines.map((l) => {
          const mi = s.menu.find((m) => m.id === l.menuItemId);
          const variantBits = [l.variantLabel ? `${l.variantLabel} portion` : null, l.spice].filter(Boolean).join(" · ");
          const addOns = l.addOnLabels.length ? `+ ${l.addOnLabels.join(", ")}` : null;
          return (
            <div key={l.id} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-card">
              <div className="flex items-center gap-3">
                <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-xl font-extrabold ${HUE_BG[mi?.hue ?? "green"]}`}>
                  {l.name[0]}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-bold">{l.name}</div>
                  <div className="text-sm text-ink-500">
                    {variantBits || "No changes"}
                    {addOns && <span className="block text-xs text-brand-700">{addOns}</span>}
                    {l.note && <span className="block text-xs italic text-amber-700">“{l.note}”</span>}
                  </div>
                </div>
                <div className="text-right font-bold">{rupee(l.unitPrice * l.qty + l.addOnTotal * l.qty)}</div>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <QtyStepper
                  small
                  qty={l.qty}
                  onInc={() => s.updateCartQty(tableCode, l.id, 1)}
                  onDec={() => s.updateCartQty(tableCode, l.id, -1)}
                />
                <button className="text-sm font-bold text-red-500" onClick={() => s.removeCartLine(tableCode, l.id)}>
                  Remove
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {lines.length > 0 && (
        <>
          <div className="mt-6 border-t border-gray-200 pt-5 text-sm">
            <div className="flex justify-between py-1.5 text-ink-500">
              <span>Subtotal</span><span className="font-semibold text-ink-900">{rupee(totals.subtotal)}</span>
            </div>
            <div className="flex justify-between py-1.5 text-ink-500">
              <span>GST (estimated)</span><span className="font-semibold text-ink-900">{rupee2(totals.gst)}</span>
            </div>
            <div className="flex justify-between py-2.5 text-xl">
              <span className="font-extrabold">Estimated total</span>
              <span className="font-extrabold">{rupee2(totals.total)}</span>
            </div>
          </div>

          <div className="mt-4 rounded-2xl bg-amber-50 p-4 text-sm font-semibold text-amber-700">
            Final price and availability are checked when you place the order.
          </div>

          <button className="btn-primary mt-5 w-full py-4 text-base" onClick={placeOrder} disabled={locked}>
            {locked ? "Ordering paused — bill requested" : "Place order"}
          </button>
          <p className="mt-3 pb-6 text-center text-xs text-ink-400">
            No account required. Your table session is secure.
          </p>
        </>
      )}
      <p className="mt-2 text-center text-xs text-ink-400">
        GST estimated at {Math.round(GST_RATE * 100)}%
      </p>
    </MobileShell>
  );
}
