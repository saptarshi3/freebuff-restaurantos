import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-surface p-6 text-center">
      <div className="text-6xl">🍽️</div>
      <h1 className="mt-4 text-3xl font-extrabold">Page not found</h1>
      <p className="mt-2 text-ink-500">The page you scanned for does not exist in this demo.</p>
      <Link to="/demo" className="btn-primary mt-6">
        Back to demo gate
      </Link>
    </div>
  );
}
