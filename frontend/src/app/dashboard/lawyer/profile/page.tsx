"use client";

import Link from "next/link";
import { useState } from "react";

export default function LawyerProfileEditPage() {
  const [saved, setSaved] = useState(false);

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-violet-600">Advocate Settings</span>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight mt-1">Edit Advocate Profile</h1>
        </div>
        <Link href="/dashboard/lawyer" className="text-xs font-semibold text-violet-600 hover:text-violet-700">
          ← Back to Dashboard
        </Link>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
        {saved && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-xs font-semibold text-emerald-700">
            ✓ Advocate profile updated successfully!
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Full Advocate Name
            </label>
            <input
              defaultValue="Adv. Rajesh Kumar Sharma"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm outline-none focus:border-violet-500 focus:bg-white focus:ring-2 focus:ring-violet-500/20"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Bar Council License Number
            </label>
            <input
              defaultValue="TS/10492/2012"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm outline-none focus:border-violet-500 focus:bg-white focus:ring-2 focus:ring-violet-500/20"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Practicing Court / City
            </label>
            <input
              defaultValue="High Court of Telangana, Hyderabad"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm outline-none focus:border-violet-500 focus:bg-white focus:ring-2 focus:ring-violet-500/20"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Consultation Fee per Session (₹)
            </label>
            <input
              type="number"
              defaultValue={499}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm outline-none focus:border-violet-500 focus:bg-white focus:ring-2 focus:ring-violet-500/20"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Bio Summary
          </label>
          <textarea
            rows={4}
            defaultValue="Senior advocate with over 14 years of practice specializing in Civil litigation, Property law, and Contractual disputes."
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-sm outline-none focus:border-violet-500 focus:bg-white focus:ring-2 focus:ring-violet-500/20 resize-none"
          />
        </div>

        <button
          type="button"
          onClick={() => setSaved(true)}
          className="rounded-full px-8 py-3 text-xs font-bold text-white shadow-md cursor-pointer"
          style={{ background: "hsl(252,100%,62%)" }}
        >
          Save Profile Changes
        </button>
      </div>
    </div>
  );
}
