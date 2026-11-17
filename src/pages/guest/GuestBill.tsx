import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { MobileShell, MobileBackLink } from "@/layouts/MobileShell";
import { useStore } from "@/store/useStore";
import { rupee, rupee2, GST_RATE } from "@/utils/format";
import type { PaymentMethod } from "@/types";

export default function GuestBill() {
  const { tableCode = "T08" } = useParams();
  const s = useStore();
  const [method, setMethod] = useState<PaymentMethod>("UPI");
  const [splitMode, setSplitMode] = useState(false);
  const bill = s.billForTable(tableCode);
  const paid = bill?.status === "PAID";

  const pay = () => {
    s.completeDemoPayment(tableCode, splitMode ? "Split" : method);
  };

  return (
    <MobileShell>
      <MobileBackLink to={`/guest/t/${tableCode}/orders`} label="Orders" />
      <h1 className="text-4xl font-extrabold">Your bill</h1>
      <span className="chip-green mt-3">TABLE {tableCode.replace("T", "0")}</span>

      {!bill ? (
        <div className="mt-8 rounded-2xl bg-gray-50 p-6 text-center text-ink-500">
          No bill yet. Request it from the order screen.
          <Link to={`/guest/t/${tableCode}/orders`} className="btn-primary mt-4 w-full">
            Go to my order
          </Link>
        </div>
      ) : (
        <>
          <div className="mt-6 rounded-2xl border border-gray-100 bg-white p-5 shadow-card">
            <div className="flex items-center justify-between">
              <div className="font-extrabold">{bill.id}</div>
              <span className={paid ? "chip-green" : "chip-purple"}>{paid ? "PAID" : "PENDING"}</span>
            </div>
            <div className="mt-4 divide-y divide-gray-50 text-sm">
              {bill.lines.map((l) => (
                <div key={l.name} className="flex justify-between py-2.5">
                  <span>{l.qty} × {l.name}</span>
                  <span className="font-semibold">{rupee(l.amount)}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 border-t border-gray-100 pt-4 text-sm">
              <div className="flex justify-between py-1.5 text-ink-500">
                <span>Subtotal</span><span>{rupee(bill.subtotal)}</span>
              </div>
              <div className="flex justify-between py-1.5 text-ink-500">
                <span>GST ({Math.round(GST_RATE * 100)}%)</span><span>{rupee2(bill.gst)}</span>
              </div>
              <div className="flex justify-between py-2 text-xl">
                <span className="font-extrabold">Total</span>
                <span className="font-extrabold">{rupee2(bill.total)}</span>
              </div>
            </div>
          </div>

          {!paid ? (
            <>
              <h2 className="mt-7 text-xl font-extrabold">Choose a payment method</h2>
              <div className="mt-3 flex flex-col gap-2">
                {(["UPI", "Card", "Cash"] as PaymentMethod[]).map((m) => (
                  <button
                    key={m}
                    onClick={() => { setMethod(m); setSplitMode(false); }}
                    className={`rounded-xl border-2 p-4 text-left font-bold ${
                      !splitMode && method === m ? "border-brand-700 bg-brand-50 text-brand-800" : "border-gray-200"
                    }`}
                  >
                    {m} {m === "Cash" && <span className="text-xs font-normal text-ink-500">— pay at counter</span>}
                  </button>
                ))}
                <button
                  onClick={() => setSplitMode(true)}
                  className={`rounded-xl border-2 p-4 text-left font-bold ${
                    splitMode ? "border-brand-700 bg-brand-50 text-brand-800" : "border-gray-200"
                  }`}
                >
                  Split payment
                  <div className="text-xs font-normal text-ink-500">Divide the bill across methods (simulated)</div>
                </button>
              </div>

              <button className="btn-primary mt-6 w-full py-4 text-base" onClick={pay}>
                Pay {rupee2(bill.total)} · simulated
              </button>
            </>
          ) : (
            <div className="mt-6 rounded-2xl bg-brand-50 p-6 text-center">
              <div className="text-4xl">🧾</div>
              <div className="mt-3 text-xl font-extrabold text-brand-800">Payment confirmed</div>
              <p className="mt-1 text-sm text-brand-900">
                {rupee2(bill.total)} paid via {bill.method}. A waiter will clean the table next — you can
                still relax for a moment.
              </p>
              <div className="mt-4 rounded-xl bg-white p-4 text-left text-sm">
                <div className="flex justify-between py-1"><span className="text-ink-500">Receipt</span><span className="font-semibold">{bill.id}</span></div>
                <div className="flex justify-between py-1"><span className="text-ink-500">Method</span><span className="font-semibold">{bill.method}</span></div>
                <div className="flex justify-between py-1"><span className="text-ink-500">Amount</span><span className="font-semibold">{rupee2(bill.total)}</span></div>
                <div className="flex justify-between py-1"><span className="text-ink-500">Status</span><span className="chip-green">PAID</span></div>
              </div>
              <Link to={`/guest/t/${tableCode}`} className="btn-outline mt-5 w-full">Back to menu</Link>
            </div>
          )}
        </>
      )}
      <p className="mt-4 pb-6 text-center text-xs text-ink-400">UPI · Card · Pay at counter</p>
    </MobileShell>
  );
}
