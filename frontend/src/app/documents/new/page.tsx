"use client";

import { Suspense, useMemo, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { CATEGORIES } from "@/lib/categories";
import { apiClient } from "@/lib/api-client";

type CommonFields = {
  applicantName: string;
  address: string;
  date: string;
  city: string;
};

type CategorySpecific = Record<string, Record<string, string>>;

const DEFAULTS: Record<string, Partial<CommonFields>> = {
  land: { city: "", date: new Date().toISOString().slice(0, 10) },
  rental: { date: new Date().toISOString().slice(0, 10) },
  affidavit: { date: new Date().toISOString().slice(0, 10) },
  "income-declaration": { date: new Date().toISOString().slice(0, 10) },
  agreement: { date: new Date().toISOString().slice(0, 10) },
  copyright: { date: new Date().toISOString().slice(0, 10) },
};

const SPEC_FIELDS: Record<string, Array<{ key: string; label: string; placeholder?: string }>> = {
  land: [
    { key: "seller", label: "Seller Name" },
    { key: "buyer", label: "Buyer Name" },
    { key: "propertyDesc", label: "Property Description", placeholder: "Survey/Plot no., area, location" },
    { key: "consideration", label: "Consideration Amount (INR)" },
  ],
  rental: [
    { key: "landlord", label: "Landlord Name" },
    { key: "tenant", label: "Tenant Name" },
    { key: "premises", label: "Premises Address" },
    { key: "term", label: "Term (months)" },
    { key: "rent", label: "Monthly Rent (INR)" },
  ],
  affidavit: [
    { key: "purpose", label: "Affidavit Purpose", placeholder: "Name change / Lost document / Address proof" },
    { key: "statement1", label: "Statement 1" },
    { key: "statement2", label: "Statement 2" },
  ],
  "income-declaration": [
    { key: "relation", label: "Relation (Self/Parent/Guardian)" },
    { key: "annualIncome", label: "Annual Income (INR)" },
    { key: "forUse", label: "Purpose/Institution" },
  ],
  agreement: [
    { key: "partyA", label: "Party A" },
    { key: "partyB", label: "Party B" },
    { key: "scope", label: "Scope / Services" },
    { key: "payment", label: "Payment / Fees" },
  ],
  copyright: [
    { key: "owner", label: "Owner / Website Name" },
    { key: "work", label: "Work / Content Description" },
    { key: "year", label: "Year of Publication" },
  ],
};

function titleFor(slug: string) {
  const cat = CATEGORIES.find((c) => c.slug === slug);
  return cat?.name || slug;
}

function Template({
  slug,
  common,
  spec,
}: { slug: string; common: CommonFields; spec: Record<string, string> }) {
  const lines = useMemo(() => {
    switch (slug) {
      case "land":
        return [
          `SALE/TRANSFER AGREEMENT — ${common.city || "[CITY]"}, dated ${common.date}`,
          `Seller: ${spec.seller || "[SELLER NAME]"}  Buyer: ${spec.buyer || "[BUYER NAME]"}`,
          `Property: ${spec.propertyDesc || "[PROPERTY DESCRIPTION]"}`,
          `Consideration Amount: ₹${spec.consideration || "[AMOUNT]"}`,
          `Both parties agree to execute and register the final deed at the Sub-Registrar office as required under Indian Registration Act, 1908.`,
        ];
      case "rental":
        return [
          `RENTAL AGREEMENT — dated ${common.date}`,
          `Landlord: ${spec.landlord || "[LANDLORD NAME]"}  Tenant: ${spec.tenant || "[TENANT NAME]"}`,
          `Premises: ${spec.premises || "[PREMISES ADDRESS]"}`,
          `Term: ${spec.term || "[TERM]"} months  Rent: ₹${spec.rent || "[RENT]"}/month`,
          `Tenant shall maintain the premises; either party may terminate with notice as per agreed terms.`,
        ];
      case "affidavit":
        return [
          `AFFIDAVIT — ${common.city || "[CITY]"}, dated ${common.date}`,
          `${common.applicantName || "[APPLICANT NAME]"}, residing at ${common.address || "[ADDRESS]"}, solemnly declares:`,
          `1) Purpose: ${spec.purpose || "[PURPOSE]"}`,
          `2) ${spec.statement1 || "[STATEMENT 1]"}`,
          `3) ${spec.statement2 || "[STATEMENT 2]"}`,
          `I affirm that the above statements are true and correct to the best of my knowledge and belief.`,
        ];
      case "income-declaration":
        return [
          `INCOME SELF-DECLARATION — dated ${common.date}`,
          `I, ${common.applicantName || "[APPLICANT NAME]"}, as ${spec.relation || "[RELATION]"}, declare my/our annual income is ₹${spec.annualIncome || "[INCOME]"}.`,
          `This declaration is submitted to ${spec.forUse || "[PURPOSE / INSTITUTION]"}.`,
        ];
      case "agreement":
        return [
          `SERVICE AGREEMENT — dated ${common.date}`,
          `Parties: ${spec.partyA || "[PARTY A]"} and ${spec.partyB || "[PARTY B]"}`,
          `Scope of Work: ${spec.scope || "[SCOPE]"}`,
          `Payment Terms: ${spec.payment || "[PAYMENT TERMS]"}`,
          `Term & termination as mutually agreed; disputes subject to local Indian jurisdiction.`,
        ];
      case "copyright":
        return [
          `COPYRIGHT NOTICE — © ${spec.year || "[YEAR]"} ${spec.owner || "[OWNER NAME]"}. All rights reserved.`,
          `This notice covers: ${spec.work || "[WORK DESCRIPTION]"}. Unauthorized copying, reproduction or distribution is strictly prohibited under Indian Copyright Act, 1957.`,
        ];
      default:
        return [
          `${titleFor(slug)} — ${common.date}`,
          `Applicant: ${common.applicantName || "[APPLICANT NAME]"}, ${common.address || "[ADDRESS]"}`,
        ];
    }
  }, [slug, common, spec]);

  return (
    <div className="space-y-4 font-serif text-slate-800 text-sm leading-relaxed">
      {lines.map((line, i) => (
        <p key={i} className={i === 0 ? "font-bold text-center text-base uppercase text-slate-900 pb-2 border-b border-slate-200" : ""}>
          {line}
        </p>
      ))}
    </div>
  );
}

function NewDocumentContent() {
  const params = useSearchParams();
  const router = useRouter();
  const initialSlug = params.get("category") || "affidavit";

  const [slug, setSlug] = useState<string>(initialSlug);
  const [common, setCommon] = useState<CommonFields>({
    applicantName: "",
    address: "",
    date: DEFAULTS[initialSlug]?.date || new Date().toISOString().slice(0, 10),
    city: DEFAULTS[initialSlug]?.city || "",
  });
  const [spec, setSpec] = useState<CategorySpecific>({});

  // Ensure URL reflects current selection
  useEffect(() => {
    const search = new URLSearchParams(Array.from(params.entries()));
    search.set("category", slug);
    router.replace(`/documents/new?${search.toString()}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  const fields = SPEC_FIELDS[slug] || [];
  const specState = spec[slug] || {};

  const setSpecValue = (k: string, v: string) => {
    setSpec((prev) => ({ ...prev, [slug]: { ...prev[slug], [k]: v } }));
  };

  const resetForSlug = (s: string) => {
    setSlug(s);
    setCommon((c) => ({
      ...c,
      date: DEFAULTS[s]?.date || c.date,
      city: DEFAULTS[s]?.city || c.city,
    }));
  };

  const [isSaving, setIsSaving] = useState(false);
  const saveDocument = async () => {
    setIsSaving(true);
    try {
      await apiClient.post("/documents", {
        categorySlug: slug,
        title: `${titleFor(slug)} - ${common.applicantName || "Untitled"}`,
        content: { common, spec: specState },
        status: "draft",
      });
      alert("Document saved successfully!");
      router.push("/documents");
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Unknown error";
      alert("Error saving document: " + msg);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-violet-600">AI Document Builder</span>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight mt-1">
            Create Legal <span className="gradient-text">Document</span>
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Fill in the details on the left. The ready-to-print legal preview updates in real time.
          </p>
        </div>
        <Link href="/documents" className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-600 hover:text-violet-700">
          ← Back to Documents
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        
        {/* Left 6 Cols: Form Inputs */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-5">
          <div className="space-y-4">
            
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Legal Category
              </label>
              <select
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm font-medium outline-none focus:border-violet-500 focus:bg-white focus:ring-2 focus:ring-violet-500/20 transition-all duration-200 cursor-pointer"
                value={slug}
                onChange={(e) => resetForSlug(e.target.value)}
              >
                {CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Applicant / Party Name
                </label>
                <input
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm outline-none focus:border-violet-500 focus:bg-white focus:ring-2 focus:ring-violet-500/20 transition-all duration-200"
                  placeholder="Full Legal Name"
                  value={common.applicantName}
                  onChange={(e) => setCommon({ ...common, applicantName: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Address
                </label>
                <input
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm outline-none focus:border-violet-500 focus:bg-white focus:ring-2 focus:ring-violet-500/20 transition-all duration-200"
                  placeholder="Residential / Office Address"
                  value={common.address}
                  onChange={(e) => setCommon({ ...common, address: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  City
                </label>
                <input
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm outline-none focus:border-violet-500 focus:bg-white focus:ring-2 focus:ring-violet-500/20 transition-all duration-200"
                  placeholder="e.g. Hyderabad"
                  value={common.city}
                  onChange={(e) => setCommon({ ...common, city: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Execution Date
                </label>
                <input
                  type="date"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm outline-none focus:border-violet-500 focus:bg-white focus:ring-2 focus:ring-violet-500/20 transition-all duration-200"
                  value={common.date}
                  onChange={(e) => setCommon({ ...common, date: e.target.value })}
                />
              </div>
            </div>

            {/* Category specific fields */}
            {fields.length > 0 && (
              <div className="pt-3 border-t border-slate-100">
                <p className="text-xs font-bold text-violet-700 uppercase tracking-wider mb-3">
                  Specific Template Fields
                </p>
                <div className="space-y-3">
                  {fields.map((f) => (
                    <div key={f.key}>
                      <label className="block text-xs font-medium text-slate-600 mb-1">
                        {f.label}
                      </label>
                      <input
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm outline-none focus:border-violet-500 focus:bg-white focus:ring-2 focus:ring-violet-500/20 transition-all duration-200"
                        placeholder={f.placeholder || f.label}
                        value={specState[f.key] || ""}
                        onChange={(e) => setSpecValue(f.key, e.target.value)}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-3 items-center">
            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-bold text-white shadow-md transition-all duration-200 cursor-pointer"
              style={{ background: "hsl(252,100%,62%)" }}
              onClick={() => window.print()}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="6 9 6 2 18 2 18 9" />
                <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                <rect width="12" height="8" x="6" y="14" />
              </svg>
              Print / Export PDF
            </button>

            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all duration-200 cursor-pointer"
              onClick={saveDocument}
              disabled={isSaving}
            >
              {isSaving ? "Saving..." : "Save Draft"}
            </button>

            <Link
              href={`/documents/${slug}`}
              className="ml-auto text-xs font-semibold text-slate-500 hover:text-violet-600"
            >
              View Guidance →
            </Link>
          </div>
        </div>

        {/* Right 6 Cols: Realistic Ready-to-Print Document Preview */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-lg relative overflow-hidden">
          
          {/* Official Seal Watermark */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none">
            <svg width="300" height="300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>

          <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                Live Document Preview
              </h2>
            </div>
            <span className="text-[10px] font-semibold text-violet-700 bg-violet-50 px-2.5 py-1 rounded-full">
              Indian Legal Standard
            </span>
          </div>

          {/* Paper Sheet Preview Container */}
          <div className="bg-slate-50/80 rounded-2xl p-6 border border-slate-200/60 min-h-[380px] shadow-inner relative">
            <Template slug={slug} common={common} spec={specState} />
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
            <span>VidhiSahayak Auto-Draft Engine</span>
            <span>Verify with a advocate for critical matters</span>
          </div>
        </div>

      </div>
    </div>
  );
}

export default function NewDocumentPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-16 text-center text-slate-500">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-violet-600 border-t-transparent mx-auto mb-2" />
          Loading document builder...
        </div>
      }
    >
      <NewDocumentContent />
    </Suspense>
  );
}
