"use client";

import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";

export default function UserDashboardPage() {
  const { user } = useAuth();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-violet-600">Citizen Workspace</span>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight mt-1">
            Welcome, <span className="gradient-text">{user?.fullName || "Legal Seeker"}</span> 👋
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage your legal documents, track consultations, and access AI assistance.
          </p>
        </div>

        <Link
          href="/documents/new"
          className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 shrink-0"
          style={{ background: "hsl(252,100%,62%)" }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Create New Document
        </Link>
      </div>

      {/* Voice AI Shortcut Banner */}
      <div className="bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="space-y-2 text-center sm:text-left">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white">
            🎙️ Voice AI Copilot
          </span>
          <h2 className="text-xl sm:text-2xl font-bold">Ask Anything in Your Language</h2>
          <p className="text-xs sm:text-sm text-violet-100 max-w-lg">
            Speak directly with VidhiSahayak AI in Hindi, Telugu, Tamil, or any of 12+ Indian languages for instant legal clarification.
          </p>
        </div>

        <Link
          href="/chat?speak=1"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold text-violet-700 shadow-lg hover:bg-violet-50 transition-all duration-200 shrink-0"
        >
          <span className="text-base">🎤</span>
          Speak with AI
        </Link>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { label: "Documents Created", value: "3", note: "Saved in your account" },
          { label: "Consultation Sessions", value: "1", note: "Verified Advocate" },
          { label: "AI Conversations", value: "12", note: "Unlimited support" },
          { label: "Languages Enabled", value: "12+", note: "Indian Regional" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
            <p className="text-2xl font-black text-violet-700">{s.value}</p>
            <p className="text-xs font-bold text-slate-800 mt-1">{s.label}</p>
            <p className="text-[11px] text-slate-400 mt-0.5">{s.note}</p>
          </div>
        ))}
      </div>

      {/* Main Workspace Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        
        {/* Document Center */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-violet-50 text-violet-600 font-bold">
                📄
              </div>
              <h2 className="font-bold text-base text-slate-900">Documents &amp; Drafts</h2>
            </div>
            <Link href="/documents" className="text-xs font-semibold text-violet-600 hover:text-violet-700">
              View All →
            </Link>
          </div>

          <div className="space-y-2">
            {[
              { title: "Residential Rental Agreement", date: "Updated yesterday", status: "Ready to Print" },
              { title: "General Name Affidavit", date: "Created 3 days ago", status: "Draft" },
            ].map((d) => (
              <div key={d.title} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div>
                  <p className="text-xs font-bold text-slate-900">{d.title}</p>
                  <p className="text-[10px] text-slate-500">{d.date}</p>
                </div>
                <span className="text-[10px] font-semibold text-violet-700 bg-violet-50 px-2.5 py-1 rounded-full border border-violet-100">
                  {d.status}
                </span>
              </div>
            ))}
          </div>

          <Link
            href="/documents/new"
            className="block text-center rounded-xl border border-dashed border-violet-200 bg-violet-50/50 py-3 text-xs font-bold text-violet-700 hover:bg-violet-50 transition-colors"
          >
            + Create New Legal Document
          </Link>
        </div>

        {/* Lawyer Consultations */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 font-bold">
                ⚖️
              </div>
              <h2 className="font-bold text-base text-slate-900">Lawyer Consultations</h2>
            </div>
            <Link href="/consultation" className="text-xs font-semibold text-violet-600 hover:text-violet-700">
              Find Advocate →
            </Link>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold text-slate-900">Adv. Rajesh Kumar Sharma</p>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                Confirmed
              </span>
            </div>
            <p className="text-[11px] text-slate-500">Tomorrow at 4:00 PM • Video Consultation</p>
          </div>

          <Link
            href="/consultation"
            className="block text-center rounded-xl border border-slate-200 bg-white py-3 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors"
          >
            Book Another Consultation
          </Link>
        </div>

      </div>

    </div>
  );
}
