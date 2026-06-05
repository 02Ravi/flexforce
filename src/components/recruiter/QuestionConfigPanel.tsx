'use client';

import { useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { ScreeningQuestion } from '@/lib/types';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';

export function QuestionConfigPanel() {
  const [questions, setQuestions] = useState<ScreeningQuestion[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchQuestions();
  }, []);

  async function fetchQuestions() {
    setIsLoading(true);
    try {
      const res = await fetch('/api/questions?full=true');
      const data = await res.json();
      setQuestions(data.questions ?? []);
    } catch {
      setError('Failed to load questions');
    } finally {
      setIsLoading(false);
    }
  }

  function handleQuestionChange(id: string, text: string) {
    setQuestions((prev) =>
      prev.map((q) => (q.id === id ? { ...q, text } : q))
    );
  }

  function handleExpectedAnswerChange(id: string, expectedAnswer: string) {
    setQuestions((prev) =>
      prev.map((q) => (q.id === id ? { ...q, expectedAnswer } : q))
    );
  }

  function handleAddQuestion() {
    if (questions.length >= 10) return;
    setQuestions((prev) => [
      ...prev,
      { id: uuidv4(), text: '', expectedAnswer: '', required: true },
    ]);
  }

  function handleRemoveQuestion(id: string) {
    if (questions.length <= 1) return;
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  }

  async function handleSave() {
    setIsSaving(true);
    setMessage(null);
    setError(null);

    const emptyQuestion = questions.find((q) => !q.text.trim());
    if (emptyQuestion) {
      setError('All questions must have text');
      setIsSaving(false);
      return;
    }

    const emptyExpected = questions.find((q) => !q.expectedAnswer.trim());
    if (emptyExpected) {
      setError('All questions must have an expected answer');
      setIsSaving(false);
      return;
    }

    try {
      const res = await fetch('/api/questions', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ questions }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save');
      setQuestions(data.questions);
      setMessage('Questions saved');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save');
    } finally {
      setIsSaving(false);
    }
  }

  if (isLoading) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <p className="text-sm text-slate-500">Loading screening questions...</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Screening Questions</h2>
          <p className="mt-1 text-sm text-slate-500">
            AI compares candidate answers to expected answers to generate fit score.
            Candidates answer at <code className="text-xs">/apply</code> (expected answers
            hidden). Restart server resets questions.
          </p>
        </div>
        <Button variant="outline" disabled title="Coming soon">
          Generate with AI (coming soon)
        </Button>
      </div>

      <div className="space-y-6">
        {questions.map((question, index) => (
          <div
            key={question.id}
            className="rounded-lg border border-slate-100 bg-slate-50/50 p-4"
          >
            <div className="mb-3 flex items-start gap-2">
              <span className="mt-2.5 w-6 shrink-0 text-sm font-medium text-slate-400">
                {index + 1}.
              </span>
              <div className="flex-1 space-y-3">
                <div>
                  <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-slate-500">
                    Question
                  </label>
                  <Input
                    value={question.text}
                    onChange={(e) => handleQuestionChange(question.id, e.target.value)}
                    placeholder="Enter screening question..."
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-slate-500">
                    Expected answer
                  </label>
                  <Textarea
                    rows={2}
                    value={question.expectedAnswer}
                    onChange={(e) =>
                      handleExpectedAnswerChange(question.id, e.target.value)
                    }
                    placeholder="What a good answer looks like..."
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleRemoveQuestion(question.id)}
                disabled={questions.length <= 1}
                className="mt-2 text-sm text-slate-400 hover:text-red-600 disabled:opacity-30"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button
          variant="outline"
          onClick={handleAddQuestion}
          disabled={questions.length >= 10}
        >
          + Add question
        </Button>
        <Button onClick={handleSave} isLoading={isSaving}>
          Save questions
        </Button>
        {message && <span className="text-sm text-emerald-600">{message}</span>}
        {error && <span className="text-sm text-red-600">{error}</span>}
      </div>
    </div>
  );
}
