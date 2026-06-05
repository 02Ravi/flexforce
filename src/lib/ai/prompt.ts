import type { QuestionAnswer } from '../types';

export function buildAnalysisPrompt(answers: QuestionAnswer[]): string {
  const comparisonBlock = answers
    .map(
      (a, i) =>
        `${i + 1}. Question: ${a.question}
   Expected answer: ${a.expectedAnswer}
   Candidate answer: ${a.answer}`
    )
    .join('\n\n');

  return `You are an expert recruiter for trades businesses (HVAC, Plumbing, Electrical, Roofing).

Evaluate this candidate by comparing each CANDIDATE ANSWER to the EXPECTED ANSWER provided by the recruiter.

SCREENING COMPARISONS:
${comparisonBlock}

SCORING INSTRUCTIONS:
- Score overall fit (0-100) based on how closely candidate answers align with expected answers
- Give partial credit for answers that are close but incomplete or missing detail
- Penalize answers that contradict or fall clearly short of expected signals
- Weight all questions equally unless one expected answer implies a critical requirement (e.g. license)

OUTPUT INSTRUCTIONS:
- Write a one-line summary (max 120 characters) capturing who this candidate is
- List 2-4 specific strengths referencing where answers matched or exceeded expectations
- List 0-3 specific concerns referencing where answers missed expected signals
- Set recommendation to one of: SCREEN_NOW, REVIEW, HOLD, PASS
  - SCREEN_NOW: Strong alignment with expected answers (score 80+)
  - REVIEW: Good alignment with minor gaps (score 65-79)
  - HOLD: Mixed alignment, needs follow-up (score 50-64)
  - PASS: Poor alignment with expected answers (score below 50)

Return ONLY valid JSON in this exact structure:
{
  "summary": "string (max 120 chars)",
  "fitScore": number (0-100),
  "strengths": ["string", "string"],
  "concerns": ["string"],
  "recommendation": "SCREEN_NOW" | "REVIEW" | "HOLD" | "PASS"
}`;
}
