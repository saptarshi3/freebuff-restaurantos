import { Link } from "react-router-dom";
import { BrandLogo } from "@/components/common/ui";

export default function Login() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface p-6">
      <div className="card w-full max-w-md p-8 text-center">
        <div className="mb-4 flex justify-center">
          <BrandLogo />
        </div>
        <h1 className="text-2xl font-extrabold">Sign in</h1>
        <p className="mt-2 text-sm text-ink-500">
          This demo build uses shared demo data — real authentication arrives with the
          Spring Boot backend. Use the demo gate to explore all roles.
        </p>
        <Link to="/demo" className="btn-primary mt-6 w-full">
          Open demo experiences
        </Link>
      </div>
    </div>
  );
}
