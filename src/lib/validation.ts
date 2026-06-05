import { z } from 'zod';

export const screeningQuestionSchema = z.object({
  id: z.string().min(1),
  text: z.string().min(1, 'Question text is required').max(200),
  expectedAnswer: z
    .string()
    .min(1, 'Expected answer is required')
    .max(500, 'Expected answer must be under 500 characters'),
  required: z.boolean(),
});

export const questionsPutSchema = z.object({
  questions: z
    .array(screeningQuestionSchema)
    .min(1, 'At least one question is required')
    .max(10, 'Maximum 10 questions allowed'),
});

export const answerInputSchema = z.object({
  questionId: z.string().min(1),
  answer: z.string().min(1, 'Answer is required').max(2000),
});

export const answersSubmitSchema = z.object({
  answers: z.array(answerInputSchema).min(1, 'At least one answer is required'),
});

export const recruiterAnalysisSchema = z.object({
  summary: z.string().max(200),
  fitScore: z.number().min(0).max(100),
  strengths: z.array(z.string()).min(1).max(5),
  concerns: z.array(z.string()).max(4),
  recommendation: z.enum(['SCREEN_NOW', 'REVIEW', 'HOLD', 'PASS']),
});
