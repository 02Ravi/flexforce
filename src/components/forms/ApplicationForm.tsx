'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { PublicScreeningQuestion } from '@/lib/types';
import { Button } from '@/components/ui/Button';
import { FormField } from '@/components/ui/FormField';
import { Textarea } from '@/components/ui/Textarea';

export function ApplicationForm() {
  const router = useRouter();
  const [questions, setQuestions] = useState<PublicScreeningQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    async function loadQuestions() {
      try {
        const res = await fetch('/api/questions');
        const data = await res.json();
        const loaded: PublicScreeningQuestion[] = data.questions ?? [];
        setQuestions(loaded);
        const initial: Record<string, string> = {};
        loaded.forEach((q) => {
          initial[q.id] = '';
        });
        setAnswers(initial);
      } catch {
        setSubmitError('Failed to load screening questions');
      } finally {
        setIsLoading(false);
      }
    }
    loadQuestions();
  }, []);

  function handleAnswerChange(questionId: string, value: string) {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitError(null);

    const errors: Record<string, string> = {};
    questions.forEach((q) => {
      if (q.required && !answers[q.id]?.trim()) {
        errors[q.id] = 'This answer is required';
      }
    });

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        answers: questions
          .filter((q) => answers[q.id]?.trim())
          .map((q) => ({
            questionId: q.id,
            answer: answers[q.id].trim(),
          })),
      };

      const response = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to submit application');
      }

      router.push(`/apply/success?id=${result.id}`);
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : 'Something went wrong. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isLoading) {
    return <p className="text-sm text-slate-500">Loading screening questions...</p>;
  }

  if (questions.length === 0) {
    return (
      <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-6 text-center">
        <p className="font-medium text-amber-900">No screening questions configured yet</p>
        <p className="mt-2 text-sm text-amber-700">
          Ask your recruiter to set questions on the recruiter dashboard first.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {questions.map((question) => (
        <FormField
          key={question.id}
          label={question.text}
          required={question.required}
          error={fieldErrors[question.id]}
        >
          <Textarea
            rows={3}
            value={answers[question.id] ?? ''}
            onChange={(e) => handleAnswerChange(question.id, e.target.value)}
            placeholder="Your answer..."
            hasError={!!fieldErrors[question.id]}
          />
        </FormField>
      ))}

      {submitError && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {submitError}
        </div>
      )}

      <Button type="submit" isLoading={isSubmitting} className="w-full sm:w-auto">
        Submit Application
      </Button>
    </form>
  );
}
