import { Link } from "react-router-dom";
import { UtensilsCrossed, CookingPot, ConciergeBell, QrCode } from "lucide-react";
import { BrandLogo } from "@/components/common/ui";
import { RESTAURANT } from "@/data/seed";

export default function DemoGate() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface p-6">
      <div className="w-full max-w-4xl">
        <div className="mb-10 text-center">
          <div className="mb-6 flex justify-center">
            <BrandLogo />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">
            Choose an experience
          </h1>
          <p className="mt-2 text-ink-500">
            Demo access to the connected {RESTAURANT.name} workspace — no login required.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <RoleCard
            to="/owner/dashboard"
            icon={<UtensilsCrossed className="h-6 w-6" />}
            title="Owner / Manager"
            desc="Dashboard, live floor map, menu, team approvals and payments."
            accent="bg-brand-700 text-white"
          />
          <RoleCard
            to="/kitchen/orders"
            icon={<CookingPot className="h-6 w-6" />}
            title="Kitchen"
            desc="Simple order queue — accept, prepare, mark ready."
            accent="bg-orange-100 text-orange-700"
          />
          <RoleCard
            to="/waiter/home"
            icon={<ConciergeBell className="h-6 w-6" />}
            title="Waiter (mobile)"
            desc="Your shift, assigned tables, service requests, cleaning flow."
            accent="bg-blue-100 text-blue-700"
          />
          <RoleCard
            to="/guest/t/T08"
            icon={<QrCode className="h-6 w-6" />}
            title="Guest — scan & order (mobile)"
            desc="Browse the QR menu at Table 08, order, track and pay."
            accent="bg-amber-100 text-amber-700"
          />
        </div>

        <p className="mt-8 text-center text-sm text-ink-500">
          Staff joining the team?{" "}
          <Link to="/waiter/onboarding" className="font-semibold text-brand-700">
            Register as a waiter →
          </Link>
        </p>
      </div>
    </div>
  );
}

function RoleCard({
  to,
  icon,
  title,
  desc,
  accent,
}: {
  to: string;
  icon: React.ReactNode;
  title: string;
  desc: string;
  accent: string;
}) {
  return (
    <Link
      to={to}
      className="card group flex items-start gap-4 p-6 transition hover:-translate-y-0.5 hover:shadow-lg"
    >
      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${accent}`}>{icon}</div>
      <div>
        <div className="text-lg font-bold group-hover:text-brand-700">{title}</div>
        <p className="mt-1 text-sm text-ink-500">{desc}</p>
      </div>
    </Link>
  );
}
