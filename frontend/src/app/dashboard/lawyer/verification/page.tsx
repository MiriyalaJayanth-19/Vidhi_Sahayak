"use client";

import Link from "next/link";
import { useState } from "react";

export default function LawyerVerificationPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-emerald-600">Compliance &amp; Trust</span>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight mt-1">Bar Council Verification</h1>
        </div>
        <Link href="/dashboard/lawyer" className="text-xs font-semibold text-violet-600 hover:text-violet-700">
          ← Back to Dashboard
        </Link>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
        <div className="flex items-center gap-3 p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-600 text-white font-bold text-xs shrink-0">
            ✓
          </div>
          <div>
            <p className="text-xs font-bold text-emerald-900">Current Status: Verified Advocate</p>
            <p className="text-[11px] text-emerald-700">Your Bar Council identity is verified for online consultations.</p>
          </div>
        </div>

        {submitted && (
          <div className="rounded-xl bg-violet-50 border border-violet-200 p-4 text-xs font-semibold text-violet-700">
            Re-verification documents uploaded! Our team will review within 24 hours.
          </div>
        )}

        <div className="space-y-4">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Required Proof Documents</h2>
          
          <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 text-center space-y-2 hover:border-violet-300 transition-colors">
            <div className="text-2xl">🆔</div>
            <p className="text-xs font-bold text-slate-800">Upload Bar Council ID Card / Enrollment Certificate</p>
            <p className="text-[11px] text-slate-400">PDF, PNG, JPG (Max 5MB)</p>
            <button
              type="button"
              onClick={() => setSubmitted(true)}
              className="inline-block mt-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Choose File
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
