import { useState } from "react";
import { MobileShell } from "@/layouts/MobileShell";
import { useStore } from "@/store/useStore";

const TIMES = ["7:00 PM", "7:30 PM", "8:00 PM"];

export default function GuestBook() {
  const s = useStore();
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("7:30 PM");

  const freeTables = s.tables.filter((t) => t.status === "FREE").length;

  return (
    <MobileShell>
      <span className="chip-amber mt-2">COMING IN PHASE 3</span>
      <h1 className="mt-5 text-4xl font-extrabold">Book a table</h1>
      <p className="mt-2 text-ink-500">Choose when you'd like to visit. We'll save your table.</p>

      <h2 className="mt-8 font-bold">How many guests?</h2>
      <div className="mt-3 flex items-center justify-between rounded-2xl bg-gray-50 px-4 py-4">
        <button className="text-xl font-bold text-ink-500" onClick={() => setGuests(Math.max(1, guests - 1))}>−</button>
        <span className="font-extrabold">{guests} guest{guests > 1 ? "s" : ""}</span>
        <button className="text-xl font-bold text-brand-700" onClick={() => setGuests(Math.min(8, guests + 1))}>+</button>
      </div>

      <h2 className="mt-7 font-bold">Choose a date</h2>
      <input type="date" className="input mt-3" value={date} onChange={(e) => setDate(e.target.value)} />

      <h2 className="mt-7 font-bold">Choose a time</h2>
      <div className="mt-3 grid grid-cols-3 gap-3">
        {TIMES.map((t) => (
          <button
            key={t}
            onClick={() => setTime(t)}
            className={`rounded-xl border-2 py-3 text-sm font-bold ${
              time === t ? "border-brand-700 bg-brand-50 text-brand-800" : "border-transparent bg-gray-50 text-ink-500"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <h2 className="mt-8 font-bold">Advance deposit</h2>
      <div className="mt-3 rounded-2xl bg-amber-50 p-5">
        <div className="font-bold text-amber-700">A small deposit may be needed to confirm your booking.</div>
        <div className="mt-1 text-sm text-ink-500">Amount shown before confirmation</div>
      </div>

      <button className="mt-8 w-full rounded-xl bg-gray-200 py-4 font-bold text-gray-500" disabled>
        Booking will be available soon
      </button>

      <p className="mt-4 text-sm text-ink-500">
        You'll be able to review cancellation and refund rules before paying.
      </p>
      <p className="mt-4 pb-6 text-sm font-semibold text-amber-700">
        Online reservations and deposits are a later release, not part of the first launch.
      </p>
      <p className="pb-6 text-center text-xs text-ink-400">
        Meanwhile {freeTables} tables are ready for walk-ins at the restaurant.
      </p>
    </MobileShell>
  );
}
