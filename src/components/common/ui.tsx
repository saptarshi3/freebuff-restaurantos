import { ReactNode } from "react";
import { TableStatus } from "@/types";import { STATUS_CHIP_CLASS, STATUS_LABEL } from "@/utils/format";

export function BrandLogo({ subtitle = "RESTAURANT MANAGER" }: { subtitle?: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-700 text-lg font-bold text-white">
        T
      </div>
      <div className="leading-tight">
        <div className="text-lg font-extrabold tracking-tight">TableFlow</div>
        <div className="text-[10px] font-semibold tracking-wide text-ink-500">{subtitle}</div>
      </div>
    </div>
  );
}

export function StatusChip({ status }: { status: TableStatus }) {
  return (
    <span className={STATUS_CHIP_CLASS[status]}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {STATUS_LABEL[status]}
    </span>
  );
}

export function SectionCard({
  title,
  subtitle,
  action,
  children,
  className = "",
}: {
  title?: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`card p-5 ${className}`}>
      {(title || action) && (
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            {title && <h2 className="text-lg font-bold">{title}</h2>}
            {subtitle && <p className="text-sm text-ink-500">{subtitle}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </div>
  );
}

export function PageHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight md:text-3xl">{title}</h1>
        {subtitle && <p className="mt-1 text-ink-500">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function StatCard({
  icon,
  label,
  value,
  sub,
  tone = "green",
}: {
  icon: ReactNode;
  label: string;
  value: string | number;
  sub?: ReactNode;
  tone?: "green" | "blue" | "amber" | "purple" | "red";
}) {
  const tones: Record<string, string> = {
    green: "bg-brand-100 text-brand-800",
    blue: "bg-blue-100 text-blue-700",
    amber: "bg-amber-100 text-amber-700",
    purple: "bg-purple-100 text-purple-700",
    red: "bg-red-100 text-red-700",
  };
  return (
    <div className="card p-5">
      <div className="flex items-center gap-3">
        <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${tones[tone]}`}>{icon}</div>
        <span className="font-medium text-ink-500">{label}</span>
      </div>
      <div className="mt-3 text-3xl font-extrabold tracking-tight">{value}</div>
      {sub && <div className="mt-1 text-sm text-ink-500">{sub}</div>}
    </div>
  );
}

export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="flex items-center gap-2.5"
      aria-pressed={checked}
    >
      <span
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
          checked ? "bg-brand-700" : "bg-gray-200"
        }`}
      >
        <span
          className={`inline-block h-4.5 w-4.5 h-[18px] w-[18px] transform rounded-full bg-white shadow transition ${
            checked ? "translate-x-[22px]" : "translate-x-[4px]"
          }`}
        />
      </span>
      {label && (
        <span className={`text-sm font-semibold ${checked ? "text-brand-800" : "text-ink-500"}`}>{label}</span>
      )}
    </button>
  );
}

export function Modal({
  open,
  onClose,
  title,
  children,
  wide,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  wide?: boolean;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div
        className={`relative z-10 max-h-[90vh] w-full overflow-y-auto rounded-2xl bg-white p-6 shadow-xl ${
          wide ? "max-w-2xl" : "max-w-md"
        }`}
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold">{title}</h3>
          <button onClick={onClose} className="rounded-lg px-2 py-1 text-ink-500 hover:bg-gray-100">
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function QtyStepper({
  qty,
  onInc,
  onDec,
  small,
}: {
  qty: number;
  onInc: () => void;
  onDec: () => void;
  small?: boolean;
}) {
  const pad = small ? "h-9 w-9" : "h-11 w-11";
  return (
    <div className="inline-flex items-center gap-1 rounded-xl border border-gray-200 bg-white px-1.5 py-1.5">
      <button onClick={onDec} className={`${pad} rounded-lg text-lg font-bold text-ink-500 hover:bg-gray-50`}>
        −
      </button>
      <span className={`${small ? "w-6" : "w-8"} text-center font-bold`}>{qty}</span>
      <button onClick={onInc} className={`${pad} rounded-lg text-lg font-bold text-brand-700 hover:bg-brand-50`}>
        +
      </button>
    </div>
  );
}

export function EmptyState({ icon, title, note }: { icon?: ReactNode; title: string; note?: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white/60 px-6 py-12 text-center">
      <div className="mb-3 text-3xl">{icon ?? "🍽️"}</div>
      <div className="font-bold">{title}</div>
      {note && <div className="mt-1 text-sm text-ink-500">{note}</div>}
    </div>
  );
}

export function VegDot({ diet }: { diet: "VEG" | "NON_VEG" }) {
  return (
    <span
      className={`inline-block h-2.5 w-2.5 rounded-full ${diet === "VEG" ? "bg-green-600" : "bg-red-500"}`}
      title={diet}
    />
  );
}

export const HUE_BG: Record<string, string> = {
  green: "bg-brand-50 text-brand-800",
  amber: "bg-amber-50 text-amber-700",
  blue: "bg-blue-50 text-blue-700",
  red: "bg-red-50 text-red-700",
  purple: "bg-purple-50 text-purple-700",
  orange: "bg-orange-50 text-orange-700",
};
