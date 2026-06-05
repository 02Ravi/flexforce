import Link from 'next/link';
import type { Application } from '@/lib/types';
import { FOLLOW_UP_STATUS_LABELS } from '@/lib/constants';
import { formatDate, getApplicantLabel } from '@/lib/utils';
import { FitScoreBadge } from './FitScoreBadge';

interface ApplicationListProps {
  applications: Application[];
}

function StatusBadge({ status }: { status: Application['status'] }) {
  const styles = {
    ready: 'bg-emerald-50 text-emerald-700',
    analyzing: 'bg-blue-50 text-blue-700',
    submitted: 'bg-slate-100 text-slate-600',
    failed: 'bg-red-50 text-red-700',
  };

  const labels = {
    ready: 'Ready',
    analyzing: 'Analyzing',
    submitted: 'Submitted',
    failed: 'Failed',
  };

  return (
    <span
      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
}

export function ApplicationList({ applications }: ApplicationListProps) {
  if (applications.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
        <p className="text-lg font-medium text-slate-900">No applications yet</p>
        <p className="mt-2 text-sm text-slate-500">
          Set screening questions above, then have a candidate apply at{' '}
          <code className="text-xs">/apply</code>.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-slate-200 bg-slate-50">
          <tr>
            <th className="px-4 py-3 font-medium text-slate-600">Applicant</th>
            <th className="px-4 py-3 font-medium text-slate-600">Fit Score</th>
            <th className="hidden px-4 py-3 font-medium text-slate-600 sm:table-cell">Status</th>
            <th className="hidden px-4 py-3 font-medium text-slate-600 md:table-cell">Applied</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {applications.map((app) => (
            <tr key={app.id} className="hover:bg-slate-50">
              <td className="px-4 py-3">
                <Link
                  href={`/recruiter/${app.id}`}
                  className="font-medium text-slate-900 hover:underline"
                >
                  {getApplicantLabel(app.answers, app.createdAt)}
                </Link>
                {app.followUpStatus && (
                  <span className="ml-2 text-xs text-slate-400">
                    {FOLLOW_UP_STATUS_LABELS[app.followUpStatus]}
                  </span>
                )}
              </td>
              <td className="px-4 py-3">
                {app.analysis ? (
                  <FitScoreBadge score={app.analysis.fitScore} showLabel={false} size="sm" />
                ) : (
                  <StatusBadge status={app.status} />
                )}
              </td>
              <td className="hidden px-4 py-3 sm:table-cell">
                <StatusBadge status={app.status} />
              </td>
              <td className="hidden px-4 py-3 text-slate-500 md:table-cell">
                {formatDate(app.createdAt)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
