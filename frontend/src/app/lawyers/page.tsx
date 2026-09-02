"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import type { Lawyer } from "@/lib/lawyers";

export default function LawyersDirectoryPage() {
  const [q, setQ] = useState("");
  const [practice, setPractice] = useState("all");
  const [location, setLocation] = useState("all");
  const [maxFee, setMaxFee] = useState<number | null>(null);
  const [items, setItems] = useState<Lawyer[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const practices = useMemo(
    () => [
      "all",
      "Civil",
      "Property",
      "Contracts",
      "Criminal",
      "Cyber",
      "IPR",
      "Design Patents",
      "Trademarks",
      "Family",
      "Rental",
      "Corporate",
      "MOU",
      "Agreements",
    ],
    []
  );

  const locations = useMemo(
    () => ["all", "Hyderabad", "Bengaluru", "Mumbai", "Delhi", "Pune"],
    []
  );

  useEffect(() => {
    const controller = new AbortController();
    async function fetchLawyers() {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams();
        if (q) params.set("q", q);
        if (practice && practice !== "all") params.set("practice", practice);
        if (location && location !== "all") params.set("location", location);
        if (maxFee) params.set("maxFee", String(maxFee));

        const { apiClient } = await import("@/lib/api-client");
        const data = await apiClient.get<{ items: Lawyer[] }>(
          `/lawyers?${params.toString()}`
        );
        setItems(Array.isArray(data.items) ? data.items : []);
      } catch (err: unknown) {
        const isAbort = err instanceof DOMException && err.name === "AbortError";
        if (!isAbort) setError("Failed to load advocate directory.");
      } finally {
        setLoading(false);
      }
    }
    fetchLawyers();
    return () => controller.abort();
  }, [q, practice, location, maxFee]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="mb-10 text-center max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-2 rounded-full bg-violet-50 border border-violet-200 px-4 py-1.5 text-xs font-semibold text-violet-700 mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-600 animate-pulse" />
          Verified Bar Council Advocates
        </span>
        <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">
          Find &amp; Consult <span className="gradient-text">Top Advocates in India</span>
        </h1>
        <p className="mt-4 text-base text-slate-600 leading-relaxed">
          Connect with experienced lawyers across High Courts &amp; District Courts. Book online consultations starting at ₹31/min.
        </p>
      </div>

      {/* Search & Filters */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200/80 mb-10 grid grid-cols-1 gap-3 md:grid-cols-4">
        <div className="relative">
          <svg
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by advocate name or keyword..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-10 pr-4 py-2.5 text-sm outline-none focus:border-violet-500 focus:bg-white focus:ring-2 focus:ring-violet-500/20 transition-all duration-200"
            aria-label="Search lawyers"
          />
        </div>

        <select
          value={practice}
          onChange={(e) => setPractice(e.target.value)}
          className="rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm outline-none focus:border-violet-500 focus:bg-white focus:ring-2 focus:ring-violet-500/20 transition-all duration-200 cursor-pointer"
          aria-label="Filter by practice area"
        >
          {practices.map((p) => (
            <option key={p} value={p}>
              {p === "all" ? "All Practice Areas" : p}
            </option>
          ))}
        </select>

        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm outline-none focus:border-violet-500 focus:bg-white focus:ring-2 focus:ring-violet-500/20 transition-all duration-200 cursor-pointer"
          aria-label="Filter by location"
        >
          {locations.map((l) => (
            <option key={l} value={l}>
              {l === "all" ? "All Locations" : l}
            </option>
          ))}
        </select>

        <input
          type="number"
          min={0}
          placeholder="Max Fee (₹)"
          value={maxFee ?? ""}
          onChange={(e) => setMaxFee(e.target.value ? Number(e.target.value) : null)}
          className="rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm outline-none focus:border-violet-500 focus:bg-white focus:ring-2 focus:ring-violet-500/20 transition-all duration-200"
          aria-label="Maximum fee filter"
        />
      </div>

      {/* Lawyers Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((l, idx) => {
          const demoImgs = [
            "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1529665253569-6d01c0eaf7b6?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?q=80&w=800&auto=format&fit=crop",
          ];
          const img = demoImgs[idx % demoImgs.length];

          return (
            <div
              key={l.id}
              className="group overflow-hidden rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:border-violet-200 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                  <Image
                    src={img}
                    alt={l.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                  
                  {/* Verified Badge */}
                  <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/90 backdrop-blur-md px-3 py-1 text-xs font-semibold text-white shadow-sm">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Verified Advocate
                  </div>

                  {/* Fee badge */}
                  <div className="absolute top-3 right-3 rounded-xl bg-white/90 backdrop-blur-md px-3 py-1 text-xs font-bold text-violet-700 shadow-md">
                    ₹{l.fee} / session
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <div>
                    <h2 className="font-bold text-lg text-slate-900 group-hover:text-violet-700 transition-colors">
                      {l.name}
                    </h2>
                    <p className="text-xs text-slate-500 font-medium flex items-center gap-1 mt-0.5">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      {l.location} • {l.experienceYears}+ Years Experience
                    </p>
                  </div>

                  {/* Practices Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {l.practices.map((p) => (
                      <span
                        key={p}
                        className="inline-block rounded-md bg-violet-50 px-2.5 py-1 text-[11px] font-semibold text-violet-700"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-5 pt-0 flex gap-2">
                <Link
                  href={`/lawyers/${l.id}`}
                  className="flex-1 text-center rounded-full border border-slate-200 bg-white py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all duration-200"
                >
                  View Profile
                </Link>
                <Link
                  href={`/consultation/book/${l.id}`}
                  className="flex-1 text-center rounded-full py-2 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5"
                  style={{ background: "hsl(252,100%,62%)" }}
                >
                  Book Session
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {!loading && items.length === 0 && (
        <div className="rounded-2xl bg-white border border-slate-200 p-12 text-center text-slate-500 mt-6 shadow-sm">
          <svg
            className="mx-auto mb-3 text-slate-300"
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <p className="font-semibold text-slate-700 text-base">No advocates match your search criteria</p>
          <p className="text-xs text-slate-400 mt-1">Try resetting or broadening your filters.</p>
        </div>
      )}

      {loading && (
        <div className="mt-12 flex items-center justify-center gap-2 text-sm text-slate-500">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-violet-600 border-t-transparent" />
          Loading advocate directory...
        </div>
      )}

      {error && <p className="mt-6 text-sm text-red-500 text-center font-medium">{error}</p>}
    </div>
  );
}
