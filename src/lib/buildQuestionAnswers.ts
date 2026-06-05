import type { QuestionAnswer } from './types';
import { getQuestions } from './questionStore';

export function buildQuestionAnswers(
  submitted: { questionId: string; answer: string }[]
): { answers: QuestionAnswer[] } | { error: string } {
  const currentQuestions = getQuestions();
  const questionMap = new Map(currentQuestions.map((q) => [q.id, q]));

  if (currentQuestions.length === 0) {
    return { error: 'No screening questions configured' };
  }

  const submittedMap = new Map(submitted.map((a) => [a.questionId, a.answer.trim()]));

  for (const question of currentQuestions) {
    if (!question.required) continue;
    const answer = submittedMap.get(question.id);
    if (!answer) {
      return { error: `Missing required answer: ${question.text}` };
    }
  }

  for (const { questionId } of submitted) {
    if (!questionMap.has(questionId)) {
      return { error: 'Unknown question in submission' };
    }
  }

  const answers: QuestionAnswer[] = submitted
    .filter(({ questionId }) => questionMap.has(questionId))
    .map(({ questionId, answer }) => {
      const question = questionMap.get(questionId)!;
      return {
        questionId,
        question: question.text,
        expectedAnswer: question.expectedAnswer,
        answer: answer.trim(),
      };
    });

  if (answers.length === 0) {
    return { error: 'At least one answer is required' };
  }

  return { answers };
}
