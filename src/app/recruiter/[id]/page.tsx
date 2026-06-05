import Link from 'next/link';
import { notFound } from 'next/navigation';
import { RecruiterSummaryCard } from '@/components/recruiter/RecruiterSummaryCard';
import { getApplicationById } from '@/lib/storage';

export const dynamic = 'force-dynamic';

interface RecruiterDetailPageProps {
  params: { id: string };
}

export default function RecruiterDetailPage({ params }: RecruiterDetailPageProps) {
  const application = getApplicationById(params.id);

  if (!application) {
    notFound();
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
          <Link
            href="/recruiter/applications"
            className="text-sm text-slate-600 hover:text-slate-900"
          >
            ← Back to applications
          </Link>
          <span className="text-xs text-slate-400">Recruiter View</span>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-10">
        <RecruiterSummaryCard application={application} />
      </main>
    </div>
  );
}
