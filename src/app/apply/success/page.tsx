import Link from 'next/link';

interface SuccessPageProps {
  searchParams: { id?: string };
}

export default function ApplySuccessPage({ searchParams }: SuccessPageProps) {
  const applicationId = searchParams.id;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="mt-4 text-xl font-semibold text-slate-900">Application Received</h1>
        <p className="mt-2 text-slate-600">
          Thank you for applying. Our hiring team will review your application and reach out if
          you&apos;re a fit.
        </p>

        {applicationId && (
          <p className="mt-4 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-500">
            Reference: <span className="font-mono">{applicationId.slice(0, 8)}...</span>
          </p>
        )}

        <Link
          href="/"
          className="mt-6 inline-block text-sm font-medium text-slate-900 underline"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
