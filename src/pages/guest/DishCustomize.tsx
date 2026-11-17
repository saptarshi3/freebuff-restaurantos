import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { MobileShell, MobileBackLink } from "@/layouts/MobileShell";
import { HUE_BG, QtyStepper } from "@/components/common/ui";
import { useStore } from "@/store/useStore";
import { rupee } from "@/utils/format";

const SPICES = ["Mild", "Medium", "Hot"];

export default function DishCustomize() {
  const { tableCode = "T08", itemId = "" } = useParams();
  const s = useStore();
  const nav = useNavigate();
  const item = s.menu.find((m) => m.id === itemId);

  const [variantId, setVariantId] = useState(item?.variants[0]?.id);
  const [spice, setSpice] = useState(SPICES[item?.spice ?? 0]);
  const [addOnIds, setAddOnIds] = useState<string[]>([]);
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState("");

  if (!item) {
    return (
      <MobileShell>
        <MobileBackLink to={`/guest/t/${tableCode}`} label="Menu" />
        <div className="mt-10 rounded-2xl bg-gray-50 p-6 text-center text-ink-500">Dish not found.</div>
      </MobileShell>
    );
  }

  const variant = item.variants.find((v) => v.id === variantId);
  const basePrice = variant ? variant.priceDelta : item.price;
  const addOnTotal = item.addOns.filter((a) => addOnIds.includes(a.id)).reduce((t, a) => t + a.price, 0);
  const lineTotal = (basePrice + addOnTotal) * qty;

  const add = () => {
    s.addToCart(tableCode, {
      menuItemId: item.id,
      qty,
      variantId,
      variantLabel: variant?.label,
      unitPrice: basePrice,
      spice,
      addOnIds,
      addOnLabels: item.addOns.filter((a) => addOnIds.includes(a.id)).map((a) => a.label),
      addOnTotal,
      note: note || undefined,
    });
    nav(`/guest/t/${tableCode}/cart`);
  };

  return (
    <MobileShell>
      <MobileBackLink to={`/guest/t/${tableCode}`} label="Menu" />
      <h1 className="text-4xl font-extrabold">{item.name}</h1>
      <span className="chip-green mt-3">{item.diet === "VEG" ? "VEGETARIAN" : "NON-VEG"}</span>

      <div className={`mt-6 flex h-72 items-center justify-center rounded-3xl text-2xl font-extrabold ${HUE_BG[item.hue]}`}>
        {item.imageCaption}
      </div>

      <p className="mt-5 text-ink-500">{item.description}</p>

      {item.variants.length > 0 && (
        <>
          <h2 className="mt-7 text-xl font-extrabold">Choose a portion</h2>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {item.variants.map((v) => (
              <button
                key={v.id}
                onClick={() => setVariantId(v.id)}
                className={`rounded-2xl border-2 p-4 text-left ${
                  variantId === v.id ? "border-brand-700 bg-brand-50" : "border-gray-200"
                }`}
              >
                <div className="font-bold">{v.label}</div>
                <div className="text-sm text-ink-500">{rupee(v.priceDelta)}</div>
              </button>
            ))}
          </div>
        </>
      )}

      <h2 className="mt-7 text-xl font-extrabold">How spicy do you like it?</h2>
      <div className="mt-3 flex gap-2">
        {SPICES.map((sp) => (
          <button
            key={sp}
            onClick={() => setSpice(sp)}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold ${
              spice === sp ? "bg-brand-100 text-brand-800" : "text-ink-500"
            }`}
          >
            {sp}
          </button>
        ))}
      </div>

      {item.addOns.length > 0 && (
        <>
          <h2 className="mt-7 text-xl font-extrabold">Add something extra</h2>
          <div className="mt-3 flex flex-col gap-2">
            {item.addOns.map((a) => {
              const on = addOnIds.includes(a.id);
              return (
                <button
                  key={a.id}
                  onClick={() => setAddOnIds(on ? addOnIds.filter((x) => x !== a.id) : [...addOnIds, a.id])}
                  className={`flex items-center justify-between rounded-xl p-4 text-left ${
                    on ? "bg-brand-50 ring-1 ring-brand-700" : "bg-gray-50"
                  }`}
                >
                  <span className="font-semibold">{a.label}</span>
                  <span className="font-bold text-brand-700">+ {rupee(a.price)}</span>
                </button>
              );
            })}
          </div>
        </>
      )}

      <div className="mt-8 flex items-center gap-4">
        <QtyStepper qty={qty} onInc={() => setQty(Math.min(9, qty + 1))} onDec={() => setQty(Math.max(1, qty - 1))} />
        <button className="btn-primary flex-1 py-4 text-base" onClick={add} disabled={!item.available}>
          {item.available ? `Add to cart · ${rupee(lineTotal)}` : "Sold out"}
        </button>
      </div>

      <input
        className="input mt-4"
        placeholder="Note for the kitchen (optional)"
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />
      <p className="mt-2 pb-6 text-sm text-ink-500">You can add a note for the kitchen in your cart.</p>
    </MobileShell>
  );
}
