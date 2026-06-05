import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { FIT_BANDS } from './constants';
import type { QuestionAnswer } from './types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function getFitBand(score: number) {
  if (score >= FIT_BANDS.strong.min) return FIT_BANDS.strong;
  if (score >= FIT_BANDS.good.min) return FIT_BANDS.good;
  if (score >= FIT_BANDS.moderate.min) return FIT_BANDS.moderate;
  return FIT_BANDS.poor;
}

export function clampScore(score: number): number {
  return Math.max(0, Math.min(100, Math.round(score)));
}

export function getApplicantLabel(answers: QuestionAnswer[], createdAt: string): string {
  const firstAnswer = answers[0]?.answer?.trim();
  if (firstAnswer) {
    return firstAnswer.length > 40 ? `${firstAnswer.slice(0, 40)}…` : firstAnswer;
  }
  return `Applicant · ${formatDate(createdAt)}`;
}
