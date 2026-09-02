import { CATEGORIES } from "@/lib/categories";
import Link from "next/link";
import { GUIDANCE } from "@/lib/guidance";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function CategoryDetailPage({ params }: Props) {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);
  const g = GUIDANCE[slug];

  if (!category) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Category Not Found</h1>
        <p className="mt-2 text-sm text-slate-500">The legal topic category you are looking for does not exist.</p>
        <div className="mt-6">
          <Link href="/categories" className="btn-primary px-6 py-2.5 text-xs font-semibold">
            Return to All Topics
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-md px-3.5 py-1 text-xs font-semibold text-white">
            <span>Official Legal Guidance</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">{category.name}</h1>
          <p className="text-sm sm:text-base text-violet-100 leading-relaxed">
            Step-by-step guidance, required stamp paper specifications, verification contacts, and ready-to-print document templates for {category.name} in India.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              href={`/documents/new?category=${encodeURIComponent(slug)}`}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-bold text-violet-700 shadow-md hover:bg-violet-50 transition-all duration-200"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
                <path d="M14 2v6h6M12 11v6M9 14h6" />
              </svg>
              Create {category.name} Document
            </Link>
            <Link
              href="/consultation"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 backdrop-blur-sm px-6 py-2.5 text-xs font-bold text-white hover:bg-white/20 transition-all duration-200"
            >
              Consult Lawyer on {category.name}
            </Link>
          </div>
        </div>
      </div>

      {/* Guidance Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        
        {/* 1. Where to Get */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-violet-50 text-violet-600 font-bold">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <h2 className="text-base font-bold text-slate-900">Where to Get</h2>
          </div>
          <ul className="space-y-2 text-sm text-slate-600">
            {(g?.whereToGet ?? ["Official state portal or Sub-Registrar office"]).map((x, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-500 mt-2 shrink-0" />
                <span>{x}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 2. Type Required */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 font-bold">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
                <path d="M14 2v6h6" />
              </svg>
            </div>
            <h2 className="text-base font-bold text-slate-900">Type Required</h2>
          </div>
          <ul className="space-y-2 text-sm text-slate-600">
            {(g?.typeRequired ?? ["Non-judicial Stamp Paper / e-Stamp"]).map((x, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 shrink-0" />
                <span>{x}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 3. Verification Contacts */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 font-bold">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <path d="M22 4 12 14.01l-3-3" />
              </svg>
            </div>
            <h2 className="text-base font-bold text-slate-900">Whom to Contact</h2>
          </div>
          <ul className="space-y-2 text-sm text-slate-600">
            {(g?.verificationContacts ?? ["Notary Public / Advocate"]).map((x, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                <span>{x}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 4. Submission Offices */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-purple-50 text-purple-600 font-bold">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
                <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
                <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
              </svg>
            </div>
            <h2 className="text-base font-bold text-slate-900">Where to Submit</h2>
          </div>
          <ul className="space-y-2 text-sm text-slate-600">
            {(g?.submissionOffices ?? ["Sub-Registrar Office / Departmental Office"]).map((x, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-2 shrink-0" />
                <span>{x}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 5. Stamp & Print Guidance */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-3 md:col-span-2 lg:col-span-2">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-amber-50 text-amber-600 font-bold">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect width="18" height="18" x="3" y="3" rx="2" />
                <path d="M7 7h10" />
                <path d="M7 12h10" />
                <path d="M7 17h6" />
              </svg>
            </div>
            <h2 className="text-base font-bold text-slate-900">Print &amp; Stamping Instructions</h2>
          </div>
          <ul className="space-y-2 text-sm text-slate-600">
            {(g?.printGuidance ?? ["Print on non-judicial stamp paper as prescribed by state stamp duty laws."]).map((x, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                <span>{x}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Execution Steps Timeline */}
      <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
        <h2 className="text-xl font-bold text-slate-900">Step-by-Step Procedure</h2>
        <div className="space-y-4 relative">
          {(g?.steps ?? ["Draft document", "Affix stamp paper", "Notarize", "Submit"]).map((step, idx) => (
            <div key={idx} className="flex items-start gap-4">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-violet-600 text-white font-bold text-xs shrink-0 mt-0.5">
                0{idx + 1}
              </div>
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 flex-1">
                <p className="text-sm font-semibold text-slate-900">{step}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
