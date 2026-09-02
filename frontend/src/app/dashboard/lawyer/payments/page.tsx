"use client";

import Link from "next/link";

export default function LawyerPaymentsPage() {
  const payouts = [
    { id: "PAY-9041", date: "Sep 01, 2026", amount: "₹14,500", status: "Transferred", bank: "HDFC Bank (•••• 4012)" },
    { id: "PAY-8820", date: "Aug 15, 2026", amount: "₹18,200", status: "Transferred", bank: "HDFC Bank (•••• 4012)" },
    { id: "PAY-8711", date: "Aug 01, 2026", amount: "₹15,800", status: "Transferred", bank: "HDFC Bank (•••• 4012)" },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-emerald-600">Earnings &amp; Payouts</span>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight mt-1">Payment History</h1>
        </div>
        <Link href="/dashboard/lawyer" className="text-xs font-semibold text-violet-600 hover:text-violet-700">
          ← Back to Dashboard
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
          <p className="text-xs font-bold text-slate-500 uppercase">Available Payout</p>
          <p className="text-3xl font-black text-violet-700 mt-1">₹4,800</p>
          <p className="text-[11px] text-slate-400 mt-1">Next payout: Sep 15</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
          <p className="text-xs font-bold text-slate-500 uppercase">Total Earned</p>
          <p className="text-3xl font-black text-slate-900 mt-1">₹48,500</p>
          <p className="text-[11px] text-slate-400 mt-1">100% direct bank deposit</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
          <p className="text-xs font-bold text-slate-500 uppercase">Payout Method</p>
          <p className="text-sm font-bold text-slate-900 mt-1">HDFC Bank (•••• 4012)</p>
          <p className="text-[11px] text-emerald-600 font-semibold mt-1">✓ Verified Account</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
        <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Past Transfers</h2>
        <div className="divide-y divide-slate-100">
          {payouts.map((p) => (
            <div key={p.id} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-900">{p.amount} — {p.bank}</p>
                <p className="text-[11px] text-slate-400">{p.id} • {p.date}</p>
              </div>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                {p.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
