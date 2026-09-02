"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";

/* ─── Eye icons ─────────────────────────────────────────────────── */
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

/* ─── Input component ────────────────────────────────────────────── */
function Field({
  id,
  label,
  type = "text",
  name,
  placeholder,
  required,
  hint,
  autoComplete,
  showToggle,
  onToggle,
  showPw,
  minLength,
}: {
  id: string;
  label: string;
  type?: string;
  name: string;
  placeholder?: string;
  required?: boolean;
  hint?: string;
  autoComplete?: string;
  showToggle?: boolean;
  onToggle?: () => void;
  showPw?: boolean;
  minLength?: number;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-slate-700 mb-1.5">
        {label}
        {required && <span className="text-indigo-500 ml-0.5">*</span>}
      </label>
      <div className="relative">
        <input
          id={id}
          name={name}
          type={showToggle ? (showPw ? "text" : "password") : type}
          placeholder={placeholder}
          required={required}
          autoComplete={autoComplete}
          minLength={minLength}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-3 focus:ring-indigo-500/15 focus:bg-white transition-all duration-200 placeholder:text-slate-400 pr-11"
        />
        {showToggle && (
          <button
            type="button"
            onClick={onToggle}
            tabIndex={-1}
            aria-label="Toggle password visibility"
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
          >
            {showPw ? <EyeOff /> : <EyeOpen />}
          </button>
        )}
      </div>
      {hint && <p className="mt-1.5 text-xs text-slate-400">{hint}</p>}
    </div>
  );
}

const LANGS = [
  { code: "en-IN", label: "English" },
  { code: "hi-IN", label: "हिंदी (Hindi)" },
  { code: "te-IN", label: "తెలుగు (Telugu)" },
  { code: "ta-IN", label: "தமிழ் (Tamil)" },
  { code: "bn-IN", label: "বাংলা (Bengali)" },
  { code: "ml-IN", label: "മലയാളം (Malayalam)" },
  { code: "kn-IN", label: "ಕನ್ನಡ (Kannada)" },
  { code: "gu-IN", label: "ગુજરાતી (Gujarati)" },
  { code: "pa-IN", label: "ਪੰਜਾਬੀ (Punjabi)" },
];

type Role = "user" | "lawyer";

