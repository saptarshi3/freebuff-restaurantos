import { ReactNode } from "react";
import { NavLink } from "react-router-dom";
import { StatusChip } from "@/components/common/ui";
import { useStore } from "@/store/useStore";

/**
 * Phone-frame shell used by all mobile-first experiences (guest & waiter).
 * Keeps mobile proportions centered on larger screens.
 */
export function MobileShell({
  children,
  footer,
  bottomNav,
}: {
  children: ReactNode;
  footer?: ReactNode;
  bottomNav?: ReactNode;
}) {
  return (
    <div className="flex min-h-screen justify-center bg-gray-200/60 sm:py-6">
      <div className="relative flex min-h-screen w-full max-w-[430px] flex-col bg-white sm:min-h-0 sm:rounded-[2rem] sm:shadow-2xl">
        <div className="sticky top-0 z-30 flex items-center justify-between bg-white px-6 pt-4 text-xs font-semibold text-ink-900">
          <span>9:41</span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-ink-900" />
            <span className="h-2.5 w-6 rounded-sm bg-ink-900" />
          </span>
        </div>
        <div className="flex-1 px-6 pb-4">{children}</div>
        {footer && !bottomNav && (
          <div className="sticky bottom-0 z-30 px-4 pb-4">{footer}</div>
        )}
        {bottomNav && <div className="sticky bottom-0 z-30 border-t border-gray-100 bg-white">{bottomNav}</div>}
      </div>
    </div>
  );
}

export function MobileBackLink({ to, label }: { to: string; label: string }) {
  return (
    <NavLink to={to} className="mb-6 mt-2 inline-flex items-center gap-1 text-sm font-bold text-brand-700">
      ‹ {label}
    </NavLink>
  );
}

export function WaiterBottomNav() {
  return (
    <nav className="flex items-center justify-around px-4 py-4 text-sm font-semibold">
      <NavLink to="/waiter/home" className={({ isActive }) => (isActive ? "text-brand-700" : "text-ink-500")}>
        Tables
      </NavLink>
      <NavLink to="/waiter/requests" className={({ isActive }) => (isActive ? "text-brand-700" : "text-ink-500")}>
        Requests
      </NavLink>
      <NavLink to="/waiter/profile" className={({ isActive }) => (isActive ? "text-brand-700" : "text-ink-500")}>
        Profile
      </NavLink>
    </nav>
  );
}

/** Small helper for waiter table tiles */
export function TableTileStatus({ status }: { status: Parameters<typeof StatusChip>[0]["status"] }) {
  return <StatusChip status={status} />;
}

export function useCurrentWaiter() {
  const users = useStore((s) => s.users);
  return users.find((u) => u.id === "u-riya")!;
}
