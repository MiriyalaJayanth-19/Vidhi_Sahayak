"use client";

import Link from "next/link";

export default function LawyerCasesPage() {
  const cases = [
    { id: "CAS-891", client: "Suresh Reddy", type: "Property Deed Review", status: "Active", date: "Today, 4:00 PM", fee: "₹499" },
    { id: "CAS-892", client: "Meera Nair", type: "Rental Dispute Consultation", status: "Scheduled", date: "Tomorrow, 11:30 AM", fee: "₹499" },
    { id: "CAS-885", client: "Anil Kulkarni", type: "Affidavit Verification", status: "Completed", date: "Yesterday", fee: "₹499" },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-violet-600">Client Consultations</span>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight mt-1">Active Client Cases</h1>
        </div>
        <Link href="/dashboard/lawyer" className="text-xs font-semibold text-violet-600 hover:text-violet-700">
          ← Back to Dashboard
        </Link>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
        <div className="divide-y divide-slate-100">
          {cases.map((c) => (
            <div key={c.id} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-violet-700">{c.id}</span>
                  <span className="text-sm font-bold text-slate-900">{c.client}</span>
                  <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                    {c.status}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">{c.type} • {c.date}</p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-sm font-black text-slate-900">{c.fee}</span>
                <button
                  type="button"
                  className="rounded-full border border-slate-200 px-4 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  Join Meeting
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