export default function SignUpForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { signUp } = useAuth();
  const initialRole = (searchParams.get("role") as Role) || "user";
  const [role, setRole] = useState<Role>(initialRole);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPw, setShowPw] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const form = e.currentTarget as HTMLFormElement;
    const fd = new FormData(form);
    const fullName = String(fd.get("full_name") || "");
    const email = String(fd.get("email") || "");
    const password = String(fd.get("password") || "");

    setLoading(true);
    const errorMessage = await signUp(fullName, email, password, role);
    setLoading(false);

    if (errorMessage) {
      setError(errorMessage);
      return;
    }
    router.push("/dashboard");
  }

  const isLawyer = role === "lawyer";

  return (
    <div className="min-h-screen flex">
      {/* ── Left branding panel ── */}
      <div
        className="hidden lg:flex lg:w-[44%] relative overflow-hidden flex-col justify-between p-12"
        style={{
          background: isLawyer
            ? "linear-gradient(135deg, hsl(158,80%,35%) 0%, hsl(178,75%,32%) 60%, hsl(198,70%,40%) 100%)"
            : "linear-gradient(135deg, hsl(252,100%,56%) 0%, hsl(232,90%,54%) 60%, hsl(212,90%,50%) 100%)",
        }}
      >
        {/* Blobs */}
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, white 0%, transparent 70%)" }} />
        <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full opacity-15"
          style={{ background: "radial-gradient(circle, white 0%, transparent 70%)" }} />

        {/* Brand */}
        <div className="relative flex items-center gap-3">
          <div className="h-11 w-11 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center font-black text-white text-lg">
            VS
          </div>
          <span className="text-white font-bold text-xl">VidhiSahayak</span>
        </div>

        {/* Hero copy */}
        <div className="relative space-y-5">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold mb-4 text-white"
              style={{ background: "rgba(255,255,255,0.18)", border: "1px solid rgba(255,255,255,0.25)" }}>
              {isLawyer ? "⚖️ Lawyer Registration" : "🙋 Free Account"}
            </div>
            <h2 className="text-3xl font-black text-white leading-tight">
              {isLawyer
                ? <>Join as a<br /><span className="text-emerald-200">Verified Advocate</span></>
                : <>Start Your<br /><span className="text-blue-200">Legal Journey</span></>}
            </h2>
            <p className="mt-3 text-sm leading-relaxed"
              style={{ color: isLawyer ? "rgba(209,250,229,0.80)" : "rgba(199,210,254,0.80)" }}>
              {isLawyer
                ? "Register and complete your profile to connect with thousands of clients seeking legal expertise across India."
                : "Create a free account to generate documents, get AI-powered guidance, and consult verified lawyers in your language."}
            </p>
          </div>

          {/* Benefits */}
          <div className="space-y-3">
            {(isLawyer
              ? ["Reach thousands of clients nationwide", "Get verified badge for your profile", "Manage consultations & billing", "Video, chat & call support"]
              : ["Free document templates included", "AI legal assistant available 24/7", "12+ Indian languages supported", "Connect with verified lawyers"]
            ).map((item) => (
              <div key={item} className="flex items-center gap-3">
                <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center"
                  style={{ background: "rgba(255,255,255,0.25)" }}>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span className="text-sm text-white/80">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom note */}
        <div className="relative">
          <p className="text-xs" style={{ color: isLawyer ? "rgba(209,250,229,0.60)" : "rgba(199,210,254,0.60)" }}>
            🔒 Your data is encrypted and protected per Indian IT laws.
          </p>
        </div>
      </div>

      {/* ── Right form panel ── */}
      <div className="flex-1 flex items-start justify-center p-6 sm:p-10 bg-slate-50 overflow-y-auto">
        <div className="w-full max-w-md py-6">
          {/* Mobile brand */}
          <Link href="/" className="flex items-center gap-2.5 mb-8 lg:hidden">
            <span className="h-9 w-9 rounded-xl flex items-center justify-center font-black text-white text-sm shadow-md"
              style={{ background: isLawyer ? "hsl(158,70%,38%)" : "hsl(252,100%,62%)" }}>VS</span>
            <span className="text-lg font-bold text-slate-800">VidhiSahayak</span>
          </Link>

          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 sm:p-9">
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              {isLawyer ? "Create Lawyer Account" : "Create Free Account"}
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              {isLawyer
                ? "Register now and complete your profile after signing in."
                : "Join thousands of Indians getting legal help every day."}
            </p>

            {/* Role toggle */}
            <div className="mt-6 flex rounded-xl overflow-hidden border border-slate-200 bg-slate-50 p-1 gap-1">
              {(["user", "lawyer"] as Role[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`flex-1 flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition-all duration-200 ${
                    role === r
                      ? r === "lawyer"
                        ? "bg-emerald-600 text-white shadow-sm"
                        : "bg-indigo-600 text-white shadow-sm"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  <span>{r === "user" ? "🙋" : "⚖️"}</span>
                  {r === "user" ? "Register Free" : "Lawyer Sign Up"}
                </button>
              ))}
            </div>

            {/* Error */}
            {error && (
              <div className="mt-4 rounded-xl bg-red-50 border border-red-200 px-4 py-3 flex items-start gap-2.5">
                <span className="text-red-500 mt-0.5">⚠️</span>
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            {/* Form */}
            <form onSubmit={onSubmit} className="mt-5 space-y-4">
              <Field
                id="signup-fullname"
                label={isLawyer ? "Full Name (as on Bar Certificate)" : "Full Name"}
                name="full_name"
                placeholder={isLawyer ? "Adv. Priya Sharma" : "Ravi Kumar"}
                required
                autoComplete="name"
              />

              <Field
                id="signup-email"
                label="Email Address"
                type="email"
                name="email"
                placeholder={isLawyer ? "advocate@example.com" : "you@example.com"}
                required
                autoComplete="email"
              />

              <Field
                id="signup-password"
                label="Password"
                name="password"
                placeholder="At least 6 characters"
                required
                autoComplete="new-password"
                minLength={6}
                hint="Use a mix of letters, numbers, and symbols for a stronger password."
                showToggle
                showPw={showPw}
                onToggle={() => setShowPw((p) => !p)}
              />

              {!isLawyer && (
                <div>
                  <label htmlFor="signup-lang" className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Preferred Language
                  </label>
                  <select
                    id="signup-lang"
                    name="preferred_language"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-3 focus:ring-indigo-500/15 focus:bg-white transition-all duration-200"
                  >
                    {LANGS.map((l) => (
                      <option key={l.code} value={l.code}>{l.label}</option>
                    ))}
                  </select>
                </div>
              )}

              {isLawyer && (
                <div className="rounded-2xl bg-amber-50 border border-amber-200 px-4 py-3.5 flex gap-3 items-start">
                  <span className="text-xl mt-0.5">📋</span>
                  <p className="text-xs text-amber-700 leading-relaxed">
                    After registering, you&apos;ll complete your professional profile (Bar Council number, experience, courts) from your dashboard. Profiles are reviewed before being listed publicly.
                  </p>
                </div>
              )}

              {/* Terms checkbox */}
              <label className="flex items-start gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  required
                  className="mt-0.5 w-4 h-4 rounded border-slate-300 accent-indigo-600 cursor-pointer"
                />
                <span className="text-xs text-slate-500 leading-relaxed">
                  I agree to VidhiSahayak&apos;s{" "}
                  <Link href="/terms" className="text-indigo-600 underline hover:text-indigo-800">Terms of Service</Link>
                  {" "}and{" "}
                  <Link href="/privacy" className="text-indigo-600 underline hover:text-indigo-800">Privacy Policy</Link>
                </span>
              </label>

              <button
                id={isLawyer ? "signup-lawyer-submit" : "signup-user-submit"}
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl text-white text-sm font-bold tracking-wide transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed"
                style={{
                  background: loading
                    ? (isLawyer ? "hsl(158,50%,50%)" : "hsl(252,60%,65%)")
                    : isLawyer
                      ? "linear-gradient(135deg, hsl(158,80%,35%) 0%, hsl(178,70%,35%) 100%)"
                      : "linear-gradient(135deg, hsl(252,100%,60%) 0%, hsl(232,90%,58%) 100%)",
                  boxShadow: loading ? "none" : isLawyer
                    ? "0 4px 20px hsl(158,80%,35%,0.30)"
                    : "0 4px 20px hsl(252,100%,60%,0.35)",
                }}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Creating account…
                  </span>
                ) : isLawyer ? "Create Lawyer Account →" : "Create Free Account →"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-500">
              Already have an account?{" "}
              <Link href="/auth/signin" className="text-indigo-600 font-semibold hover:text-indigo-800">
                Sign in →
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
