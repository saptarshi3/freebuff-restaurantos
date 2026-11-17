import { PageHeader, SectionCard, Toggle } from "@/components/common/ui";
import { useStore } from "@/store/useStore";
import { RESTAURANT } from "@/data/seed";

export default function Settings() {
  const s = useStore();
  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader title="Settings" subtitle="Demo preferences and restaurant profile." />

      <SectionCard title="Restaurant profile" className="mt-6">
        <div className="grid gap-4 md:grid-cols-2">
          <Info label="Name" value={RESTAURANT.name} />
          <Info label="City / branch" value={`${RESTAURANT.city} · ${RESTAURANT.branch}`} />
          <Info label="Waiter invite code" value={RESTAURANT.inviteCode} />
          <Info label="Guest QR pattern" value="/guest/t/:tableCode" />
        </div>
      </SectionCard>

      <SectionCard title="Demo controls" subtitle="Frontend-only simulation settings" className="mt-6">
        <div className="flex items-center justify-between py-2">
          <div>
            <div className="font-semibold">Kitchen sound notifications</div>
            <div className="text-sm text-ink-500">Beep when a new order arrives on the kitchen screen</div>
          </div>
          <Toggle checked={s.soundOn} onChange={() => s.toggleSound()} />
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
          <div>
            <div className="font-semibold">Reset demo data</div>
            <div className="text-sm text-ink-500">Restores seeded tables, orders, menu, staff and payments</div>
          </div>
          <button className="btn-outline text-red-600" onClick={() => s.resetDemo()}>
            Reset demo
          </button>
        </div>
      </SectionCard>

      <SectionCard title="About this build" className="mt-6">
        <ul className="list-disc pl-5 text-sm leading-7 text-ink-700">
          <li>Frontend-only demo — orders, payments and OTP are simulated locally.</li>
          <li>All state is shared via Zustand and persisted to localStorage.</li>
          <li>Architecture is prepared for a future Spring Boot REST integration (store actions map 1:1 to future API calls).</li>
        </ul>
      </SectionCard>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-gray-50 p-4">
      <div className="text-xs font-bold uppercase tracking-wide text-ink-400">{label}</div>
      <div className="mt-1 font-semibold">{value}</div>
    </div>
  );
}
