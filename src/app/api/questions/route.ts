import { NextRequest, NextResponse } from 'next/server';
import { getQuestions, replaceQuestions } from '@/lib/questionStore';
import type { PublicScreeningQuestion } from '@/lib/types';
import { questionsPutSchema } from '@/lib/validation';

function toPublicQuestions(
  questions: ReturnType<typeof getQuestions>
): PublicScreeningQuestion[] {
  return questions.map(({ id, text, required }) => ({ id, text, required }));
}

export async function GET(request: NextRequest) {
  const full = request.nextUrl.searchParams.get('full') === 'true';
  const questions = getQuestions();

  if (full) {
    return NextResponse.json({ questions });
  }

  return NextResponse.json({ questions: toPublicQuestions(questions) });
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = questionsPutSchema.safeParse(body);

    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message || 'Validation failed';
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const questions = replaceQuestions(parsed.data.questions);
    return NextResponse.json({ questions });
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}
