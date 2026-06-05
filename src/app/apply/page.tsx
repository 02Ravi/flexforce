import Link from 'next/link';
import { ApplicationForm } from '@/components/forms/ApplicationForm';

export default function ApplyPage() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-4">
          <Link href="/" className="text-lg font-semibold text-slate-900">
            FlexForce
          </Link>
          <span className="text-sm text-slate-500">Apply Now</span>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 py-10">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-slate-900">Screening Application</h1>
          <p className="mt-2 text-slate-600">
            Answer the screening questions below. Takes about 2 minutes.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          <ApplicationForm />
        </div>

        <p className="mt-6 text-center text-sm text-slate-500">
          Your application is reviewed by our hiring team.
        </p>
      </main>
    </div>
  );
}
