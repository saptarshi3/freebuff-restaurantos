import { NavLink, Outlet, Navigate } from "react-router-dom";
import {
  LayoutDashboard, Grid3X3, AlignLeft, BookOpen, Users, IndianRupee,
  BarChart3, Settings as SettingsIcon, HelpCircle,
} from "lucide-react";
import { BrandLogo } from "@/components/common/ui";
import { RESTAURANT } from "@/data/seed";
import { useStore } from "@/store/useStore";

const NAV = [
  { to: "/owner/dashboard", label: "Overview", icon: LayoutDashboard },
  { to: "/owner/floor", label: "Floor & tables", icon: Grid3X3 },
  { to: "/owner/orders", label: "Orders", icon: AlignLeft },
  { to: "/owner/menu", label: "Menu", icon: BookOpen },
  { to: "/owner/team", label: "Team", icon: Users },
  { to: "/owner/billing", label: "Billing", icon: IndianRupee },
  { to: "/owner/reports", label: "Reports", icon: BarChart3 },
  { to: "/owner/settings", label: "Settings", icon: SettingsIcon },
];

export default function OwnerLayout() {
  const pending = useStore((s) => s.pendingApplications().length);
  return (
    <div className="flex min-h-screen bg-surface">
      {/* Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-[260px] shrink-0 flex-col justify-between border-r border-gray-100 bg-white px-5 py-6 md:flex">
        <div>
          <div className="mb-6 border-b border-gray-100 pb-5">
            <BrandLogo />
          </div>
          <nav className="flex flex-col gap-1">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    isActive ? "bg-brand-100 text-brand-800" : "text-ink-700 hover:bg-gray-50"
                  }`
                }
              >
                <n.icon className="h-4.5 w-4.5 h-[18px] w-[18px]" />
                {n.label}
                {n.label === "Team" && pending > 0 && (
                  <span className="ml-auto rounded-full bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-700">
                    {pending}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3 rounded-xl px-2 py-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-blue-600">
              <HelpCircle className="h-4 w-4" />
            </div>
            <div className="text-sm">
              <div className="font-semibold">Need a hand?</div>
              <div className="text-xs text-ink-500">We're here to help</div>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-gray-50 p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-700 font-bold text-white">
              R
            </div>
            <div className="text-sm">
              <div className="font-bold">{RESTAURANT.name}</div>
              <div className="text-xs text-ink-500">
                {RESTAURANT.city} · {RESTAURANT.branch}
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="fixed inset-x-0 top-0 z-40 flex items-center justify-between border-b border-gray-100 bg-white px-4 py-3 md:hidden">
        <BrandLogo />
        <NavLink to="/demo" className="text-sm font-semibold text-brand-700">
          Switch role
        </NavLink>
      </div>
      <div className="h-14 md:hidden" />

      {/* Mobile bottom nav */}
      <nav className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-gray-100 bg-white px-2 py-2 md:hidden">
        {NAV.slice(0, 5).map((n) => (
          <NavLink
            key={n.to}
            to={n.to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 rounded-lg px-3 py-1 text-[10px] font-semibold ${
                isActive ? "text-brand-700" : "text-ink-500"
              }`
            }
          >
            <n.icon className="h-5 w-5" />
            {n.label.split(" ")[0]}
          </NavLink>
        ))}
      </nav>

      <main className="min-w-0 flex-1 px-4 py-6 pb-24 md:px-8 md:py-8 md:pb-8">
        <Outlet />
      </main>
    </div>
  );
}

export function RequireOwner() {
  // demo access is open; kept for future auth integration
  return <OwnerLayout />;
}

export function redirectIndex() {
  return <Navigate to="/demo" replace />;
}
