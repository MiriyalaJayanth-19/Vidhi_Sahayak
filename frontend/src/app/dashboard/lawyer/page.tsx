"use client";

import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";

export default function LawyerDashboardPage() {
  const { user } = useAuth();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-emerald-600">Advocate Portal</span>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight mt-1">
            Advocate <span className="gradient-text">{user?.fullName || "Dashboard"}</span>
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage your legal profile, active cases, client appointments, and fee payouts.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/dashboard/lawyer/verification"
            className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-4 py-2 text-xs font-bold text-emerald-700"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M20 6 9 17l-5-5" />
            </svg>
            Bar Council Status: Verified
          </Link>
        </div>
      </div>

      {/* Analytics Counter Row */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { label: "Active Consultations", value: "8", note: "Pending this week" },
          { label: "Completed Cases", value: "142", note: "Total client reviews" },
          { label: "Monthly Earnings", value: "₹48,500", note: "Payout on 1st" },
          { label: "Advocate Rating", value: "4.9 ★", note: "High satisfaction" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
            <p className="text-2xl font-black text-slate-900">{s.value}</p>
            <p className="text-xs font-bold text-slate-700 mt-1">{s.label}</p>
            <p className="text-[11px] text-slate-400 mt-0.5">{s.note}</p>
          </div>
        ))}
      </div>

      {/* Main Portal Sections Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        
        {/* Profile & Verification */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-violet-50 text-violet-600 font-bold">
                📜
              </div>
              <h2 className="font-bold text-base text-slate-900">Profile &amp; Verification</h2>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed mb-3">
              Keep your Bar Council License, practicing court, specialization areas, and consultation fees updated.
            </p>
          </div>

          <div className="flex gap-2">
            <Link
              href="/dashboard/lawyer/profile"
              className="flex-1 text-center rounded-full border border-slate-200 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Edit Profile
            </Link>
            <Link
              href="/dashboard/lawyer/verification"
              className="flex-1 text-center rounded-full py-2 text-xs font-bold text-white shadow-sm"
              style={{ background: "hsl(252,100%,62%)" }}
            >
              Verify ID
            </Link>
          </div>
        </div>

        {/* Cases */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 font-bold">
                ⚖️
              </div>
              <h2 className="font-bold text-base text-slate-900">Active Client Cases</h2>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed mb-3">
              Track open matters, scheduled video meetings, and document review requests from citizens.
            </p>
          </div>

          <Link
            href="/dashboard/lawyer/cases"
            className="block text-center rounded-full border border-slate-200 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors"
          >
            Manage Cases (8 Active)
          </Link>
        </div>

        {/* Payments & Invoices */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 font-bold">
                💳
              </div>
              <h2 className="font-bold text-base text-slate-900">Earnings &amp; Invoices</h2>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed mb-3">
              View consultation payouts, download GST invoices, and track pending account transfers.
            </p>
          </div>

          <div className="flex gap-2">
            <Link
              href="/dashboard/lawyer/payments"
              className="flex-1 text-center rounded-full border border-slate-200 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Payments
            </Link>
            <Link
              href="/dashboard/lawyer/invoices"
              className="flex-1 text-center rounded-full border border-slate-200 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Invoices
            </Link>
          </div>
        </div>

      </div>

    </div>
  );
}
