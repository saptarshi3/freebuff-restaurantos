import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/common/ui";

export default function Login() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface p-5">
      <div className="w-full max-w-md">
        <div className="mb-5 flex justify-center">
          <BrandLogo />
        </div>
        <div className="card p-7 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <h1 className="mt-4 text-2xl font-extrabold tracking-[-0.02em]">Sign in</h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-500">
            This demo build uses shared demo data — real authentication arrives with the
            Spring Boot backend. Use the demo gate to explore all roles.
          </p>
          <Link to="/demo" className="btn-primary mt-6 w-full">
            Open demo experiences <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
