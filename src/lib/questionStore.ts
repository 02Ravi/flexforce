import { v4 as uuidv4 } from 'uuid';
import type { ScreeningQuestion } from './types';

const DEFAULT_QUESTIONS: ScreeningQuestion[] = [
  {
    id: 'default-1',
    text: 'How many years of experience do you have in your trade?',
    expectedAnswer: '3+ years in trade, preferably 5+',
    required: true,
  },
  {
    id: 'default-2',
    text: 'Do you hold an active trade license?',
    expectedAnswer: 'Yes, active state trade license',
    required: true,
  },
  {
    id: 'default-3',
    text: 'Describe the type of work you have done recently.',
    expectedAnswer: 'Residential or commercial work relevant to the role',
    required: true,
  },
  {
    id: 'default-4',
    text: 'When can you start?',
    expectedAnswer: 'Within 2 weeks, full-time availability',
    required: true,
  },
];

let questions: ScreeningQuestion[] = [...DEFAULT_QUESTIONS];

export function getQuestions(): ScreeningQuestion[] {
  return [...questions];
}

export function replaceQuestions(next: ScreeningQuestion[]): ScreeningQuestion[] {
  questions = next.map((q) => ({ ...q }));
  return getQuestions();
}

export function addQuestion(text: string, required = true): ScreeningQuestion {
  const question: ScreeningQuestion = {
    id: uuidv4(),
    text,
    expectedAnswer: '',
    required,
  };
  questions.push(question);
  return question;
}

export function removeQuestion(id: string): boolean {
  const index = questions.findIndex((q) => q.id === id);
  if (index === -1) return false;
  questions.splice(index, 1);
  return true;
}
