import { useState } from "react";
import { Link } from "react-router-dom";
import { BadgeCheck, FileUp, Hourglass, ArrowLeft } from "lucide-react";
import { MobileShell } from "@/layouts/MobileShell";
import { BrandLogo } from "@/components/common/ui";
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

  const back = () => {
    setError("");
    if (step === "otp") setStep("phone");
    else if (step === "details") setStep("otp");
  };

  return (
    <MobileShell tone="cream">
      <div className="flex items-center justify-between pt-5">
        <BrandLogo subtitle="TEAM ACCESS" />
        {step !== "pending" && (
          <button
            onClick={back}
            className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-bold text-ink-700"
          >
            {step === "phone" ? <Link to="/demo" className="inline-flex items-center gap-1"><ArrowLeft className="h-3.5 w-3.5" /> Demo</Link> : "Back"}
          </button>
        )}
      </div>

      {step === "phone" && (
        <div className="pb-6 pt-8">
          <div className="eyebrow">Join your team</div>
          <h1 className="mt-1 text-[30px] font-extrabold leading-tight tracking-[-0.02em]">Start your shift with TableFlow</h1>
          <p className="mt-2 text-sm text-ink-500">Register with the invite link shared by your restaurant.</p>

          <label className="mt-7 block field-label">Restaurant invite code</label>
          <input className="input mt-2" value={invite} onChange={(e) => setInvite(e.target.value)} placeholder="Enter your invite code" />

          <label className="mt-4 block field-label">Your mobile number</label>
          <input className="input mt-2" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98765 43210" inputMode="tel" />

          {error && <p className="mt-2 text-xs font-semibold text-coral-600">{error}</p>}

          <button className="btn-primary mt-5 w-full py-3.5" onClick={sendOtp}>
            Send verification code
          </button>
          <p className="mt-3 text-center text-[11px] text-ink-400">
            Demo OTP — no SMS is sent. Use {RESTAURANT.demoOtp}.
          </p>
        </div>
      )}

      {step === "otp" && (
        <div className="pb-6 pt-8">
          <div className="eyebrow">Verification</div>
          <h1 className="mt-1 text-[30px] font-extrabold leading-tight tracking-[-0.02em]">Verify your number</h1>
          <p className="mt-2 text-sm text-ink-500">
            We sent a 4-digit code to {phone}. (Demo: {RESTAURANT.demoOtp})
          </p>
          <input
            className="input mt-6 text-center text-2xl font-extrabold tracking-[0.5em]"
            maxLength={4}
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="••••"
            inputMode="numeric"
          />
          {error && <p className="mt-2 text-xs font-semibold text-coral-600">{error}</p>}
          <button className="btn-primary mt-5 w-full py-3.5" onClick={verify}>Verify</button>
        </div>
      )}

      {step === "details" && (
        <div className="pb-6 pt-8">
          <div className="eyebrow">Almost there</div>
          <h1 className="mt-1 text-[30px] font-extrabold leading-tight tracking-[-0.02em]">A few details</h1>

          <label className="mt-6 block field-label">Full name</label>
          <input className="input mt-2" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />

          <label className="mt-4 block field-label">Email address</label>
          <input className="input mt-2" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" inputMode="email" />

          <button
            className="mt-4 w-full rounded-2xl border border-blue-100 bg-blue-50 p-4 text-left"
            onClick={() => setDoc(doc ?? "id-document.pdf")}
          >
            <div className="flex items-center gap-2 text-sm font-bold text-blue-700">
              <FileUp className="h-4 w-4" /> Upload your ID document
            </div>
            <div className="mt-1 text-[11px] text-blue-600">JPG or PDF · Your restaurant admin reviews it</div>
            {doc && <div className="mt-2 text-xs font-semibold text-mint-700">✓ {doc}</div>}
          </button>

          <button
            className="btn-primary mt-5 w-full py-3.5"
            disabled={!name || !doc}
            onClick={() => {
              s.submitWaiterApplication({ name, phone, email, docName: doc! });
              setStep("pending");
            }}
          >
            Submit for approval
          </button>
          <p className="mt-3 text-center text-[11px] text-ink-400">
            Your account becomes active after your admin approves it.
          </p>
        </div>
      )}

      {step === "pending" && (
        <div className="flex flex-col items-center pb-6 pt-14 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-amber-50 text-amber-600">
            <Hourglass className="h-8 w-8" />
          </div>
          <h1 className="mt-6 text-[28px] font-extrabold tracking-[-0.02em]">Application pending</h1>
          <p className="mt-3 text-sm text-ink-500">
            Thanks{name ? ` ${name.split(" ")[0]}` : ""}! The owner has been notified. Your access becomes
            active once your registration is approved.
          </p>
          <div className="mt-6 w-full divide-y divide-line/70 rounded-2xl bg-white px-4 text-left text-sm ring-1 ring-line/70">
            <div className="flex justify-between gap-3 py-3"><span className="text-ink-500">Restaurant</span><span className="font-semibold">{RESTAURANT.name}</span></div>
            <div className="flex justify-between gap-3 py-3"><span className="text-ink-500">Phone</span><span className="font-semibold">{phone}</span></div>
            <div className="flex justify-between gap-3 py-3"><span className="text-ink-500">Status</span><span className="chip-amber">PENDING</span></div>
          </div>
          <Link to="/owner/team" className="btn-dark mt-4 w-full justify-center">
            <BadgeCheck className="h-4 w-4" /> Owner: review applications
          </Link>
          <Link to="/demo" className="btn-outline mt-2 w-full">Back to demo gate</Link>
        </div>
      )}
    </MobileShell>
  );
}
