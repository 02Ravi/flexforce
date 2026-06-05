import Link from 'next/link';
import { QuestionConfigPanel } from '@/components/recruiter/QuestionConfigPanel';

export const dynamic = 'force-dynamic';

export default function RecruiterPage() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <Link href="/" className="text-lg font-semibold text-slate-900">
            FlexForce
          </Link>
          <div className="flex items-center gap-4">
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              Configure Questions
            </span>
            <Link
              href="/recruiter/applications"
              className="text-sm font-medium text-slate-600 hover:text-slate-950 transition-colors"
            >
              Applications
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-8 px-4 py-10">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Candidate Applications</h2>
            <p className="mt-1 text-sm text-slate-500">
              Review candidate responses, instant fit scores, and AI summaries.
            </p>
          </div>
          <Link
            href="/recruiter/applications"
            className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-all shadow active:scale-95 duration-100 shrink-0"
          >
            View Applications →
          </Link>
        </div>

        <QuestionConfigPanel />
      </main>
    </div>
  );
}


