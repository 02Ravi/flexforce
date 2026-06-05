'use client';

import { useState } from 'react';
import type { Application } from '@/lib/types';
import { FOLLOW_UP_STATUS_LABELS } from '@/lib/constants';
import { formatDate, getApplicantLabel } from '@/lib/utils';
import { FitScoreBadge } from './FitScoreBadge';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';

interface RecruiterSummaryCardProps {
  application: Application;
}

function AnalysisSkeleton() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-4 w-3/4 rounded bg-slate-200" />
      <div className="h-8 w-32 rounded bg-slate-200" />
    </div>
  );
}

export function RecruiterSummaryCard({ application }: RecruiterSummaryCardProps) {
  const [notes, setNotes] = useState(application.recruiterNotes ?? '');
  const [followUpStatus, setFollowUpStatus] = useState(application.followUpStatus ?? 'new');
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  const { answers, analysis, status } = application;
  const applicantLabel = getApplicantLabel(answers, application.createdAt);

  async function handleSaveNotes() {
    setIsSaving(true);
    setSaveMessage(null);
    try {
      const response = await fetch(`/api/applications/${application.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ recruiterNotes: notes, followUpStatus }),
      });
      if (!response.ok) throw new Error('Failed to save');
      setSaveMessage('Saved');
    } catch {
      setSaveMessage('Failed to save');
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">{applicantLabel}</h1>
            <p className="mt-1 text-sm text-slate-500">
              Applied {formatDate(application.createdAt)}
            </p>
          </div>
          {analysis && <FitScoreBadge score={analysis.fitScore} size="lg" />}
        </div>

        {status === 'analyzing' && (
          <div className="mt-6">
            <p className="mb-4 text-sm text-blue-600">Generating recruiter summary...</p>
            <AnalysisSkeleton />
          </div>
        )}

        {status === 'failed' && (
          <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4">
            <p className="font-medium text-red-800">Analysis failed</p>
            <p className="mt-1 text-sm text-red-600">
              {application.errorMessage || 'Unable to generate AI summary. Check GEMINI_API_KEY.'}
            </p>
          </div>
        )}

        {analysis && status === 'ready' && (
          <div className="mt-6 space-y-6">
            <div>
              <h2 className="text-sm font-medium uppercase tracking-wide text-slate-500">
                Summary
              </h2>
              <p className="mt-2 text-lg text-slate-900">&ldquo;{analysis.summary}&rdquo;</p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <h2 className="text-sm font-medium uppercase tracking-wide text-slate-500">
                  Strengths
                </h2>
                <ul className="mt-2 space-y-1.5">
                  {analysis.strengths.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                      <span className="mt-1 text-emerald-500">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-sm font-medium uppercase tracking-wide text-slate-500">
                  Concerns
                </h2>
                {analysis.concerns.length > 0 ? (
                  <ul className="mt-2 space-y-1.5">
                    {analysis.concerns.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="mt-1 text-amber-500">!</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-sm text-slate-500">No concerns flagged</p>
                )}
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <h2 className="text-sm font-medium uppercase tracking-wide text-slate-500">
                Recommendation
              </h2>
              <p className="mt-2 text-base font-medium text-slate-900">
                {analysis.recommendationLabel}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-sm font-medium uppercase tracking-wide text-slate-500">
          Screening Answers
        </h2>
        <dl className="mt-4 space-y-4">
          {answers.map((item) => (
            <div key={item.questionId} className="border-b border-slate-100 pb-4 last:border-0">
              <dt className="text-sm font-medium text-slate-700">{item.question}</dt>
              <dd className="mt-2 space-y-1.5">
                <p className="text-xs text-slate-500">
                  <span className="font-medium text-slate-600">Expected:</span>{' '}
                  {item.expectedAnswer || '—'}
                </p>
                <p className="whitespace-pre-wrap text-sm text-slate-700">
                  <span className="font-medium text-slate-600">Candidate answered:</span>{' '}
                  {item.answer}
                </p>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-sm font-medium uppercase tracking-wide text-slate-500">
          Recruiter Notes
        </h2>
        <div className="mt-4 space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Follow-up Status
            </label>
            <Select
              value={followUpStatus}
              onChange={(e) => setFollowUpStatus(e.target.value as typeof followUpStatus)}
            >
              {Object.entries(FOLLOW_UP_STATUS_LABELS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </Select>
          </div>
          <Textarea
            rows={3}
            placeholder="Add notes about this candidate..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
          <div className="flex items-center gap-3">
            <Button variant="secondary" onClick={handleSaveNotes} isLoading={isSaving}>
              Save Notes
            </Button>
            {saveMessage && (
              <span className="text-sm text-slate-500">{saveMessage}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
