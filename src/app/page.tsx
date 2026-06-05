import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
          <span className="text-lg font-semibold text-slate-900">FlexForce</span>
          <nav className="flex gap-4 text-sm">
            <Link href="/apply" className="text-slate-600 hover:text-slate-900">
              Apply
            </Link>
            <Link href="/recruiter" className="text-slate-600 hover:text-slate-900">
              Recruiter
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto flex max-w-4xl flex-1 flex-col items-center justify-center px-4 py-16 text-center">
        <div className="mb-2 inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
          Trades Hiring Prototype
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Hire skilled trades workers faster
        </h1>
        <p className="mt-4 max-w-xl text-lg text-slate-600">
          AI-assisted hiring for HVAC, Plumbing, Electrical, and Roofing businesses.
          Recruiters set screening questions. Candidates answer. AI generates qualification signals.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/apply"
            className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-slate-800"
          >
            Apply for a Trade Role
          </Link>
          <Link
            href="/recruiter"
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
          >
            Recruiter Dashboard
          </Link>
        </div>

        <div className="mt-16 grid max-w-2xl gap-6 text-left sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="text-2xl">📋</div>
            <h3 className="mt-2 font-medium text-slate-900">Recruiter Questions</h3>
            <p className="mt-1 text-sm text-slate-500">
              Set screening questions. Candidates answer at /apply.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="text-2xl">⚡</div>
            <h3 className="mt-2 font-medium text-slate-900">AI Screening</h3>
            <p className="mt-1 text-sm text-slate-500">
              Instant fit scores and recruiter summaries.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="text-2xl">✓</div>
            <h3 className="mt-2 font-medium text-slate-900">Clear Next Steps</h3>
            <p className="mt-1 text-sm text-slate-500">
              Strengths, concerns, and recommendations.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
