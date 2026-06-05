import { RECOMMENDATION_BY_SCORE } from '../constants';
import { recruiterAnalysisSchema } from '../validation';
import type { QuestionAnswer, RecruiterAnalysis, Recommendation } from '../types';
import { clampScore } from '../utils';
import { getGeminiModel } from './gemini';
import { buildAnalysisPrompt } from './prompt';

function mapScoreToRecommendation(fitScore: number): {
  recommendation: Recommendation;
  recommendationLabel: string;
} {
  for (const band of RECOMMENDATION_BY_SCORE) {
    if (fitScore >= band.min) {
      return { recommendation: band.recommendation, recommendationLabel: band.label };
    }
  }
  return { recommendation: 'PASS', recommendationLabel: 'Pass — not a fit' };
}

function parseAnalysisResponse(text: string): RecruiterAnalysis {
  const parsed = JSON.parse(text);
  const validated = recruiterAnalysisSchema.parse(parsed);
  const fitScore = clampScore(validated.fitScore);
  const { recommendation, recommendationLabel } = mapScoreToRecommendation(fitScore);

  return {
    summary: validated.summary,
    fitScore,
    strengths: validated.strengths,
    concerns: validated.concerns,
    recommendation,
    recommendationLabel,
  };
}

export async function analyzeCandidate(
  answers: QuestionAnswer[]
): Promise<RecruiterAnalysis> {
  const model = getGeminiModel();
  const prompt = buildAnalysisPrompt(answers);

  let lastError: Error | null = null;

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const result = await model.generateContent(prompt);
      const text = result.response.text();
      return parseAnalysisResponse(text);
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
    }
  }

  throw lastError ?? new Error('Failed to analyze candidate');
}
