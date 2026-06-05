import type { Recommendation } from './types';

export const FIT_BANDS = {
  strong: { min: 80, label: 'Strong Fit', color: 'green' },
  good: { min: 65, label: 'Good Fit', color: 'yellow' },
  moderate: { min: 50, label: 'Moderate Fit', color: 'orange' },
  poor: { min: 0, label: 'Poor Fit', color: 'red' },
} as const;

export const RECOMMENDATION_BY_SCORE: {
  min: number;
  recommendation: Recommendation;
  label: string;
}[] = [
  { min: 80, recommendation: 'SCREEN_NOW', label: 'Move to screening interview' },
  { min: 65, recommendation: 'REVIEW', label: 'Review and schedule call' },
  { min: 50, recommendation: 'HOLD', label: 'Hold — needs more info' },
  { min: 0, recommendation: 'PASS', label: 'Pass — not a fit' },
];

export const FOLLOW_UP_STATUS_LABELS = {
  new: 'New',
  contacted: 'Contacted',
  interviewed: 'Interviewed',
  passed: 'Passed',
} as const;

export const MAX_QUESTIONS = 10;
export const MAX_QUESTION_LENGTH = 200;
