import { useState } from "react";
import { MobileShell } from "@/layouts/MobileShell";
import { useStore } from "@/store/useStore";
import { RESTAURANT } from "@/data/seed";

type Step = "phone" | "otp" | "details" | "pending";

export default function WaiterOnboarding() {
  const s = useStore();
  const [step, setStep] = useState<Step>("phone");
  const [invite, setInvite] = useState(RESTAURANT.inviteCode);
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [doc, setDoc] = useState<string | null>(null);
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");

  const sendOtp = () => {
    if (phone.replace(/\D/g, "").length < 10) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }
    if (invite.trim() !== RESTAURANT.inviteCode) {
      setError(`Invalid invite code. Demo code: ${RESTAURANT.inviteCode}`);
      return;
    }
    setError("");
    setStep("otp");
  };

  const verify = () => {
    if (otp !== RESTAURANT.demoOtp) {
      setError(`Demo OTP is ${RESTAURANT.demoOtp}`);
      return;
    }
    setError("");
    setStep("details");
  };

  if (step === "phone") {
    return (
      <MobileShell>
        <div className="mt-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-700 text-2xl font-bold text-white">T</div>
        <h1 className="mt-4 text-4xl font-extrabold">Join your team</h1>
        <p className="mt-2 text-ink-500">Register with the invite link shared by your restaurant.</p>

        <label className="mt-8 block font-bold">Restaurant invite code</label>
        <input className="input mt-2" value={invite} onChange={(e) => setInvite(e.target.value)} placeholder="Enter your invite code" />

        <label className="mt-5 block font-bold">Your mobile number</label>
        <input className="input mt-2" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98765 43210" />

        {error && <p className="mt-2 text-sm font-semibold text-red-600">{error}</p>}

        <button className="btn-primary mt-5 w-full bg-brand-100 !text-brand-800 hover:bg-brand-200" onClick={sendOtp}>
          Send verification code
        </button>
        <p className="mt-3 text-center text-xs text-ink-400">Demo OTP — no SMS is sent. Use {RESTAURANT.demoOtp}.</p>
      </MobileShell>
    );
  }

  if (step === "otp") {
    return (
      <MobileShell>
        <h1 className="mt-8 text-3xl font-extrabold">Verify your number</h1>
        <p className="mt-2 text-ink-500">We sent a 4-digit code to {phone}. (Demo: {RESTAURANT.demoOtp})</p>
        <input
          className="input mt-6 text-center text-2xl tracking-[0.5em]"
          maxLength={4}
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          placeholder="••••"
        />
        {error && <p className="mt-2 text-sm font-semibold text-red-600">{error}</p>}
        <button className="btn-primary mt-5 w-full" onClick={verify}>Verify</button>
      </MobileShell>
    );
  }

  if (step === "details") {
    return (
      <MobileShell>
        <h1 className="mt-8 text-3xl font-extrabold">A few details</h1>
        <label className="mt-6 block font-bold">Full name</label>
        <input className="input mt-2" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
        <label className="mt-4 block font-bold">Email address</label>
        <input className="input mt-2" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />

        <button className="mt-5 w-full rounded-xl bg-blue-50 p-4 text-left" onClick={() => setDoc(doc ?? "id-document.pdf")}>
          <div className="font-bold text-blue-700">Upload your ID document</div>
          <div className="mt-1 text-xs text-blue-600">JPG or PDF · Your restaurant admin reviews it</div>
          {doc && <div className="mt-2 text-sm font-semibold text-green-700">✓ {doc}</div>}
        </button>

        <button
          className="btn-primary mt-6 w-full"
          disabled={!name || !doc}
          onClick={() => {
            s.submitWaiterApplication({ name, phone, email, docName: doc! });
            setStep("pending");
          }}
        >
          Submit for approval
        </button>
        <p className="mt-3 text-center text-xs text-ink-400">Your account becomes active after your admin approves it.</p>
      </MobileShell>
    );
  }

  return (
    <MobileShell>
      <div className="mt-16 flex flex-col items-center text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-amber-100 text-4xl">⏳</div>
        <h1 className="mt-6 text-3xl font-extrabold">Application pending</h1>
        <p className="mt-3 text-ink-500">
          Thanks{name ? ` ${name.split(" ")[0]}` : ""}! The owner has been notified. Your access becomes
          active once your registration is approved.
        </p>
        <div className="mt-6 w-full rounded-2xl bg-gray-50 p-4 text-left text-sm">
          <div className="flex justify-between py-1"><span className="text-ink-500">Restaurant</span><span className="font-semibold">{RESTAURANT.name}</span></div>
          <div className="flex justify-between py-1"><span className="text-ink-500">Phone</span><span className="font-semibold">{phone}</span></div>
          <div className="flex justify-between py-1"><span className="text-ink-500">Status</span><span className="chip-amber">PENDING</span></div>
        </div>
        <a href="/owner/team" className="btn-outline mt-4 w-full">Owner: review applications →</a>
        <a href="/demo" className="btn-outline mt-2 w-full">Back to demo gate</a>
      </div>
    </MobileShell>
  );
}
