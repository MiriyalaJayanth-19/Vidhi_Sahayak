"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { LAWYERS } from "@/lib/lawyers";

export default function LawyerProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = React.use(params);
  const found = LAWYERS.find((l) => l.id === id);

  const lawyer = found || {
    id,
    name: "Adv. Rajesh Kumar Sharma",
    practices: ["Civil Litigation", "Property Disputes", "Land Acquisition", "Consumer Protection"],
    experienceYears: 14,
    location: "High Court of Telangana, Hyderabad",
    fee: 499,
  };

  const demoImgs: Record<string, string> = {
    lawyer1: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=800&auto=format&fit=crop",
    lawyer2: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop",
    lawyer3: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=800&auto=format&fit=crop",
  };

  const avatar = demoImgs[lawyer.id] || "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=800&auto=format&fit=crop";

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <div className="mb-6 flex items-center gap-2 text-xs font-medium text-slate-500">
          <Link href="/" className="hover:text-violet-600">Home</Link>
          <span>/</span>
          <Link href="/lawyers" className="hover:text-violet-600">Advocates</Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold">{lawyer.name}</span>
        </div>

        {/* Advocate Profile Card Header */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-lg overflow-hidden mb-8">
          <div className="h-36 bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 relative">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,white,transparent_70%)]" />
          </div>

          <div className="px-6 pb-6 relative flex flex-col md:flex-row md:items-end justify-between gap-6 -mt-16 sm:-mt-20">
            <div className="flex flex-col sm:flex-row items-center sm:items-end gap-5 text-center sm:text-left">
              <div className="relative h-28 w-28 sm:h-36 sm:w-36 rounded-2xl overflow-hidden border-4 border-white shadow-xl bg-slate-100 shrink-0">
                <Image src={avatar} alt={lawyer.name} fill className="object-cover" />
              </div>
              
              <div className="space-y-1 sm:mb-2">
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <h1 className="text-2xl sm:text-3xl font-black text-slate-900">{lawyer.name}</h1>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Verified
                  </span>
                </div>
                <p className="text-sm font-medium text-slate-600 flex items-center justify-center sm:justify-start gap-1.5">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {lawyer.location}
                </p>
                <p className="text-xs text-slate-400 font-mono">Bar Council Reg: TS/10492/2012</p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center justify-center gap-3 shrink-0">
              <Link
                href={`/consultation/book/${lawyer.id}`}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5"
                style={{ background: "hsl(252,100%,62%)", boxShadow: "0 4px 16px hsla(252,100%,62%,0.4)" }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.38 2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Book Consultation (₹{lawyer.fee})
              </Link>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          
          {/* Left 2 Cols: Details & Bio */}
          <div className="md:col-span-2 space-y-6">
            
            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4 bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm text-center">
              <div>
                <div className="text-xl font-black text-violet-700">{lawyer.experienceYears}+ Yrs</div>
                <div className="text-xs font-medium text-slate-500 mt-0.5">Experience</div>
              </div>
              <div className="border-x border-slate-100">
                <div className="text-xl font-black text-slate-900">4.9 ★</div>
                <div className="text-xs font-medium text-slate-500 mt-0.5">Rating (120+ cases)</div>
              </div>
              <div>
                <div className="text-xl font-black text-emerald-600">98%</div>
                <div className="text-xs font-medium text-slate-500 mt-0.5">Success Rate</div>
              </div>
            </div>

            {/* About & Practice Areas */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-6">
              <div>
                <h2 className="text-base font-bold text-slate-900 mb-3">About Advocate</h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Adv. {lawyer.name.replace("Adv. ", "")} is a senior practicing advocate with over {lawyer.experienceYears} years of expertise in handling civil disputes, real estate legal compliance, contract drafting, and representation before High Courts &amp; District Tribunals across India. Known for clear legal strategy and fast turnarounds.
                </p>
              </div>

              <div>
                <h2 className="text-base font-bold text-slate-900 mb-3">Areas of Practice</h2>
                <div className="flex flex-wrap gap-2">
                  {lawyer.practices.map((p) => (
                    <span
                      key={p}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-violet-50 border border-violet-100 px-3 py-1.5 text-xs font-semibold text-violet-700"
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                        <path d="M22 4 12 14.01l-3-3" />
                      </svg>
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-base font-bold text-slate-900 mb-3">Consultation Modes</h2>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { mode: "Phone Call", desc: "Instant voice consultation" },
                    { mode: "Video Call", desc: "Face-to-face HD consultation" },
                    { mode: "In-Person", desc: "Chamber meeting" },
                  ].map((m) => (
                    <div key={m.mode} className="rounded-xl border border-slate-100 bg-slate-50/50 p-3 text-center">
                      <p className="text-xs font-bold text-slate-900">{m.mode}</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">{m.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* Right Col: Consultation Booking Sidebar */}
          <div>
            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-md sticky top-24 space-y-5">
              <h3 className="text-base font-bold text-slate-900">Schedule Consultation</h3>
              
              <div className="rounded-xl bg-violet-50 p-4 border border-violet-100">
                <p className="text-xs text-violet-700 font-medium">Session Fee</p>
                <p className="text-3xl font-black text-violet-700 mt-0.5">
                  ₹{lawyer.fee} <span className="text-xs font-medium text-slate-500">/ 30 mins</span>
                </p>
                <p className="text-[11px] text-slate-500 mt-1">100% confidential &amp; secure booking</p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2.5 text-xs text-slate-600">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-emerald-500">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  Instant appointment confirmation
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-600">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-emerald-500">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  Verified Bar Council Member
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-600">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-emerald-500">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  Document pre-review included
                </div>
              </div>

              <Link
                href={`/consultation/book/${lawyer.id}`}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full py-3 text-sm font-bold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5"
                style={{ background: "hsl(252,100%,62%)" }}
              >
                Proceed to Book
              </Link>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
