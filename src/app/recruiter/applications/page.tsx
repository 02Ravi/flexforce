import Link from 'next/link';
import { ApplicationList } from '@/components/recruiter/ApplicationList';
import { readApplications, sortApplications } from '@/lib/storage';

export const dynamic = 'force-dynamic';

export default function ApplicationsPage() {
  const applications = sortApplications(readApplications());

  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <Link href="/" className="text-lg font-semibold text-slate-900">
            FlexForce
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/recruiter"
              className="text-sm font-medium text-slate-600 hover:text-slate-950 transition-colors"
            >
              Configure Questions
            </Link>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              Applications
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-8 px-4 py-10">
        <div>
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-slate-900 animate-fade-in">Applications</h1>
              <p className="mt-1 text-sm text-slate-500">
                {applications.length} applicant{applications.length !== 1 ? 's' : ''} · sorted by
                fit score
              </p>
            </div>
            <Link
              href="/recruiter"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm active:scale-95 duration-100"
            >
              ← Configure Questions
            </Link>
          </div>

          <ApplicationList applications={applications} />
        </div>
      </main>
    </div>
  );
}
