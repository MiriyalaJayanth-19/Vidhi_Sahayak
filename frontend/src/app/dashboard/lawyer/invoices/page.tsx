"use client";

import Link from "next/link";

export default function LawyerInvoicesPage() {
  const invoices = [
    { id: "INV-2026-089", client: "Suresh Reddy", date: "Sep 01, 2026", amount: "₹499", status: "Paid" },
    { id: "INV-2026-088", client: "Meera Nair", date: "Aug 29, 2026", amount: "₹499", status: "Paid" },
    { id: "INV-2026-087", client: "Anil Kulkarni", date: "Aug 25, 2026", amount: "₹499", status: "Paid" },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-600">Tax &amp; Billing</span>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight mt-1">Legal Fee Invoices</h1>
        </div>
        <Link href="/dashboard/lawyer" className="text-xs font-semibold text-violet-600 hover:text-violet-700">
          ← Back to Dashboard
        </Link>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
        <div className="divide-y divide-slate-100">
          {invoices.map((inv) => (
            <div key={inv.id} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-900">{inv.id} — {inv.client}</p>
                <p className="text-[11px] text-slate-400">{inv.date} • Consultation Fee</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-black text-slate-900">{inv.amount}</span>
                <button
                  type="button"
                  onClick={() => alert(`Downloading Invoice ${inv.id}...`)}
                  className="rounded-full border border-slate-200 px-4 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  Download PDF
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
