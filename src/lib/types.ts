export type ApplicationStatus = 'submitted' | 'analyzing' | 'ready' | 'failed';

export type Recommendation = 'SCREEN_NOW' | 'REVIEW' | 'HOLD' | 'PASS';

export type FollowUpStatus = 'new' | 'contacted' | 'interviewed' | 'passed';

export interface ScreeningQuestion {
  id: string;
  text: string;
  expectedAnswer: string;
  required: boolean;
}

export interface QuestionAnswer {
  questionId: string;
  question: string;
  expectedAnswer: string;
  answer: string;
}

export type PublicScreeningQuestion = Pick<ScreeningQuestion, 'id' | 'text' | 'required'>;

export interface RecruiterAnalysis {
  summary: string;
  fitScore: number;
  strengths: string[];
  concerns: string[];
  recommendation: Recommendation;
  recommendationLabel: string;
}

export interface Application {
  id: string;
  createdAt: string;
  status: ApplicationStatus;
  answers: QuestionAnswer[];
  analysis?: RecruiterAnalysis;
  recruiterNotes?: string;
  followUpStatus?: FollowUpStatus;
  errorMessage?: string;
}
