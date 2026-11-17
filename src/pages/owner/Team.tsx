import { useState } from "react";
import { UserPlus, Users, IndianRupee, FileText, Ban, Play } from "lucide-react";
import { PageHeader, Modal } from "@/components/common/ui";
import { useStore } from "@/store/useStore";
import { rupee, timeAgo } from "@/utils/format";

export default function Team() {
  const s = useStore();
  const [rejecting, setRejecting] = useState<string | null>(null);
  const [reason, setReason] = useState("");
  const [inviteOpen, setInviteOpen] = useState(false);
  const pending = s.pendingApplications();
  const active = s.activeStaff();
  const collected = s.collectedToday();
  const paidCount = s.payments.filter((p) => p.status === "PAID").length;
  const recentPayments = [...s.payments].sort((a, b) => b.at - a.at).slice(0, 6);

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        title="Team & payments"
        subtitle="Approve your staff and keep track of every payment."
        action={
          <button className="btn-primary" onClick={() => setInviteOpen(true)}>
            <UserPlus className="h-4 w-4" /> Invite staff
          </button>
        }
      />

      <div className="mt-6 grid max-w-3xl gap-4 sm:grid-cols-3">
        <div className="card p-5">
          <div className="text-3xl font-extrabold text-amber-600">{pending.length}</div>
          <div className="mt-1 text-sm text-ink-500">Waiting for approval</div>
        </div>
        <div className="card p-5">
          <div className="text-3xl font-extrabold text-brand-800">{active.length}</div>
          <div className="mt-1 text-sm text-ink-500">Active team members</div>
        </div>
        <div className="card p-5">
          <div className="text-3xl font-extrabold text-purple-700">{rupee(collected)}</div>
          <div className="mt-1 text-sm text-ink-500">Collected today</div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* people to review + team */}
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">People to review</h2>
              <p className="text-sm text-ink-500">Check each registration before giving access.</p>
            </div>
            {pending.length > 0 && <span className="chip-amber">{pending.length} pending</span>}
          </div>
          <div className="mt-4 flex flex-col gap-4">
            {pending.map((u) => (
              <div key={u.id} className="rounded-2xl bg-gray-50 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                    {initials(u.name)}
                  </div>
                  <div>
                    <div className="font-bold">{u.name}</div>
                    <div className="text-xs text-ink-500">
                      Waiter · Applied {u.appliedAt ? timeAgo(u.appliedAt) : "recently"}
                    </div>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <span className="chip-green">Document received</span>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600">
                    <FileText className="h-3.5 w-3.5" /> {u.docName}
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <button className="btn-primary" onClick={() => s.approveApplication(u.id)}>Approve</button>
                  <button className="btn-outline text-red-600" onClick={() => setRejecting(u.id)}>
                    Reject with reason
                  </button>
                </div>
              </div>
            ))}
            {pending.length === 0 && (
              <p className="rounded-xl bg-gray-50 p-4 text-sm text-ink-500">
                No pending applications. New waiter registrations from{" "}
                <span className="font-semibold">/waiter/onboarding</span> appear here.
              </p>
            )}
          </div>

          <h2 className="mt-8 text-xl font-bold">Active team members</h2>
          <div className="mt-3 divide-y divide-gray-100">
            {active.map((u) => (
              <div key={u.id} className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-800">
                    {initials(u.name)}
                  </div>
                  <div>
                    <div className="text-sm font-bold">{u.name} <span className="ml-1 text-xs font-medium text-ink-400">{u.role}</span></div>
                    <div className="text-xs text-ink-500">{u.phone} · {u.shift} shift</div>
                  </div>
                </div>
                <div className="flex gap-2">
                  {u.status === "ACTIVE" && u.role === "waiter" && (
                    <button className="btn-outline px-3 py-1.5 text-xs" onClick={() => s.suspendStaff(u.id)}>
                      <Ban className="h-3.5 w-3.5" /> Suspend
                    </button>
                  )}
                  {u.status === "SUSPENDED" && (
                    <button className="btn-primary px-3 py-1.5 text-xs" onClick={() => s.reactivateStaff(u.id)}>
                      <Play className="h-3.5 w-3.5" /> Reactivate
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* payments */}
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">Recent payments</h2>
              <p className="text-sm text-ink-500">Every payment is recorded against its bill.</p>
            </div>
            <span className="chip-green">Today</span>
          </div>

          <div className="mt-4 flex items-center justify-between rounded-2xl bg-brand-50 p-5">
            <div>
              <div className="text-sm font-semibold text-brand-900">Total collected today</div>
              <div className="mt-1 text-3xl font-extrabold text-brand-800">{rupee(collected)}</div>
            </div>
            <div className="text-sm font-semibold text-brand-800">{paidCount} successful payments</div>
          </div>

          <table className="mt-4 w-full text-sm">
            <thead>
              <tr className="text-left text-xs font-bold uppercase tracking-wide text-ink-400">
                <th className="pb-2">Table</th>
                <th className="pb-2">Method</th>
                <th className="pb-2">Amount</th>
                <th className="pb-2">Status</th>
                <th className="pb-2"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recentPayments.map((p) => (
                <tr key={p.id}>
                  <td className="py-3 font-bold">{p.tableId}</td>
                  <td className="py-3 text-ink-700">{p.method}</td>
                  <td className="py-3 font-semibold">{rupee(p.amount)}</td>
                  <td className="py-3">
                    <span className={p.status === "PAID" ? "chip-green" : "chip-amber"}>{p.status === "PAID" ? "Paid" : "Pending"}</span>
                  </td>
                  <td className="py-3 text-right">
                    {p.status === "PENDING" && (
                      <button className="btn-outline px-3 py-1.5 text-xs" onClick={() => s.recordCounterPayment(p.billId)}>
                        Record cash
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <button className="btn-outline mt-5 w-full" onClick={() => setInviteOpen(true)}>
            Record a cash or counter payment
          </button>
        </div>
      </div>

      {/* reject modal */}
      <Modal open={!!rejecting} onClose={() => setRejecting(null)} title="Reject application">
        <label className="text-sm font-semibold">Reason</label>
        <textarea className="input mt-2" rows={3} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. Documents could not be verified" />
        <div className="mt-5 grid grid-cols-2 gap-3">
          <button className="btn-outline" onClick={() => setRejecting(null)}>Cancel</button>
          <button
            className="btn-primary bg-red-600 hover:bg-red-700"
            onClick={() => {
              if (rejecting) s.rejectApplication(rejecting, reason || "Application rejected by owner");
              setRejecting(null);
              setReason("");
            }}
          >
            Reject
          </button>
        </div>
      </Modal>

      {/* invite modal */}
      <Modal open={inviteOpen} onClose={() => setInviteOpen(false)} title="Invite a team member">
        <p className="text-sm text-ink-500">
          Share the waiter registration link with your new team member. Their application will appear
          above for approval.
        </p>
        <div className="mt-4 rounded-xl bg-gray-50 p-4 text-sm">
          <div className="font-semibold">Registration link</div>
          <code className="text-brand-700">/waiter/onboarding</code>
          <div className="mt-2 font-semibold">Invite code</div>
          <code className="text-brand-700">GARDEN-TBL</code>
        </div>
        <button className="btn-primary mt-5 w-full" onClick={() => setInviteOpen(false)}>Done</button>
      </Modal>
    </div>
  );
}

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}
