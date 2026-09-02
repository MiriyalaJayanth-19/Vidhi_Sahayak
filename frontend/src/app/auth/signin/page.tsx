"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, Suspense } from "react";
import { useAuth } from "@/contexts/AuthContext";

/* ─── Eye icon helpers ─────────────────────────────────────────── */
function EyeOpen() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}
function EyeOff() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
      <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
      <line x1="2" x2="22" y1="2" y2="22" />
    </svg>
  );
}

function SignInForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const redirectTo = searchParams.get("redirectTo") || "/dashboard";

  async function onSignIn(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const errorMessage = await signIn(email, password);
    setLoading(false);
    if (errorMessage) {
      setError(errorMessage);
      return;
    }
    router.push(redirectTo);
  }

  const FEATURES = [
    { icon: "📄", title: "500+ Templates", desc: "Ready-to-print legal documents" },
    { icon: "🗣️", title: "12+ Languages", desc: "Hindi, Telugu, Tamil & more" },
    { icon: "⚖️", title: "Verified Lawyers", desc: "Consult expert advocates" },
    { icon: "🤖", title: "24/7 AI Copilot", desc: "Instant legal guidance" },
  ];

  return (
    <div className="min-h-screen flex">
      {/* ── Left branding panel ── */}
      <div
        className="hidden lg:flex lg:w-[52%] relative overflow-hidden flex-col justify-between p-12"
        style={{ background: "linear-gradient(135deg, hsl(252,100%,56%) 0%, hsl(232,90%,54%) 60%, hsl(212,90%,50%) 100%)" }}
      >
        {/* Decorative blobs */}
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, white 0%, transparent 70%)" }} />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full opacity-15"
          style={{ background: "radial-gradient(circle, hsl(200,100%,80%) 0%, transparent 70%)" }} />

        {/* Logo */}
        <div className="relative flex items-center gap-3">
          <div className="h-11 w-11 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center font-black text-white text-lg tracking-tight shadow-lg">
            VS
          </div>
          <span className="text-white font-bold text-xl tracking-tight">VidhiSahayak</span>
        </div>

        {/* Hero text */}
        <div className="relative space-y-6">
          <div>
            <h2 className="text-4xl font-black text-white leading-tight tracking-tight">
              India&apos;s Legal Copilot<br />
              <span className="text-blue-200">for Every Citizen</span>
            </h2>
            <p className="mt-4 text-blue-100/80 text-base leading-relaxed max-w-sm">
              Generate documents, get AI-powered legal guidance, and consult verified lawyers — all in your preferred language.
            </p>
          </div>

          {/* Feature grid */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl p-4 flex items-start gap-3"
                style={{ background: "rgba(255,255,255,0.10)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.15)" }}
              >
                <span className="text-2xl leading-none mt-0.5">{f.icon}</span>
                <div>
                  <p className="text-white font-semibold text-sm">{f.title}</p>
                  <p className="text-blue-100/70 text-xs mt-0.5">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trust badge */}
        <div className="relative flex items-center gap-2">
          <div className="flex -space-x-2">
            {["🧑‍⚖️", "👩‍💼", "🧑‍💻"].map((e, i) => (
              <span key={i} className="w-8 h-8 rounded-full bg-white/20 border-2 border-white/40 flex items-center justify-center text-sm">{e}</span>
            ))}
          </div>
          <p className="text-blue-100/80 text-xs">Trusted by <strong className="text-white">50,000+</strong> Indians</p>
        </div>
      </div>

      {/* ── Right form panel ── */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10 bg-slate-50">
        <div className="w-full max-w-md">
          {/* Mobile brand */}
          <Link href="/" className="flex items-center gap-2.5 mb-8 lg:hidden">
            <span className="h-9 w-9 rounded-xl flex items-center justify-center font-black text-white text-sm shadow-md"
              style={{ background: "hsl(252,100%,62%)" }}>VS</span>
            <span className="text-lg font-bold text-slate-800">VidhiSahayak</span>
          </Link>

          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 sm:p-10">
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Welcome back 👋</h1>
            <p className="mt-2 text-sm text-slate-500">Sign in to your account to continue</p>

            {/* Register shortcuts */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              {[
                { href: "/auth/signup?role=user", label: "Register Free", icon: "🙋", desc: "New citizen account", color: "indigo" },
                { href: "/auth/signup?role=lawyer", label: "Lawyer Sign Up", icon: "⚖️", desc: "Join as an advocate", color: "emerald" },
              ].map((b) => (
                <Link
                  key={b.href}
                  href={b.href}
                  className={`group rounded-2xl border-2 p-4 text-center hover:-translate-y-0.5 transition-all duration-200 ${
                    b.color === "indigo"
                      ? "border-indigo-100 bg-indigo-50 hover:border-indigo-300 hover:bg-indigo-100"
                      : "border-emerald-100 bg-emerald-50 hover:border-emerald-300 hover:bg-emerald-100"
                  }`}
                >
                  <span className="text-2xl">{b.icon}</span>
                  <p className={`font-bold text-sm mt-1 ${b.color === "indigo" ? "text-indigo-700" : "text-emerald-700"}`}>{b.label}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{b.desc}</p>
                </Link>
              ))}
            </div>

            {/* Divider */}
            <div className="my-6 flex items-center gap-3">
              <div className="flex-1 h-px bg-slate-200" />
              <span className="text-xs text-slate-400 font-medium">or sign in with email</span>
              <div className="flex-1 h-px bg-slate-200" />
            </div>

            {/* Error */}
            {error && (
              <div className="mb-4 rounded-xl bg-red-50 border border-red-200 px-4 py-3 flex items-start gap-2.5">
                <span className="text-red-500 mt-0.5">⚠️</span>
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            {/* Form */}
            <form onSubmit={onSignIn} className="space-y-5">
              <div>
                <label htmlFor="signin-email" className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Email address
                </label>
                <input
                  id="signin-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-3 focus:ring-indigo-500/15 focus:bg-white transition-all duration-200 placeholder:text-slate-400"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="signin-password" className="text-sm font-semibold text-slate-700">
                    Password
                  </label>
                  <Link href="/auth/forgot-password" className="text-xs text-indigo-600 hover:text-indigo-800 font-medium">
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <input
                    id="signin-password"
                    type={showPw ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoComplete="current-password"
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 pr-12 text-sm outline-none focus:border-indigo-500 focus:ring-3 focus:ring-indigo-500/15 focus:bg-white transition-all duration-200 placeholder:text-slate-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((p) => !p)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                    tabIndex={-1}
                    aria-label={showPw ? "Hide password" : "Show password"}
                  >
                    {showPw ? <EyeOff /> : <EyeOpen />}
                  </button>
                </div>
              </div>

              <button
                id="signin-submit"
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl text-white text-sm font-bold tracking-wide transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed"
                style={{ background: loading ? "hsl(252,60%,65%)" : "linear-gradient(135deg, hsl(252,100%,60%) 0%, hsl(232,90%,58%) 100%)", boxShadow: loading ? "none" : "0 4px 20px hsl(252,100%,60%,0.35)" }}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Signing in…
                  </span>
                ) : "Sign In →"}
              </button>
            </form>

            <p className="mt-6 text-center text-xs text-slate-400">
              By signing in, you agree to our{" "}
              <Link href="/terms" className="underline hover:text-indigo-600">Terms</Link>{" "}
              and{" "}
              <Link href="/privacy" className="underline hover:text-indigo-600">Privacy Policy</Link>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SignInEntryPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50 flex items-center justify-center"><div className="w-8 h-8 rounded-full border-4 border-indigo-600 border-t-transparent animate-spin" /></div>}>
      <SignInForm />
    </Suspense>
  );
}
