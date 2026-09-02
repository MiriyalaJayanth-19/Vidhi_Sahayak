"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { CATEGORIES } from "@/lib/categories";

export default function DocumentsIndexPage() {
  const [search, setSearch] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");

  const filteredCategories = useMemo(() => {
    return CATEGORIES.filter((c) => {
      const matchQuery =
        !search ||
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.slug.toLowerCase().includes(search.toLowerCase()) ||
        (c.createHint && c.createHint.toLowerCase().includes(search.toLowerCase()));

      let matchFilter = true;
      if (selectedFilter === "property") {
        matchFilter = ["land", "rental"].includes(c.slug);
      } else if (selectedFilter === "contracts") {
        matchFilter = ["agreement", "mou", "copyright", "ipr"].includes(c.slug);
      } else if (selectedFilter === "affidavits") {
        matchFilter = ["affidavit", "income-declaration"].includes(c.slug);
      } else if (selectedFilter === "undertakings") {
        matchFilter = ["security", "surety", "application-form-creation", "design-patents"].includes(c.slug);
      }

      return matchQuery && matchFilter;
    });
  }, [search, selectedFilter]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-md px-3.5 py-1 text-xs font-semibold text-white">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Ready-to-Print Indian Legal Templates
          </div>

          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
            Indian Legal <span className="text-violet-200">Document Templates</span>
          </h1>
          <p className="text-sm sm:text-base text-violet-100 leading-relaxed">
            Select any document template below to customize, auto-generate, and export ready-to-print legal drafts compliant with Indian Laws.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              href="/documents/new"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-bold text-violet-700 shadow-md hover:bg-violet-50 transition-all duration-200"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Create Custom Document
            </Link>
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Search Box */}
          <div className="relative w-full sm:w-80">
            <svg
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="text"
              placeholder="Search document templates..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 py-2.5 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all duration-200"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5 w-full sm:w-auto">
            {[
              { id: "all", label: "All Templates" },
              { id: "property", label: "Property & Land" },
              { id: "contracts", label: "Contracts & MOUs" },
              { id: "affidavits", label: "Affidavits" },
              { id: "undertakings", label: "Bonds & Forms" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedFilter(tab.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  selectedFilter === tab.id
                    ? "bg-violet-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredCategories.map((c) => (
          <div
            key={c.slug}
            className="group overflow-hidden rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-violet-200 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Template Image or Graphic Header */}
              {c.image ? (
                <div className="relative h-40 w-full overflow-hidden bg-slate-100">
                  <Image
                    src={c.image}
                    alt={c.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                  
                  <div className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/90 backdrop-blur-md px-2.5 py-1 text-[11px] font-bold text-violet-700 shadow-sm">
                    📜 Ready Template
                  </div>
                </div>
              ) : (
                <div className="relative h-32 w-full overflow-hidden bg-gradient-to-br from-violet-50 to-indigo-50 border-b border-slate-100 p-5 flex flex-col justify-between">
                  <span className="inline-flex items-center gap-1 rounded-full bg-violet-100 px-2.5 py-0.5 text-[11px] font-bold text-violet-700 self-start">
                    📜 Standard Legal Form
                  </span>
                  <span className="text-2xl font-black text-violet-700/20">#{c.slug}</span>
                </div>
              )}

              <div className="p-6 space-y-3">
                <div>
                  <h2 className="font-bold text-lg text-slate-900 group-hover:text-violet-700 transition-colors">
                    {c.name} Template
                  </h2>
                  <p className="text-xs text-slate-500 leading-relaxed mt-1.5">
                    {c.createHint || "Indian law compliant ready-to-print document template."}
                  </p>
                </div>

                <div className="pt-2 flex items-center gap-2 text-[11px] font-medium text-slate-400">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  Compliant with Indian Stamp Act
                </div>
              </div>
            </div>

            {/* Template Action Buttons */}
            <div className="p-6 pt-0 flex gap-2">
              <Link
                href={`/documents/new?category=${encodeURIComponent(c.slug)}`}
                className="flex-1 text-center rounded-full py-2.5 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5"
                style={{ background: "hsl(252,100%,62%)" }}
              >
                Use Template
              </Link>
              <Link
                href={`/categories/${c.slug}`}
                className="flex-1 text-center rounded-full border border-slate-200 bg-white py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all duration-200"
              >
                View Rules
              </Link>
            </div>
          </div>
        ))}
      </div>

      {filteredCategories.length === 0 && (
        <div className="rounded-2xl bg-white border border-slate-200 p-12 text-center text-slate-500 shadow-sm">
          <p className="font-semibold text-slate-700 text-base">No document templates match "{search}"</p>
          <p className="text-xs text-slate-400 mt-1">Try searching for rental, affidavit, land, or agreement.</p>
        </div>
      )}

    </div>
  );
}
